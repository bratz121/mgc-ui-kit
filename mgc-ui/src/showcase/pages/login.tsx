import * as React from "react"

import { ModuleLogin } from "@/components/platform/module-login"
import { PLATFORM_MODULES, type PlatformModuleKey } from "@/components/platform/modules"
import { ModuleTile } from "@/components/platform/platform-sidebar"
import { DocPage, DocSection, Example, Rules } from "@/showcase/doc"

const KEYS = (Object.keys(PLATFORM_MODULES) as PlatformModuleKey[]).filter((key) => key !== "uiKit")
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Пример поддержки — без настоящих контактов: их передаёт модуль. */
const SUPPORT = (
  <dl className="grid gap-3 text-sm">
    <div><dt className="font-medium">Служба поддержки платформы</dt><dd className="text-muted-foreground">support@example.ru · доб. 1234</dd></div>
    <div><dt className="font-medium">Администратор модуля</dt><dd className="text-muted-foreground">Иванов И. И. · доб. 5678</dd></div>
  </dl>
)

function LoginDemo() {
  const [moduleKey, setModuleKey] = React.useState<PlatformModuleKey>("change")
  const [error, setError] = React.useState<string>()
  const [entered, setEntered] = React.useState(false)
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div role="group" aria-label="Модуль" className="flex flex-wrap gap-1.5">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={moduleKey === key}
            onClick={() => { setModuleKey(key); setError(undefined); setEntered(false) }}
            className="flex items-center gap-1.5 rounded-lg border bg-card py-1 pr-2.5 pl-1 text-sm transition-colors hover:bg-muted aria-pressed:border-foreground aria-pressed:bg-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ModuleTile moduleKey={key} className="size-6" />
            {PLATFORM_MODULES[key].short}
          </button>
        ))}
      </div>
      <div className="relative h-[42rem] overflow-hidden rounded-xl border">
        <ModuleLogin
          key={moduleKey}
          moduleKey={moduleKey}
          className="absolute inset-0 min-h-0"
          error={error}
          support={SUPPORT}
          onGuestLogin={() => setError("Гостевой доступ недоступен")}
          onSubmit={async ({ login, password }) => {
            setError(undefined)
            await wait(700)
            if (login === "demo" && password === "demo") setEntered(true)
            else setError("Неверное имя пользователя или пароль")
          }}
        />
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {entered ? `Вход выполнен: ${PLATFORM_MODULES[moduleKey].name}.` : "Попробуйте: логин demo, пароль demo. Другие данные покажут ошибку входа."}
      </p>
    </div>
  )
}

export function LoginPage() {
  return (
    <DocPage
      title="Окно входа"
      lead="Одно окно авторизации для всех модулей платформы. Вёрстка одинаковая — образец взят из «Управления изменениями», — а цвет линий, свечения, карточки и кнопки берётся из акцента модуля."
    >
      <DocSection title="Пример" description="Выберите модуль: меняются логотип и цвет, остальное остаётся на месте.">
        <Example
          className="block"
          code={`import { ModuleLogin } from "@mgc/ui"

<ModuleLogin
  moduleKey="change"
  error={error}
  support={<Contacts />}
  onGuestLogin={guest}          // без него ссылки «Войти как гость» нет
  onSubmit={async ({ login, password }) => {
    const res = await api.login(login, password)
    if (!res.ok) setError(res.message)
  }}
/>`}
        >
          <LoginDemo />
        </Example>
      </DocSection>
      <Rules
        do={[
          "Одно окно на все модули: меняются только moduleKey и обработчики.",
          "Ошибку сервера передавайте в error — она янтарная и читается скринридером.",
          "Контакты поддержки — через support: у каждого модуля свои.",
        ]}
        dont={[
          "Не вставляйте свою картинку фона — линии рисуются в цвете модуля сами.",
          "Не красьте кнопку «Войти» вручную: у платформы она графитовая, у модулей — цвета модуля.",
        ]}
      />
    </DocPage>
  )
}
