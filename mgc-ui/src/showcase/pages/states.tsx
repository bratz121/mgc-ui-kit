import * as React from "react"
import { HomeIcon, RefreshCwIcon, Trash2Icon } from "lucide-react"

import { ConfirmPopover } from "@/components/mgc/confirm-popover"
import { LoadingOverlay } from "@/components/mgc/loading-overlay"
import { QrCode, type QrErrorLevel } from "@/components/mgc/qr-code"
import { ResultState, type ResultStatus } from "@/components/mgc/result-state"
import { RingProgress } from "@/components/mgc/ring-progress"
import { StatusBadge } from "@/components/mgc/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DocPage, DocSection, Example, Rules } from "@/showcase/doc"

const STATUSES: { value: ResultStatus; label: string }[] = [
  { value: "404", label: "404" },
  { value: "403", label: "Нет доступа" },
  { value: "500", label: "Ошибка сервера" },
  { value: "offline", label: "Нет связи" },
  { value: "success", label: "Успех" },
  { value: "empty", label: "Пусто" },
]
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function ResultDemo() {
  const [status, setStatus] = React.useState<ResultStatus>("offline")
  return (
    <div className="flex w-full flex-col gap-4">
      <ToggleGroup aria-label="Состояние" value={[status]} onValueChange={(next) => next[0] && setStatus(next[0] as ResultStatus)} variant="outline" className="flex-wrap">
        {STATUSES.map((s) => <ToggleGroupItem key={s.value} value={s.value}>{s.label}</ToggleGroupItem>)}
      </ToggleGroup>
      <div className="rounded-xl border bg-card">
        <ResultState
          status={status}
          details={status === "500" ? "ID запроса 7f3a-41c2 · 02.12.2026 09:14" : undefined}
          actions={status === "success" ? <Button>К списку заявок</Button> : (
            <>
              <Button variant="outline"><HomeIcon data-icon="inline-start" />На главную</Button>
              {(status === "500" || status === "offline") && <Button><RefreshCwIcon data-icon="inline-start" />Повторить</Button>}
            </>
          )}
        />
      </div>
    </div>
  )
}

function RingDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <RingProgress aria-label="Выполнение плана смены" value={1248} max={1800} target={1530} sublabel="план 1 800" />
      <RingProgress aria-label="OEE участка" value={86} tone="success" sublabel="OEE" />
      <RingProgress aria-label="Брак за смену" value={4.2} max={5} tone="warning" label={<span className="text-lg font-semibold tabular-nums">4,2%</span>} sublabel="порог 5%" />
      <RingProgress aria-label="Заполненность склада" value={37} size={72} thickness={7} />
    </div>
  )
}

function QrDemo() {
  const [value, setValue] = React.useState("ПР-114 · Пресс гидравлический · Участок сборки")
  const [level, setLevel] = React.useState<QrErrorLevel>("M")
  return (
    <div className="flex w-full flex-wrap items-start gap-6">
      <div className="flex min-w-64 flex-1 flex-col gap-3">
        <Field>
          <FieldLabel htmlFor="qr-value">Что зашифровать</FieldLabel>
          <Input id="qr-value" value={value} onChange={(e) => setValue(e.currentTarget.value)} />
        </Field>
        <Field>
          <FieldLabel htmlFor="qr-level">Запас на повреждение этикетки</FieldLabel>
          <NativeSelect id="qr-level" className="w-full" value={level} onChange={(e) => setLevel(e.currentTarget.value as QrErrorLevel)}>
            <NativeSelectOption value="L">L — 7%, самый компактный</NativeSelectOption>
            <NativeSelectOption value="M">M — 15%, по умолчанию</NativeSelectOption>
            <NativeSelectOption value="Q">Q — 25%</NativeSelectOption>
            <NativeSelectOption value="H">H — 30%, для цеха с грязью и маслом</NativeSelectOption>
          </NativeSelect>
        </Field>
      </div>
      <QrCode value={value} errorLevel={level} caption="ПР-114" />
    </div>
  )
}

function ConfirmDemo() {
  const [deleted, setDeleted] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ConfirmPopover
        title="Удалить заявку ЗН-2026-00481?"
        description="Восстановить можно из корзины в течение 30 дней."
        confirmLabel="Удалить"
        destructive
        onConfirm={async () => { await wait(600); setDeleted(true) }}
      >
        <Button variant="outline" disabled={deleted}><Trash2Icon data-icon="inline-start" />Удалить заявку</Button>
      </ConfirmPopover>
      <p role="status" className="text-sm text-muted-foreground">
        {deleted ? <StatusBadge status="cancelled" label="Заявка удалена" /> : "Нажмите — подтверждение появится рядом с кнопкой."}
      </p>
      {deleted && <Button variant="ghost" size="sm" onClick={() => setDeleted(false)}>Вернуть</Button>}
    </div>
  )
}

function OverlayDemo() {
  const [loading, setLoading] = React.useState(false)
  return (
    <div className="flex w-full flex-col gap-3">
      <LoadingOverlay loading={loading} label="Сохраняем показания…" className="max-w-md rounded-xl">
        <Card>
          <CardHeader>
            <CardTitle>Показания счётчиков</CardTitle>
            <CardDescription>Линия сборки №1 · смена 2</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Field>
              <FieldLabel htmlFor="ov-energy">Электроэнергия, кВт·ч</FieldLabel>
              <Input id="ov-energy" defaultValue="1 284" />
            </Field>
            <Button onClick={async () => { setLoading(true); await wait(1800); setLoading(false) }}>Сохранить</Button>
          </CardContent>
        </Card>
      </LoadingOverlay>
    </div>
  )
}

export function StatesPage() {
  return (
    <DocPage
      title="Состояния и подтверждения"
      lead="Экраны результата и ошибок, круговой прогресс, QR-код для этикеток, подтверждение у кнопки и блокировка блока на время загрузки. Пять компонентов, которые есть у Ant Design, Mantine и Element Plus, — теперь и в ките."
    >
      <DocSection title="Экран результата" description="ResultState: 404, нет доступа, ошибка сервера, нет связи с оборудованием, успех, пусто. Ошибки — янтарные: красный в ките только у «Критично».">
        <Example className="block" code={`<ResultState status="offline" actions={<Button>Повторить</Button>} />
<ResultState status="500" details="ID запроса 7f3a-41c2" />
<ResultState status="404" illustration={<img src={lost} alt="" />} />`}><ResultDemo /></Example>
      </DocSection>

      <DocSection title="Круговой прогресс" description="RingProgress: план смены, OEE, брак. Цвет по умолчанию — акцент модуля; метка плана — target.">
        <Example code={`<RingProgress aria-label="Выполнение плана смены" value={1248} max={1800} target={1530} sublabel="план 1 800" />
<RingProgress aria-label="OEE участка" value={86} tone="success" sublabel="OEE" />`}><RingDemo /></Example>
      </DocSection>

      <DocSection title="QR-код" description="QrCode: этикетки и паспорта оборудования, ссылки на заявки. Без сторонних библиотек, кириллица работает. Всегда чёрный на белом — так его читает любой сканер.">
        <Example className="block" code={`<QrCode value="ПР-114 · Пресс гидравлический" caption="ПР-114" errorLevel="H" />`}><QrDemo /></Example>
      </DocSection>

      <DocSection title="Подтверждение у кнопки" description="ConfirmPopover: вопрос рядом с действием, без модального окна. Фокус — на «Отмена». Для массового и необратимого — AlertDialog.">
        <Example code={`<ConfirmPopover title="Удалить заявку?" description="Восстановить можно из корзины." confirmLabel="Удалить" destructive onConfirm={remove}>
  <Button variant="outline">Удалить заявку</Button>
</ConfirmPopover>`}><ConfirmDemo /></Example>
      </DocSection>

      <DocSection title="Блокировка блока" description="LoadingOverlay: блок под слоем со спиннером, содержимое недоступно, пока идёт загрузка. Для экрана целиком — ModuleLoader.">
        <Example className="block" code={`<LoadingOverlay loading={saving} label="Сохраняем показания…">
  <Card>…</Card>
</LoadingOverlay>`}><OverlayDemo /></Example>
      </DocSection>

      <Rules
        do={[
          "У ошибки — что случилось и что делать: «Повторить», «На главную», код для поддержки.",
          "QR для цеха — уровень H: этикетку можно прочитать, даже если её частично закрыло грязью.",
          "ConfirmPopover — для одного действия рядом с кнопкой; удаление пачки — AlertDialog.",
        ]}
        dont={[
          "Не красьте ошибки красным: красный — только «Критично».",
          "Не блокируйте LoadingOverlay весь экран — для этого ModuleLoader.",
        ]}
      />
    </DocPage>
  )
}
