import { useState } from "react"
import { Bell, Radio, Waves } from "lucide-react"

import { AlarmQueue, AlertRuleEditor, HealthOverview, LiveEventFeed, LogViewer, MonitorTimeRange, ResourceTopology, UptimeHistory, type DispatchAlarm, type DispatchLink, type DispatchLog, type DispatchResource, type DispatchRule, type MonitorRange, type UptimeBucket } from "@/components/mgc/dispatch-monitoring"
import { Button } from "@/components/ui/button"
import { DocPage, DocSection, Example } from "@/showcase/doc"

const MINUTE = 60_000
const START = Date.UTC(2026, 10, 30, 10, 0)
const INITIAL_ALARMS: DispatchAlarm[] = [
  { id: "battery", title: "Шлюз не отвечает", source: "Шлюз Юг", at: START - 3 * MINUTE, priority: "critical", state: "new" },
  { id: "ping", title: "Рост задержки на линии", source: "Линия А", at: START - 7 * MINUTE, priority: "warning", state: "new" },
  { id: "archive", title: "Архив восстановлен", source: "Архив телеметрии", at: START - 38 * MINUTE, priority: "info", state: "resolved" },
]
const INITIAL_EVENTS: DispatchLog[] = [
  { id: "sc2", source: "Шлюз Юг", at: START - 3 * MINUTE, message: "Нет ответа за 3 попытки", priority: "critical", detail: "GW_TIMEOUT · attempts=3 · site=south" },
  { id: "sc1", source: "Линия А", at: START - 7 * MINUTE, message: "Задержка превысила 150 мс", priority: "warning", detail: "LATENCY_HIGH · observed=184ms" },
  { id: "sc0", source: "Архив телеметрии", at: START - 38 * MINUTE, message: "Восстановлено чтение архива", priority: "info", detail: "STORE_READY · queue_depth=0" },
]
const RESOURCES: DispatchResource[] = [
  { id: "line", name: "Линия А", health: "degraded", latencyMs: 184 },
  { id: "north", name: "Шлюз Север", health: "healthy", latencyMs: 31 },
  { id: "south", name: "Шлюз Юг", health: "down" },
  { id: "archive", name: "Архив телеметрии", health: "healthy", latencyMs: 23 },
]
const LINKS: DispatchLink[] = [
  { from: "line", to: "north" }, { from: "line", to: "south" }, { from: "north", to: "archive" }, { from: "south", to: "archive" },
]
const WINDOWS: Record<string, number[]> = {
  line: [20, 20, 20, 20, 20, 20, 20, 19, 18, 19, 20, 18],
  north: [20, 20, 20, 20, 20, 20, 20, 20, 19, 20, 20, 20],
  south: [20, 20, 20, 18, 20, 19, 16, 8, 0, 0, 0, -1],
  archive: [19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
}

function DispatchDesk() {
  const [now, setNow] = useState(START)
  const [range, setRange] = useState<MonitorRange>({ minutes: 60, frozenAt: null })
  const [alarms, setAlarms] = useState(INITIAL_ALARMS)
  const [entries, setEntries] = useState(INITIAL_EVENTS)
  const [selected, setSelected] = useState("line")
  const [rule, setRule] = useState<DispatchRule>({ operator: "gt", threshold: 150 })
  const [reading, setReading] = useState<number | undefined>(undefined)
  const resources = RESOURCES.map((resource) => resource.id === "line" && reading !== undefined
    ? { ...resource, latencyMs: reading, health: (reading > 150 ? "degraded" : "healthy") as DispatchResource["health"] }
    : resource)
  const resource = resources.find((row) => row.id === selected)
  const end = range.frozenAt ?? now
  const inRange = ({ at }: { at: number }) => at <= end && at >= end - range.minutes * MINUTE
  const rows = entries.filter(inRange)
  const window: UptimeBucket[] = (WINDOWS[selected] ?? []).map((ok, i, all) => {
    const at = START - (all.length - i) * 5 * MINUTE
    return { id: String(at), label: `${new Date(at).toISOString().slice(11, 16)} UTC`, total: ok < 0 ? 0 : 20, ok, at }
  }).filter(inRange)
  const active = alarms.filter((alarm) => alarm.state !== "resolved").length

  function updateAlarm(id: string, state: "acknowledged" | "resolved") {
    const alarm = alarms.find((entry) => entry.id === id)
    if (!alarm || (state === "acknowledged" ? alarm.state !== "new" : alarm.state !== "acknowledged")) return
    setAlarms((old) => old.map((entry) => entry.id === id ? { ...entry, state } : entry))
    setNow(now + MINUTE)
    setEntries((old) => [{
      id: `${id}:${state}`, source: alarm.source, at: now + MINUTE, message: state === "resolved" ? `Закрыта тревога: ${alarm.title}` : `Принята тревога: ${alarm.title}`,
      priority: "info", detail: `OPERATOR_ACTION · alarm=${id} · state=${state}`,
    }, ...old])
  }

  function simulate() {
    const next = now + MINUTE
    const id = `sample-${next}`
    const value = reading === 208 ? 114 : 208
    setNow(next)
    setReading(value)
    setEntries((old) => [{ id, source: "Линия А", at: next, message: `Новый замер: ${value} мс`,
      priority: value > 150 ? "warning" : "info", detail: `PROBE_SAMPLE · latency_ms=${value}` }, ...old])
  }

  return <div className="grid min-w-0 gap-4">
    <div className="grid gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Мониторинг · демо</p>
          <p className="mt-1 text-xl font-semibold">Производственный контур</p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={simulate}><Waves aria-hidden="true" />Симулировать замер</Button>
      </div>
      <dl className="grid grid-cols-2 gap-2 border-y py-3 sm:grid-cols-3">
        {[["Открытые тревоги", active], ["Ресурсы", resources.length], ["События за период", rows.length]].map(([label, value]) =>
          <div key={label} className="grid gap-1"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="text-xl font-semibold tabular-nums">{value}</dd></div>)}
      </dl>
      <MonitorTimeRange value={range} onValueChange={setRange} now={now} />
    </div>

    <div className="grid min-w-0 gap-4 xl:grid-cols-2">
      <Panel title="Тревоги" icon={<Bell aria-hidden="true" className="size-4" />}>
        <AlarmQueue alarms={alarms} onAcknowledge={(id) => updateAlarm(id, "acknowledged")} onResolve={(id) => updateAlarm(id, "resolved")} />
      </Panel>
      <Panel title="Лента событий (UTC)" icon={<Radio aria-hidden="true" className="size-4" />}>
        <LiveEventFeed events={rows} />
      </Panel>
      <Panel title="Топология контура">
        <ResourceTopology resources={resources} links={LINKS} value={selected} onValueChange={setSelected} />
      </Panel>
      <Panel title="Состояние узлов">
        <HealthOverview resources={resources} value={selected} onValueChange={setSelected} />
      </Panel>
      <Panel title={`Доступность: ${resource?.name}`}>
        <UptimeHistory key={selected} buckets={window} />
      </Panel>
      <Panel title={`Проверка порога: ${resource?.name}`}>
        <AlertRuleEditor value={rule} onValueChange={setRule} reading={resource?.latencyMs} />
        <p className="text-xs text-muted-foreground">Проверка использует последний замер. Она не создаёт тревоги и не отправляет уведомления.</p>
      </Panel>
      <Panel title="Диагностический журнал" wide>
        <LogViewer entries={rows} />
      </Panel>
    </div>
  </div>
}

function Panel({ title, icon, children, wide }: { title: string; icon?: React.ReactNode; children: React.ReactNode; wide?: boolean }) {
  return <section aria-label={title} className={`grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 ${wide ? "xl:col-span-2" : ""}`}>
    <h3 className="flex items-center gap-2 text-sm font-semibold">{icon}{title}</h3>
    {children}
  </section>
}

function RuleExample() {
  const [rule, setRule] = useState<DispatchRule>({ operator: "gte", threshold: 100 })
  return <AlertRuleEditor value={rule} reading={100} onValueChange={setRule} />
}

export function DispatchDeskPage() {
  return <DocPage title="Пульт диспетчера" lead="От сигнала до закрытия тревоги: события, состояние контура и проверка порога на синтетической телеметрии.">
    <DocSection title="Производственная смена" description="Примите и закройте тревогу, остановите ленту или выберите узел, чтобы проверить его доступность.">
      <DispatchDesk />
    </DocSection>
    <DocSection title="Подключение к данным" description="Сеть и правила эскалации остаются в приложении. Очередь, диапазон и порог можно связать со своим API.">
      <Example code={'import { AlertRuleEditor } from "@mgc/ui"\n\n<AlertRuleEditor value={rule} onValueChange={setRule} reading={reading} />'}>
        <RuleExample />
      </Example>
    </DocSection>
  </DocPage>
}

