/*
 * Цех «Системы кузова» на странице 3D-лэйаута: процедурная сцена src/showcase/body3d (three.js — отдельным куском).
 */
import { MaximizeIcon, MinimizeIcon, PauseIcon, PlayIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { BodyShop } from "@/showcase/body3d/scene"

const VIEWS = [
  { id: "overview", title: "Общий вид" },
  { id: "top", title: "Сверху" },
  { id: "line1", title: "Линия 1" },
  { id: "line2", title: "Линия 2" },
  { id: "line3", title: "Линия 3" },
  { id: "cells", title: "Ячейки" },
]

export function BodyShopStage() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const sceneRef = React.useRef<BodyShop | null>(null)
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = React.useState(0)
  const [view, setView] = React.useState("overview")
  const [playing, setPlaying] = React.useState(true)
  const [labels, setLabels] = React.useState(true)
  const [quality, setQuality] = React.useState(true)
  const [full, setFull] = React.useState(false)
  const [reduced, setReduced] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const applyState = React.useEffectEvent((s: BodyShop) => {
    s.reducedMotion(reduced)
    s.play(playing)
    s.labels(labels)
    s.quality(quality)
    if (view !== "overview") s.view(view)
    s.wheelZoom(document.activeElement === hostRef.current || full)
  })

  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let alive = true
    let scene: BodyShop | null = null
    setStatus("loading")
    import("@/showcase/body3d/scene")
      .then(({ createBodyShop }) => {
        if (!alive) return
        scene = createBodyShop({ host })
        sceneRef.current = scene
        applyState(scene)
        setStatus("ready")
      })
      .catch(() => alive && setStatus("error"))
    return () => {
      alive = false
      sceneRef.current = null
      scene?.dispose()
    }
  }, [attempt])

  React.useEffect(() => sceneRef.current?.reducedMotion(reduced), [reduced])

  React.useEffect(() => {
    const on = () => {
      const isFull = document.fullscreenElement === hostRef.current
      setFull(isFull)
      sceneRef.current?.wheelZoom(isFull || document.activeElement === hostRef.current)
    }
    document.addEventListener("fullscreenchange", on)
    return () => document.removeEventListener("fullscreenchange", on)
  }, [])

  const go = (id: string) => {
    setView(id)
    sceneRef.current?.view(id)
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
          disabled={status !== "ready" || reduced}
          onClick={() => {
            setPlaying(!playing)
            sceneRef.current?.play(!playing)
          }}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? "Пауза" : "Пуск"}
        </Button>
        <div className="flex items-center gap-2">
          <Switch
            id="body-labels"
            checked={labels}
            onCheckedChange={(on) => {
              setLabels(on)
              sceneRef.current?.labels(on)
            }}
          />
          <Label htmlFor="body-labels">Подписи участков</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="body-quality"
            checked={quality}
            onCheckedChange={(on) => {
              setQuality(on)
              sceneRef.current?.quality(on)
            }}
          />
          <Label htmlFor="body-quality">Высокое качество</Label>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="ml-auto"
          onClick={() => (document.fullscreenElement ? void document.exitFullscreen() : void hostRef.current?.requestFullscreen())}
        >
          {full ? <MinimizeIcon /> : <MaximizeIcon />}
          {full ? "Свернуть" : "На весь экран"}
        </Button>
      </div>

      <div
        ref={hostRef}
        role="group"
        aria-roledescription="3D-сцена"
        aria-label="Цех «Системы кузова» в 3D: сварочные линии с роботами"
        tabIndex={0}
        onFocus={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(true)}
        onBlur={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(full)}
        data-status={status}
        className="relative aspect-video min-w-0 overflow-hidden rounded-xl bg-[oklch(0.2_0.006_260)] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&:fullscreen]:rounded-none"
      >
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
