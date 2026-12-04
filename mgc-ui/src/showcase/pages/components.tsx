import { cn } from "cn"
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  ClipboardListIcon,
  ClockIcon,
  FactoryIcon,
  InfoIcon,
  OctagonXIcon,
  PlusIcon,
  SearchIcon,
  WrenchIcon,
} from "lucide-react"
import { toast } from "sonner"

import { VersionBadge } from "@/components/platform/version-badge"
import { StatCard } from "@/components/mgc/stat-card"

const WEEK_LABELS = ["нед 41", "нед 42", "нед 43", "нед 44", "нед 45", "нед 46", "нед 47", "нед 48"]
const SHIFT_LABELS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс", "Пн"]
import { StatusBadge, STATUS_LIST } from "@/components/mgc/status-badge"
import { rules, useForm } from "@/components/mgc/use-form"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { DocPage, DocSection, Example, Mono, PropsTable, Rules } from "../doc"
import { MeterSection } from "@/showcase/pages/extra"

/* ───────────────────────────── Формы ───────────────────────────── */

const LINES = [
  { label: "Выберите линию", value: null },
  { label: "Линия сборки №1", value: "l1" },
  { label: "Линия сборки №2", value: "l2" },
  { label: "Окрасочный цех", value: "paint" },
  { label: "Сварочный участок", value: "weld" },
]

const AREAS = [
  { label: "Выберите участок", value: null },
  { label: "Прессовый цех", value: "press" },
  { label: "Сварочный участок", value: "weld" },
  { label: "Окрасочный цех", value: "paint" },
]
/** Номер, который «сервер» считает занятым: так показана ошибка после отправки. */
const TAKEN_SERIAL = "ПР-0001"

const VALIDATED_CODE = `const form = useForm({
  initial: { serial: "", area: null, downtime: "", details: "", stopped: false },
  rules: {
    serial: [rules.required("Укажите инвентарный номер"), rules.pattern(/^[А-Я]{2}-\\d{4}$/, "Формат: две буквы, дефис, четыре цифры — ПР-0042")],
    area: [rules.required("Выберите участок")],
    downtime: [rules.required("Укажите простой"), rules.integer(), rules.min(0), rules.max(1440, "Не больше суток — 1 440 мин")],
    details: [rules.minLength(10), rules.maxLength(500)],
  },
})

<form onSubmit={form.submit(async (values) => {
  const res = await api.create(values)
  if (res.conflict) form.setErrors({ serial: "Номер уже занят" })
})} noValidate>
  <Field data-invalid={!!form.errors.serial || undefined}>
    <FieldLabel htmlFor="serial">Инвентарный номер</FieldLabel>
    <Input {...form.field("serial")} />
    <FieldError id={form.errorId("serial")}>{form.errors.serial}</FieldError>
  </Field>
  …
</form>`

function ValidatedRequestForm() {
  const form = useForm({
    initial: { serial: "", area: null as string | null, downtime: "", details: "", stopped: false },
    rules: {
      serial: [rules.required("Укажите инвентарный номер"), rules.pattern(/^[А-Я]{2}-\d{4}$/, "Формат: две буквы, дефис, четыре цифры — ПР-0042")],
      area: [rules.required("Выберите участок")],
      downtime: [rules.required("Укажите простой"), rules.integer(), rules.min(0), rules.max(1440, "Не больше суток — 1 440 мин")],
      details: [rules.minLength(10), rules.maxLength(500)],
    },
    id: (name) => `vf-${name}`,
  })
  const invalid = (name: keyof typeof form.errors) => (form.errors[name] ? true : undefined)
  const onSubmit = form.submit((values) => {
    // в приложении здесь запрос; сервер может отклонить то, что форма проверить не может
    if (values.serial === TAKEN_SERIAL) {
      form.setErrors({ serial: "Номер уже занят — проверьте табличку на оборудовании" })
      document.getElementById("vf-serial")?.focus()
      return
    }
    toast.success("Заявка создана", { description: `${values.serial} · простой ${Number(values.downtime).toLocaleString("ru-RU")} мин` })
    form.reset()
  })
  return (
    <form className="max-w-xl" onSubmit={onSubmit} noValidate aria-label="Заявка с проверкой">
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={invalid("serial")}>
            <FieldLabel htmlFor="vf-serial">Инвентарный номер</FieldLabel>
            <Input {...form.field("serial")} placeholder="ПР-0042" autoComplete="off" />
            <FieldError id={form.errorId("serial")}>{form.errors.serial}</FieldError>
          </Field>
          <Field data-invalid={invalid("area")}>
            <FieldLabel htmlFor="vf-area">Участок</FieldLabel>
            <Select items={AREAS} value={form.values.area} onValueChange={(v) => form.set("area", v as string | null)} onOpenChange={(open) => { if (!open) form.touch("area") }}>
              <SelectTrigger id="vf-area" className="w-full" aria-invalid={invalid("area")} aria-describedby={form.errors.area ? form.errorId("area") : undefined}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {AREAS.map((a) => <SelectItem key={a.label} value={a.value}>{a.label}</SelectItem>)}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError id={form.errorId("area")}>{form.errors.area}</FieldError>
          </Field>
        </div>
        <Field data-invalid={invalid("downtime")}>
          <FieldLabel htmlFor="vf-downtime">Простой</FieldLabel>
          <InputGroup>
            <InputGroupInput {...form.field("downtime")} inputMode="numeric" />
            <InputGroupAddon align="inline-end"><InputGroupText>мин</InputGroupText></InputGroupAddon>
          </InputGroup>
          <FieldError id={form.errorId("downtime")}>{form.errors.downtime}</FieldError>
        </Field>
        <Field data-invalid={invalid("details")}>
          <FieldLabel htmlFor="vf-details">Описание неисправности</FieldLabel>
          <Textarea {...form.field("details")} rows={3} placeholder="Необязательно. Если пишете — от 10 символов" />
          <FieldError id={form.errorId("details")}>{form.errors.details}</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="vf-stopped" checked={form.values.stopped} onCheckedChange={(v) => form.set("stopped", v)} />
          <FieldLabel htmlFor="vf-stopped" className="font-normal">Линия остановлена</FieldLabel>
        </Field>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => form.reset()}>Сбросить</Button>
          <Button type="submit">Создать заявку</Button>
        </div>
      </FieldGroup>
    </form>
  )
}

export function FormsPage() {
  return (
    <DocPage
      title="Формы и поля"
      lead={<>Поля всегда собираются через <Mono>FieldGroup</Mono> + <Mono>Field</Mono>: подпись, контрол, подсказка, ошибка. Подпись — над полем.</>}
    >
      <DocSection title="Пример: заявка на ремонт">
        <Example
          className="block"
          code={`<FieldGroup>
  <Field>
    <FieldLabel htmlFor="equipment">Оборудование</FieldLabel>
    <InputGroup>
      <InputGroupAddon><SearchIcon /></InputGroupAddon>
      <InputGroupInput id="equipment" placeholder="Код или название" />
    </InputGroup>
  </Field>
  <Field data-invalid>
    <FieldLabel htmlFor="downtime">Простой</FieldLabel>
    <InputGroup>
      <InputGroupInput id="downtime" aria-invalid defaultValue="-5" />
      <InputGroupAddon align="inline-end"><InputGroupText>мин</InputGroupText></InputGroupAddon>
    </InputGroup>
    <FieldError>Простой не может быть отрицательным</FieldError>
  </Field>
</FieldGroup>`}
        >
          <form className="max-w-xl" onSubmit={(e) => { e.preventDefault(); toast.success("Заявка создана", { description: "ЗН-2026-00482 · Линия сборки №1" }) }}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="equipment">Оборудование</FieldLabel>
                <InputGroup>
                  <InputGroupAddon><SearchIcon /></InputGroupAddon>
                  <InputGroupInput id="equipment" placeholder="Код или название, например ПР-114" />
                </InputGroup>
                <FieldDescription>Начните вводить — подскажем из справочника.</FieldDescription>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="f-area">Участок</FieldLabel>
                  <Select items={LINES} defaultValue={null}>
                    <SelectTrigger id="f-area" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {LINES.map((l) => (
                          <SelectItem key={l.label} value={l.value}>{l.label}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field data-invalid>
                  <FieldLabel htmlFor="downtime">Простой</FieldLabel>
                  <InputGroup>
                    <InputGroupInput id="downtime" aria-invalid defaultValue="-5" inputMode="numeric" />
                    <InputGroupAddon align="inline-end"><InputGroupText>мин</InputGroupText></InputGroupAddon>
                  </InputGroup>
                  <FieldError>Простой не может быть отрицательным</FieldError>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="descr">Описание неисправности</FieldLabel>
                <Textarea id="descr" placeholder="Что произошло, при каких условиях" rows={3} />
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="stop" />
                <FieldLabel htmlFor="stop" className="font-normal">Линия остановлена</FieldLabel>
              </Field>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline">Отмена</Button>
                <Button type="submit">Создать заявку</Button>
              </div>
            </FieldGroup>
          </form>
        </Example>
      </DocSection>

      <DocSection
        title="Проверка по правилам"
        description={<>
          <Mono>useForm</Mono> и <Mono>rules</Mono>: ошибка появляется, когда вы ушли из поля или нажали «Создать», и исчезает,
          как только значение исправлено. При отправке фокус — на первое поле с ошибкой. Номер {TAKEN_SERIAL} «сервер» отклонит.
        </>}
      >
        <Example className="block" code={VALIDATED_CODE}>
          <ValidatedRequestForm />
        </Example>
        <PropsTable
          rows={[
            { name: "rules.required", values: "(текст?)", note: "Заполнено. Пустая строка, пробелы, пустой список и false — ошибка." },
            { name: "rules.minLength / maxLength", values: "(n, текст?)", note: "Длина строки или списка. «Не короче 10 символов»." },
            { name: "rules.number / integer", values: "(текст?)", note: "Число; запятая — тоже разделитель." },
            { name: "rules.min / max", values: "(n, текст?)", note: "Пределы числа: «Не больше 1 440»." },
            { name: "rules.pattern", values: "(RegExp, текст?)", note: "Формат: номера, коды, табельные." },
            { name: "rules.email", values: "(текст?)", note: "Адрес почты." },
            { name: "rules.sameAs", values: "(поле, текст?)", note: "Совпадает с другим полем — повтор пароля." },
            { name: "своё правило", values: "(value, values) => true | текст", note: "Любая проверка; values — все поля формы." },
          ]}
        />
      </DocSection>

      <DocSection title="Состояния поля">
        <Example className="grid gap-6 sm:grid-cols-3" code={`<Input placeholder="Обычное" />\n<Input disabled defaultValue="Недоступно" />\n<Input aria-invalid defaultValue="Ошибка" />`}>
          <Field><FieldLabel htmlFor="s1">Обычное</FieldLabel><Input id="s1" placeholder="Введите значение" /></Field>
          <Field data-disabled><FieldLabel htmlFor="s2">Недоступно</FieldLabel><Input id="s2" disabled defaultValue="ПР-114" /></Field>
          <Field data-invalid><FieldLabel htmlFor="s3">Ошибка</FieldLabel><Input id="s3" aria-invalid defaultValue="ПР-1" /><FieldError>Нет такого кода</FieldError></Field>
        </Example>
      </DocSection>

      <Rules
        do={[
          "Подпись над полем, коротко: «Оборудование», а не «Введите оборудование».",
          "Единицы измерения — в аддоне справа (мин, шт, кг).",
          "Ошибку пишите по-человечески и с выходом: что не так и как исправить.",
          "Проверяйте через useForm и rules: ошибка — после ухода из поля и при отправке, не на каждый символ.",
          "Ошибку, которую нашёл сервер, — через form.setErrors: она держится, пока поле не изменят.",
        ]}
        dont={[
          "Не используйте placeholder вместо подписи.",
          "Не блокируйте кнопку отправки без объяснения — лучше покажите ошибки.",
          "Не верстайте форму div + space-y — только FieldGroup.",
        ]}
      />
    </DocPage>
  )
}

/* ─────────────────────────── Статусы ─────────────────────────── */

export function StatusesPage() {
  return (
    <DocPage
      title="Статусы и бейджи"
      lead={<>Единый словарь статусов для всех модулей — компонент <Mono>{"<StatusBadge />"}</Mono>. Статус = значок своей формы + слово. Цвет никогда не единственный носитель смысла.</>}
    >
      <DocSection title="Словарь статусов">
        <Example code={`import { StatusBadge } from "@/components/mgc/status-badge"\n\n<StatusBadge status="in_progress" />\n<StatusBadge status="stopped" label="Авария" />`}>
          {STATUS_LIST.map((s) => <StatusBadge key={s.key} status={s.key} />)}
        </Example>
        <PropsTable
          rows={STATUS_LIST.map((s) => ({ name: s.key, values: `variant="${s.variant}"`, note: s.label }))}
        />
      </DocSection>
      <DocSection
        title="Версия приложения"
        description="VersionBadge — одна плашка версии на все модули. Её место — последняя строка бокового меню, под пользователем: PlatformSidebar ставит её сам, нужен только проп version. Нажмите на плашку: сведения о сборке и «Скопировать для поддержки». Отдельно плашка ставится только там, где меню нет: экран входа и терминал участка — внизу по центру."
      >
        <Example
          code={`// В приложении — только так, место выбирает само меню:
<PlatformSidebar
  version={{
    appName: "ТОиР",
    version: __APP_VERSION__,       // из package.json, подставляется при сборке
    environment: "test",            // production — без метки
    buildDate: __BUILD_DATE__,
    commit: __COMMIT__,
    changelogUrl: "/changelog",
  }}
  …
/>

// Экран входа и терминал участка (меню нет) — внизу по центру:
<VersionBadge appName="ТОиР" version={__APP_VERSION__} environment="test" />`}
        >
          <VersionBadge appName="ТОиР" version="2.4.1" buildDate="2026-11-28T09:40:00+03:00" commit="62581ef" changelogUrl="#statuses" />
          <VersionBadge appName="ТОиР" version="2.5.0" environment="test" buildDate="2026-11-29T18:05:00+03:00" commit="a41c9d0" />
          <VersionBadge appName="ТОиР" version="2.5.1" environment="development" />
          <VersionBadge appName="ТОиР" version="2.5.0" environment="test" compact />
        </Example>
        <Rules
          do={[
            "Версия — из package.json при сборке; одна и та же в меню, в окне и в сообщениях поддержке.",
            "Тестовый и разработческий стенды — всегда с меткой среды.",
            "Номер — три числа: «2.4.1» (крупные изменения · новые функции · исправления).",
          ]}
          dont={[
            "Не ставьте версию в шапку, в заголовок или в контент страницы.",
            "Не пишите номер версии в коде руками — он разойдётся со сборкой.",
            "Не помечайте рабочую систему: метка означает «здесь не настоящие данные».",
          ]}
        />
      </DocSection>
      <DocSection title="Бейджи" description="Badge — короткая метка: категория, счётчик, тег. Для статусов используйте StatusBadge.">
        <Example code={`<Badge>Новое</Badge>\n<Badge variant="outline">Сварка</Badge>\n<Badge variant="success">+2,4%</Badge>\n<Badge variant="destructive">Критично</Badge>`}>
          <Badge>По умолчанию</Badge>
          <Badge variant="secondary">Вторичный</Badge>
          <Badge variant="outline">Сварка</Badge>
          <Badge variant="info">Инфо</Badge>
          <Badge variant="success">+2,4%</Badge>
          <Badge variant="warning">Скоро срок</Badge>
          <Badge variant="destructive">Критично</Badge>
        </Example>
      </DocSection>
      <DocSection title="Уведомления в потоке" description="Alert — сообщение, привязанное к экрану или блоку. Не всплывает, не исчезает сам.">
        <div className="grid gap-3 md:grid-cols-2">
          <Alert variant="info"><InfoIcon /><AlertTitle>Плановое обслуживание</AlertTitle><AlertDescription>Пресс ПР-114 будет недоступен 28.11 с 08:00 до 12:00.</AlertDescription></Alert>
          <Alert variant="success"><CheckCircle2Icon /><AlertTitle>План смены выполнен</AlertTitle><AlertDescription>Выпущено 1 248 из 1 200 изделий.</AlertDescription></Alert>
          <Alert variant="warning"><AlertTriangleIcon /><AlertTitle>Отклонение от такта</AlertTitle><AlertDescription>Линия №2 отстаёт на 6% за последний час.</AlertDescription></Alert>
          <Alert variant="critical"><OctagonXIcon /><AlertTitle>Остановка линии</AlertTitle><AlertDescription>Сварочный участок стоит 14 мин. Ответственный уведомлён.</AlertDescription></Alert>
        </div>
      </DocSection>
    </DocPage>
  )
}

/* ─────────────────────── Карточки и KPI ─────────────────────── */

/* ── Пример Card: карточка оборудования («паспорт») ── */

type ServiceTone = "ok" | "soon" | "due"

/** Тон обслуживания: по оставшимся часам, а не по проценту — «8 ч» понятнее «98%». */
function serviceTone(left: number, interval: number): ServiceTone {
  if (left <= 0) return "due"
  if (left <= 24 || left / interval <= 0.05) return "soon"
  return "ok"
}

/** Кольцо «до ТО»: заполнение — израсходованная наработка; трек — светлая ступень того же цвета. */
function ServiceRing({ used, interval, tone }: { used: number; interval: number; tone: ServiceTone }) {
  const R = 30
  const L = 2 * Math.PI * R
  const p = Math.min(1, Math.max(0, used / interval))
  const color = { ok: "var(--primary)", soon: "var(--warning)", due: "var(--destructive)" }[tone]
  return (
    <svg viewBox="0 0 76 76" className="size-[76px] shrink-0" aria-hidden>
      <circle cx="38" cy="38" r={R} fill="none" stroke={`color-mix(in oklch, ${color} 16%, transparent)`} strokeWidth="8" />
      <circle
        cx="38"
        cy="38"
        r={R}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${L * p} ${L}`}
        transform="rotate(-90 38 38)"
      />
    </svg>
  )
}

function EquipmentCard({
  name,
  code,
  area,
  status,
  hours,
  lastService,
  openRequests,
  used,
  interval,
  nextDate,
  owner,
  stop,
}: {
  name: string
  code: string
  area: string
  status: "in_progress" | "stopped"
  hours: string
  lastService: string
  openRequests: number
  used: number
  interval: number
  nextDate: string
  owner: string
  stop?: { reason: string; minutes: number }
}) {
  const left = Math.max(0, interval - used)
  const tone = serviceTone(left, interval)
  const initials = owner.split(/\s+/).slice(0, 2).map((p) => p[0]).join("")
  const when = tone === "due" ? "ТО просрочено" : tone === "soon" ? `ТО через ${left} ч` : `до ТО · ${nextDate}`
  return (
    <Card className="gap-5">
      <CardHeader>
        <CardTitle className="text-base leading-snug text-balance">{name}</CardTitle>
        <CardDescription className="flex flex-wrap items-center gap-x-1.5">
          <span className="font-mono text-[13px] text-foreground">{code}</span>
          <span aria-hidden>·</span>
          <span>{area}</span>
        </CardDescription>
        <CardAction>
          <StatusBadge status={status} />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        {/* главное: сколько осталось до ТО */}
        <div
          role="meter"
          aria-label={`Наработка до ТО: ${used} из ${interval} ч, осталось ${left} ч, ТО ${nextDate}`}
          aria-valuemin={0}
          aria-valuemax={interval}
          aria-valuenow={used}
          className="flex items-center gap-4"
        >
          <ServiceRing used={used} interval={interval} tone={tone} />
          <div className="flex min-w-0 flex-col gap-1">
            <span className="flex items-baseline gap-1">
              <span className={cn("text-[1.75rem] leading-none font-semibold tracking-tight", tone === "due" && "text-destructive")}>
                {left.toLocaleString("ru-RU")}
              </span>
              <span className="text-sm text-muted-foreground">ч из {interval.toLocaleString("ru-RU")}</span>
            </span>
            <span className={cn("text-sm", tone === "ok" ? "text-muted-foreground" : tone === "soon" ? "font-medium text-warning" : "font-medium text-destructive")}>
              {when}
            </span>
          </div>
        </div>

        {stop && (
          <div className="flex items-start gap-2.5 rounded-lg bg-destructive-soft px-3 py-2.5 text-sm text-destructive">
            <AlertTriangleIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span className="min-w-0">
              <span className="font-semibold">Остановка {stop.minutes} мин</span> — {stop.reason}
            </span>
          </div>
        )}

        {/* факты строкой — переносятся, а не обрезаются */}
        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground [&_svg]:size-4 [&_svg]:shrink-0">
          <li className="flex items-center gap-1.5"><ClockIcon aria-hidden /><span><span className="text-foreground">{hours} ч</span> наработки</span></li>
          <li className="flex items-center gap-1.5"><WrenchIcon aria-hidden /><span>ТО <span className="text-foreground">{lastService}</span></span></li>
          <li className={cn("flex items-center gap-1.5", openRequests > 1 && "font-medium text-foreground")}>
            <ClipboardListIcon aria-hidden />
            <span>{openRequests ? `${openRequests} ${openRequests === 1 ? "заявка" : "заявки"}` : "нет заявок"}</span>
          </li>
        </ul>
      </CardContent>

      <CardFooter className="gap-2 border-t py-3">
        <span className="flex min-w-0 flex-1 items-center gap-2 text-sm">
          <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground">{initials}</span>
          <span className="truncate text-muted-foreground">{owner}</span>
        </span>
        <Button variant="ghost" size="sm">История</Button>
        <Button size="sm">Открыть</Button>
      </CardFooter>
    </Card>
  )
}

export function CardsPage() {
  return (
    <DocPage
      title="Карточки и KPI"
      lead="Card — контейнер блока на дашборде. StatCard — KPI-карточка: подпись, значение, изменение и мини-график — столбики по сменам, тренд или шкала к цели."
    >
      <DocSection
        title="StatCard"
        description="Подпись, значение, изменение к прошлому периоду и мини-график по задаче показателя: столбики по сменам, тренд или шкала к цели. Наведите на график — покажет значение периода."
      >
        <Example
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 [&>*]:self-stretch"
          code={`<StatCard label="Выпуск за смену" value="1 248" unit="шт" delta={4.2}
  chart={{ type: "bars", data: [1120, 1184, 1090, 1205, 1162, 980, 1197, 1248], labels: смены }} />
<StatCard label="OEE" value="78,4" unit="%" delta={1.3} chart={{ type: "meter", value: 78.4, target: 85 }} />
<StatCard label="Простои" value="47" unit="мин" delta={-7.8} higherIsBetter={false}
  chart={{ type: "area", data: [62, 58, 71, 49, 55, 42, 51, 47] }} />`}
        >
          <StatCard label="Выпуск за смену" value="1 248" unit="шт" delta={4.2} deltaLabel="к прошлой смене" icon={<FactoryIcon />} chart={{ type: "bars", data: [1120, 1184, 1090, 1205, 1162, 980, 1197, 1248], labels: SHIFT_LABELS }} />
          <StatCard label="OEE" value="78,4" unit="%" delta={1.3} deltaLabel="к прошлой неделе" chart={{ type: "meter", value: 78.4, target: 85 }} />
          <StatCard label="Простои" value="47" unit="мин" delta={-7.8} higherIsBetter={false} deltaLabel="к прошлой смене" chart={{ type: "area", data: [62, 58, 71, 49, 55, 42, 51, 47], labels: SHIFT_LABELS }} />
          <StatCard label="Брак" value="0,8" unit="%" delta={-27} higherIsBetter={false} deltaLabel="к прошлой смене" chart={{ type: "area", data: [1.4, 1.2, 1.1, 1.3, 0.9, 1.0, 1.1, 0.8], labels: SHIFT_LABELS }} />
        </Example>
        <Example
          className="grid gap-4 md:grid-cols-[1.2fr_1fr_1fr] [&>*]:self-stretch"
          code={`<StatCard emphasis label="Выполнение плана" value="94" unit="%" delta={3.1}
  chart={{ type: "meter", value: 94, target: 100 }} />`}
        >
          <StatCard emphasis label="Выполнение плана смены" value="94" unit="%" delta={3.1} deltaLabel="к вчера" chart={{ type: "meter", value: 94, target: 100 }} />
          <StatCard label="Открытые заявки" value="57" delta={-4.2} higherIsBetter={false} deltaLabel="к прошлой неделе" chart={{ type: "bars", data: [71, 66, 64, 69, 61, 59, 57], labels: ["нед 41", "нед 42", "нед 43", "нед 44", "нед 45", "нед 46", "нед 47"] }} />
          <StatCard label="Средний простой" value="18" unit="мин" delta={0} higherIsBetter={false} deltaLabel="к прошлой неделе" chart={{ type: "area", data: [21, 19, 22, 18, 17, 19, 18] }} />
        </Example>
        <Example
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 [&>*]:self-stretch"
          code={`// Статусы заявок: цвет категории (tone) — и у метки, и у графика, и у доли
<StatCard label="Новые" value="12" tone="steel" delta={2.7} deltaLabel="к прошлой неделе"
  chart={{ type: "bars", data: [9, 14, 11, 8, 13, 10, 11, 12], labels: недели }}
  share={{ value: 12, total: 187, of: "заявок" }} />`}
        >
          <StatCard label="Новые" value="12" tone="steel" delta={2.7} deltaLabel="к прошлой неделе" chart={{ type: "bars", data: [9, 14, 11, 8, 13, 10, 11, 12], labels: WEEK_LABELS }} share={{ value: 12, total: 187, of: "заявок" }} />
          <StatCard label="Ожидают запчасти" value="20" tone="ochre" delta={2.7} higherIsBetter={false} deltaLabel="к прошлой неделе" chart={{ type: "bars", data: [14, 16, 15, 19, 17, 18, 19, 20], labels: WEEK_LABELS }} share={{ value: 20, total: 187, of: "заявок" }} />
          <StatCard label="В работе" value="57" tone="rose" delta={-0.6} deltaLabel="к прошлой неделе" chart={{ type: "bars", data: [61, 55, 58, 63, 60, 59, 57, 57], labels: WEEK_LABELS }} share={{ value: 57, total: 187, of: "заявок" }} />
          <StatCard label="Выполнены" value="98" tone="olive" delta={2.9} deltaLabel="к прошлой неделе" chart={{ type: "bars", data: [81, 86, 90, 88, 93, 91, 95, 98], labels: WEEK_LABELS }} share={{ value: 98, total: 187, of: "заявок" }} />
        </Example>
        <Rules
          do={[
            "График по задаче: столбики — значения по сменам/дням, тренд — динамика, шкала — доля к цели",
            "8–12 периодов в мини-графике; подписи периодов (labels) — для подсказки при наведении",
            "emphasis — одна главная цифра экрана (выполнение плана смены)",
            "tone — когда карточки соответствуют статусам или категориям и их серии на графике",
          ]}
          dont={[
            "Мини-график ради украшения — без данных за периоды лучше без графика",
            "Две и больше карточек emphasis на одном экране",
            "Красить значение цветом: цвет — только у изменения и текущего периода",
          ]}
        />
      </DocSection>
      <MeterSection />

      <DocSection
        title="Card"
        description="Контейнер блока: CardHeader → CardTitle/CardDescription (+ CardAction) → CardContent → CardFooter. Пример — карточка оборудования в трёх состояниях: работает, скоро ТО, остановка."
      >
        <Example
          className="grid gap-4 md:grid-cols-2 min-[100rem]:grid-cols-3 [&>*]:self-stretch"
          code={`<Card>
  <CardHeader>
    <CardTitle>Пресс гидравлический</CardTitle>
    <CardDescription>ПР-114 · Линия сборки №1</CardDescription>
    <CardAction><StatusBadge status="in_progress" /></CardAction>
  </CardHeader>
  <CardContent>
    <ServiceRing used={212} interval={250} />  {/* кольцо «до ТО» + «38 ч из 250» */}
    <Facts />                                  {/* наработка · последнее ТО · заявки — строкой */}
  </CardContent>
  <CardFooter>…ответственный · История · Открыть</CardFooter>
</Card>`}
        >
          <EquipmentCard
            name="Пресс гидравлический"
            code="ПР-114"
            area="Линия сборки №1"
            status="in_progress"
            hours="4 212"
            lastService="14.11.2026"
            openRequests={1}
            used={212}
            interval={250}
            nextDate="02.12.2026"
            owner="Иванов А. С."
          />
          <EquipmentCard
            name="Компрессор винтовой"
            code="КВ-05"
            area="Энергоцех"
            status="in_progress"
            hours="11 870"
            lastService="21.10.2026"
            openRequests={0}
            used={392}
            interval={400}
            nextDate="28.11.2026"
            owner="Петрова Е. В."
          />
          <EquipmentCard
            name="Робот сварочный"
            code="РС-07"
            area="Сварочный участок"
            status="stopped"
            hours="9 034"
            lastService="02.11.2026"
            openRequests={3}
            used={118}
            interval={500}
            nextDate="19.12.2026"
            owner="Ким Д. А."
            stop={{ reason: "Обрыв проволоки, подающий механизм", minutes: 14 }}
          />
        </Example>
        <Rules
          do={[
            "Одна карточка — один объект: название, код, где стоит, статус в шапке",
            "Цифры, по которым принимают решение, — крупно; подписи — мелко и приглушённо",
            "Кольцо до ТО окрашено по оставшимся часам: штатно — графит, ≤ 24 ч — предупреждение, просрочено — красный",
            "Одно главное действие в подвале; второстепенные — outline или ghost",
          ]}
          dont={[
            "Шкала без числа рядом — «85%» ничего не говорит, «38 ч до ТО» — говорит",
            "Карточка в карточке",
            "Больше двух кнопок в подвале",
            "Обрезать факты «…» — пусть переносятся строкой",
          ]}
        />
      </DocSection>
    </DocPage>
  )
}

/* ───────────────────────── Обратная связь ───────────────────────── */

export function FeedbackPage() {
  return (
    <DocPage
      title="Обратная связь"
      lead="Toast — результат действия, исчезает сам. Progress — известная длительность. Skeleton — загрузка структуры. Spinner — короткое ожидание в кнопке. Empty — пустое состояние с выходом."
    >
      <DocSection title="Toast">
        <Example code={`import { toast } from "sonner"\n\ntoast.success("Заявка создана", { description: "ЗН-2026-00482" })\ntoast.error("Не удалось сохранить", { description: "Нет связи с сервером" })`}>
          <Button variant="outline" onClick={() => toast.success("Заявка создана", { description: "ЗН-2026-00482 · Линия сборки №1" })}>Успех</Button>
          <Button variant="outline" onClick={() => toast.error("Не удалось сохранить", { description: "Нет связи с сервером. Повторите через минуту." })}>Ошибка</Button>
          <Button variant="outline" onClick={() => toast("Отчёт формируется", { description: "Пришлём ссылку, когда будет готов" })}>Нейтральный</Button>
          <span className="text-sm text-muted-foreground">Горячие клавиши: <Kbd>D</Kbd> — сменить тему</span>
        </Example>
      </DocSection>
      <DocSection title="Загрузка">
        <Example className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <span className="text-sm">Выгрузка отчёта · 64%</span>
            <Progress value={64} />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/2" /></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Spinner /> Загрузка данных…</div>
        </Example>
      </DocSection>
      <DocSection title="Пустое состояние">
        <Example className="block">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon"><WrenchIcon /></EmptyMedia>
              <EmptyTitle>Заявок нет</EmptyTitle>
              <EmptyDescription>На выбранном участке за этот период заявок на ремонт не было.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button><PlusIcon data-icon="inline-start" />Создать заявку</Button>
            </EmptyContent>
          </Empty>
        </Example>
      </DocSection>
    </DocPage>
  )
}

