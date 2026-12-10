/*
 * Цех «Системы кузова» на странице 3D-лэйаута: процедурная сцена src/showcase/body3d (three.js — отдельным куском).
 */
import { MaximizeIcon, MinimizeIcon, PauseIcon, PlayIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { BodyShop } from "@/showcase/body3d/scene"

const BASE = `${import.meta.env.BASE_URL}3d/body`.replace(/\/{2,}/g, "/")

const VIEWS = [
  { id: "overview", title: "Общий вид" },
  { id: "top", title: "Сверху" },
  { id: "eye", title: "Из прохода" },
  { id: "line1", title: "Линия 1" },
  { id: "line2", title: "Линия 2" },
  { id: "line3", title: "Линия 3" },
  { id: "weld-cell", title: "Сварочная ячейка" },
  { id: "line3-robots", title: "Роботы линии 3" },
  { id: "cells", title: "Ячейки" },
]

export function BodyShopStage() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const sceneRef = React.useRef<BodyShop | null>(null)
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = React.useState(0)
  const [view, setView] = React.useState("overview")
  const [playOverride, setPlayOverride] = React.useState<boolean | null>(null)
  const [quality, setQuality] = React.useState(true)
  const [reflections, setReflections] = React.useState(false)
  const [canReflect, setCanReflect] = React.useState(false)
  /** Пользователь сам переключал качество — тогда его выбор важнее умолчания сцены (на телефоне оно выключено). */
  const qualityTouched = React.useRef(false)
  const [native, setNative] = React.useState(false)
  /** Запасной «на весь экран» — сцена на всё окно: iPhone и часть встроенных браузеров не дают Fullscreen API. */
  const [pseudo, setPseudo] = React.useState(false)
  const full = native || pseudo
  /** Сцену строим, только когда до неё долистали: при открытии страницы ничего тяжёлого. */
  const [near, setNear] = React.useState(false)
  const [reduced, setReduced] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const playing = playOverride ?? !reduced

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const applyState = React.useEffectEvent((s: BodyShop) => {
    s.reducedMotion(reduced)
    s.play(playing)
    if (qualityTouched.current) s.quality(quality)
    else setQuality(s.highQuality)
    s.reflections(reflections)
    setCanReflect(s.canReflect)
    if (view !== "overview") s.view(view)
    s.wheelZoom(document.activeElement === hostRef.current || full)
  })

  React.useEffect(() => {
    const host = hostRef.current
    if (!host || near) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "200px" })
    io.observe(host)
    return () => io.disconnect()
  }, [near])

  React.useEffect(() => {
    const host = hostRef.current
    if (!host || !near) return
    let alive = true
    let scene: BodyShop | null = null
    setStatus("loading")
    import("@/showcase/body3d/scene")
      .then(({ createBodyShop }) => createBodyShop({ host, base: BASE, onSafe: () => alive && setQuality(false) }))
      .then((s) => {
        if (!alive) return s.dispose()
        scene = s
        sceneRef.current = s
        applyState(s)
        setStatus("ready")
      })
      .catch(() => alive && setStatus("error"))
    return () => {
      alive = false
      sceneRef.current = null
      scene?.dispose()
    }
  }, [attempt, near])

  React.useEffect(() => sceneRef.current?.reducedMotion(reduced), [reduced])
  React.useEffect(() => sceneRef.current?.play(playing), [playing])

  React.useEffect(() => {
    const on = () => {
      const isFull = document.fullscreenElement === hostRef.current
      setNative(isFull)
      sceneRef.current?.wheelZoom(isFull || document.activeElement === hostRef.current)
    }
    document.addEventListener("fullscreenchange", on)
    return () => document.removeEventListener("fullscreenchange", on)
  }, [])

  /* запасной режим: Esc сворачивает, страница под сценой не прокручивается */
  React.useEffect(() => {
    if (!pseudo) return
    const host = hostRef.current
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPseudo(false)
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    // разделы витрины с content-visibility: auto становятся опорой для position: fixed — на время снимаем
    const lifted: HTMLElement[] = []
    for (let e = host?.parentElement; e; e = e.parentElement) {
      const cs = getComputedStyle(e)
      if (cs.contentVisibility === "auto" || cs.contain !== "none") {
        e.style.setProperty("content-visibility", "visible")
        e.style.setProperty("contain", "none")
        lifted.push(e)
      }
    }
    window.addEventListener("keydown", onKey)
    sceneRef.current?.wheelZoom(true)
    return () => {
      document.body.style.overflow = overflow
      for (const e of lifted) {
        e.style.removeProperty("content-visibility")
        e.style.removeProperty("contain")
      }
      window.removeEventListener("keydown", onKey)
      sceneRef.current?.wheelZoom(document.activeElement === host)
    }
  }, [pseudo])

  const toggleFull = () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    if (pseudo) return setPseudo(false)
    const host = hostRef.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null
    if (!host) return
    if (document.fullscreenEnabled && host.requestFullscreen) host.requestFullscreen().catch(() => setPseudo(true))
    else if (host.webkitRequestFullscreen) host.webkitRequestFullscreen()
    else setPseudo(true)
  }

  const go = (id: string) => {
    setView(id)
    sceneRef.current?.view(id)
    if (sceneRef.current) hostRef.current?.scrollIntoView({ block: "nearest" })
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <ToggleGroup value={[view]} onValueChange={(v) => v[0] && go(v[0])} variant="outline" size="sm" aria-label="Ракурс цеха кузова" className="flex-wrap">
          {VIEWS.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.title}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button
          size="sm"
          variant="outline"
          disabled={status !== "ready"}
          onClick={() => {
            if (!playing) hostRef.current?.scrollIntoView({ block: "nearest" })
            setPlayOverride(!playing)
          }}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? "Пауза" : "Пуск"}
        </Button>
        <div className="flex items-center gap-2">
          <Switch
            id="body-quality"
            checked={quality}
            onCheckedChange={(on) => {
              qualityTouched.current = true
              setQuality(on)
              sceneRef.current?.quality(on)
            }}
          />
          <Label htmlFor="body-quality">Высокое качество</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="body-reflections"
            checked={reflections}
            disabled={status !== "ready" || !canReflect}
            onCheckedChange={(on) => {
              setReflections(on)
              sceneRef.current?.reflections(on)
            }}
          />
          <Label htmlFor="body-reflections">Отражения пола</Label>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="ml-auto"
          onClick={toggleFull}
        >
          {full ? <MinimizeIcon /> : <MaximizeIcon />}
          {full ? "Свернуть" : "На весь экран"}
        </Button>
      </div>

      <div
        ref={hostRef}
        role="group"
        aria-roledescription="3D-сцена"
        aria-label="Цех «Системы кузова» в 3D: сварочные линии с роботами. W, A, S, D или стрелки — лететь, Q и E — вниз и вверх, Shift — быстрее"
        tabIndex={0}
        onFocus={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(true)}
        onBlur={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(full)}
        data-status={status}
        className={cn(
          "relative aspect-video min-w-0 overflow-hidden rounded-xl bg-[oklch(0.2_0.006_260)] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&:fullscreen]:rounded-none",
          pseudo && "fixed inset-0 z-50 aspect-auto h-dvh w-screen rounded-none"
        )}
      >
        {full && (
          <Button size="sm" variant="secondary" className="absolute top-3 right-3 z-10" onClick={toggleFull}>
            <MinimizeIcon />
            Свернуть
          </Button>
        )}
        {status === "loading" && (
          <div role="status" className="absolute inset-0 grid place-items-center text-sm text-white/70">
            Строим цех…
          </div>
        )}
        {status === "error" && (
          <div role="alert" className="absolute inset-0 grid place-items-center gap-3 text-sm text-white/80">
            <div className="grid justify-items-center gap-3">
              Не удалось показать 3D-сцену
              <Button size="sm" variant="secondary" onClick={() => setAttempt((a) => a + 1)}>
                Повторить
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
