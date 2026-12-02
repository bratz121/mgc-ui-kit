/*
 * Окно входа модуля платформы. Образец — экран авторизации «Управления изменениями» (change-management, views/Auth/Login.vue).
 * Вёрстка у всех модулей одна, цвет — из акцента модуля (data-module, src/styles/modules.css):
 *   --module-mark    свечение фона, линии и градиент карточки (декор на тёмном — так и задумано для mark);
 *   --module-accent  кнопка «Войти» (у платформы графитовая, у модулей — цвет модуля), текст — --module-solid-foreground.
 * Экран всегда тёмный (класс dark): белые логотипы модулей рассчитаны на тёмный фон.
 * Спецификация: docs/04-patterns.md → «Окно входа».
 */
import * as React from "react"
import { InfoIcon, Loader2Icon } from "lucide-react"

import { PasswordInput } from "@/components/mgc/workflow-controls"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

export type ModuleLoginValues = { login: string; password: string }

export type ModuleLoginProps = {
  /** Модуль: логотип и цвет окна. */
  moduleKey: PlatformModuleKey
  /** Вход. Пока промис не завершился, кнопка показывает загрузку. */
  onSubmit: (values: ModuleLoginValues) => void | Promise<void>
  /** Ошибка входа от сервера: «Неверный логин или пароль». */
  error?: string
  /** Внешнее состояние загрузки — если вход идёт не через промис onSubmit. */
  loading?: boolean
  /** Ссылка «Войти как гость» — только если гостевой вход есть. */
  onGuestLogin?: () => void
  /** Содержимое окна «Инфо»: контакты поддержки. Без него кнопки «Инфо» нет. */
  support?: React.ReactNode
  /** Заголовок карточки. */
  title?: string
  className?: string
}

/** Светящиеся линии фона — те же изгибы, что на картинке change-management, цвет — --module-mark. */
function GlowLines() {
  const lines = [
    { d: "M-40 430 C 250 390, 420 330, 510 210 S 600 -10, 650 -40", w: 9, o: 0.95 },
    { d: "M-40 500 C 300 455, 480 385, 565 230 S 700 0, 790 -40", w: 7, o: 0.85 },
    { d: "M-40 555 C 380 480, 650 305, 820 150 S 1000 45, 1070 30", w: 8, o: 0.9 },
    { d: "M110 610 C 420 525, 700 335, 860 205 S 1000 95, 1070 85", w: 6, o: 0.8 },
    { d: "M560 620 C 760 510, 900 385, 1070 235", w: 20, o: 0.7 },
  ]
  return (
    <svg aria-hidden viewBox="0 0 1024 572" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full stroke-module-mark">
      <defs>
        <filter id="module-login-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" filter="url(#module-login-glow)" opacity="0.9">
        {lines.map((l) => <path key={l.d} d={l.d} strokeWidth={l.w * 2.4} strokeOpacity={l.o * 0.7} />)}
      </g>
      <g fill="none" strokeLinecap="round">
        {lines.map((l) => <path key={l.d} d={l.d} strokeWidth={l.w} strokeOpacity={l.o} />)}
      </g>
    </svg>
  )
}

export function ModuleLogin({
  moduleKey,
  onSubmit,
  error,
  loading,
  onGuestLogin,
  support,
  title = "Авторизация",
  className,
}: ModuleLoginProps) {
  const id = React.useId()
  const [login, setLogin] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [infoOpen, setInfoOpen] = React.useState(false)
  const busy = loading || pending
  const module = PLATFORM_MODULES[moduleKey]
  const logo = module.logo ?? PLATFORM_MODULES.platform.logo

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (busy) return
    setPending(true)
    try {
      await onSubmit({ login: login.trim(), password })
    } finally {
      setPending(false)
    }
  }

  return (
    <div
      data-module={moduleKey}
      data-slot="module-login"
      className={cn("dark relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-black p-4 text-foreground", className)}
    >
      <GlowLines />
      {/* мягкое свечение по центру, как в образце */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklch,var(--module-mark)_18%,transparent),transparent_55%)]" />

      {support && (
        <div className="absolute top-4 right-4 z-10 flex flex-col items-center gap-0.5">
          <Button variant="ghost" size="icon-lg" aria-label="Информация и поддержка" onClick={() => setInfoOpen(true)}>
            <InfoIcon />
          </Button>
          <span aria-hidden className="text-xs text-muted-foreground">Инфо</span>
        </div>
      )}

      <form
        onSubmit={submit}
        aria-labelledby={`${id}-title`}
        aria-busy={busy}
        className="relative z-[1] flex w-full max-w-[26rem] flex-col gap-7 rounded-xl px-6 pt-9 pb-8 shadow-[inset_0_1px_19px_0_color-mix(in_oklch,var(--module-mark)_22%,transparent)] [background:linear-gradient(to_top,oklch(0.1_0_0/0.9),color-mix(in_oklch,var(--module-mark)_28%,oklch(0.1_0_0))_100%)] sm:px-11"
      >
        <div className="flex flex-col items-center gap-3">
          {/* логотипы — PNG высотой 40–48 px: не растягиваем, крупные (платформа, планирование) только ужимаем */}
          {logo && <img src={logo} alt={module.name} className="h-auto w-auto max-w-[min(100%,20rem)] object-contain" />}
          <h1 id={`${id}-title`} className="text-center text-xl font-bold tracking-wide uppercase">{title}</h1>
        </div>

        <FieldGroup className="gap-4">
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor={`${id}-login`} className="sr-only">Имя пользователя</FieldLabel>
            <Input
              id={`${id}-login`}
              name="username"
              autoComplete="username"
              placeholder="Имя пользователя"
              value={login}
              onChange={(event) => setLogin(event.currentTarget.value)}
              aria-invalid={error ? true : undefined}
              disabled={busy}
              required
              className="h-13 rounded-lg bg-black/30 px-4 text-base"
            />
          </Field>
          <Field data-invalid={error ? true : undefined}>
            <PasswordInput
              label="Пароль"
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
              aria-invalid={error ? true : undefined}
              disabled={busy}
              required
              className="h-13 rounded-lg bg-black/30 pl-2 [&_input]:text-base"
            />
            {error && <FieldError role="alert" className="text-center">{error}</FieldError>}
          </Field>
        </FieldGroup>

        <div className="flex flex-col items-center gap-3">
          <Button
            type="submit"
            size="lg"
            disabled={busy || !login.trim() || !password}
            className="h-13 w-full rounded-lg bg-module-accent text-base font-bold tracking-wide text-module-solid-foreground uppercase hover:bg-module-accent/90"
          >
            {busy && <Loader2Icon className="animate-spin" aria-hidden />}
            {busy ? "Входим…" : "Войти"}
          </Button>
          {onGuestLogin && (
            <button
              type="button"
              onClick={onGuestLogin}
              className="rounded-sm text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Войти как гость
            </button>
          )}
        </div>
      </form>

      {support && (
        <Dialog open={infoOpen} onOpenChange={setInfoOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Поддержка</DialogTitle>
              <DialogDescription>{module.name}: куда обращаться с вопросами по входу.</DialogDescription>
            </DialogHeader>
            {support}
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
