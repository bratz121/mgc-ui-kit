<script setup lang="ts">
import { computed, ref } from "vue"
import { AlarmQueue, AlertRuleEditor, Button, HealthOverview, LiveEventFeed, LogViewer, MonitorTimeRange, ResourceTopology, UptimeHistory,
  type DispatchAlarm, type DispatchLog, type DispatchResource, type DispatchRule, type MonitorRange } from "@mgc/ui-vue"

const minute = 60000
const start = Date.UTC(2026, 10, 30, 10)
const now = ref(start)
const range = ref<MonitorRange>({ minutes: 60, frozenAt: null })
const selected = ref("line")
const rule = ref<DispatchRule>({ operator: "gt", threshold: 150 })
const reading = ref(184)
const alarms = ref<DispatchAlarm[]>([
  { id: "south", at: start - 3 * minute, source: "Шлюз Юг", priority: "critical", state: "new", title: "Шлюз не отвечает" },
  { id: "lag", at: start - 7 * minute, source: "Линия А", priority: "warning", state: "new", title: "Рост задержки на линии" },
  { id: "arch", at: start - 38 * minute, source: "Архив телеметрии", priority: "info", state: "resolved", title: "Архив восстановлен" },
])
const events = ref<DispatchLog[]>([
  { id: "e2", at: start - 3 * minute, source: "Шлюз Юг", priority: "critical", message: "Нет ответа за 3 попытки", detail: "GW_TIMEOUT · attempts=3" },
  { id: "e1", at: start - 7 * minute, source: "Линия А", priority: "warning", message: "Задержка превысила 150 мс", detail: "LATENCY_HIGH · observed=184ms" },
  { id: "e0", at: start - 38 * minute, source: "Архив телеметрии", priority: "info", message: "Восстановлено чтение архива", detail: "STORE_READY · queue_depth=0" },
])
const links = [{ from: "line", to: "north" }, { from: "line", to: "south" }, { from: "north", to: "archive" }, { from: "south", to: "archive" }]
const resources = computed<DispatchResource[]>(() => [
  { id: "line", name: "Линия А", health: reading.value > 150 ? "degraded" : "healthy", latencyMs: reading.value },
  { id: "north", name: "Шлюз Север", health: "healthy", latencyMs: 31 },
  { id: "south", name: "Шлюз Юг", health: "down" },
  { id: "archive", name: "Архив телеметрии", health: "healthy", latencyMs: 23 },
])
const node = computed(() => resources.value.find((item) => item.id === selected.value))
const end = computed(() => range.value.frozenAt ?? now.value)
function inRange(at: number) { return at <= end.value && at >= end.value - range.value.minutes * minute }
const filtered = computed(() => events.value.filter((event) => inRange(event.at)))
const windows: Record<string, number[]> = { line: [20,20,20,20,20,20,20,19,18,19,20,18], north: [20,20,20,20,20,20,20,20,19,20,20,20], south: [20,20,20,18,20,19,16,8,0,0,0,-1], archive: [19,20,20,20,20,20,20,20,20,20,20,20] }
const buckets = computed(() => (windows[selected.value] ?? []).map((ok, i, all) => {
  const at = start - (all.length - i) * 5 * minute
  return { id: String(at), label: new Date(at).toISOString().slice(11, 16) + " UTC", total: ok < 0 ? 0 : 20, ok, at }
}).filter((item) => inRange(item.at)))
const active = computed(() => alarms.value.filter((alarm) => alarm.state !== "resolved").length)
function add(event: Omit<DispatchLog, "id" | "at">) {
  now.value += minute
  events.value = [{ ...event, id: String(now.value), at: now.value }, ...events.value]
}
function update(id: string, state: "acknowledged" | "resolved") {
  const alarm = alarms.value.find((item) => item.id === id)
  if (!alarm || alarm.state !== (state === "resolved" ? "acknowledged" : "new")) return
  alarms.value = alarms.value.map((item) => item.id === id ? { ...item, state } : item)
  add({ source: alarm.source, priority: "info", message: (state === "resolved" ? "Закрыта тревога: " : "Принята тревога: ") + alarm.title, detail: "OPERATOR_ACTION · alarm=" + id + " · state=" + state })
}
function simulate() {
  reading.value = reading.value === 208 ? 114 : 208
  add({ source: "Линия А", priority: reading.value > 150 ? "warning" : "info", message: "Новый замер: " + reading.value + " мс", detail: "PROBE_SAMPLE · latency_ms=" + reading.value })
}
</script>

<template>
  <div class="grid w-full min-w-0 gap-4">
    <div class="grid gap-3 rounded-xl border bg-card p-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-sm font-semibold">Производственный контур</p>
        <Button type="button" variant="outline" size="sm" @click="simulate">Симулировать замер</Button>
      </div>
      <dl class="grid grid-cols-2 gap-2 border-y py-3 sm:grid-cols-3">
        <div><dt class="text-xs text-muted-foreground">Открытые тревоги</dt><dd class="text-xl font-semibold tabular-nums">{{ active }}</dd></div>
        <div><dt class="text-xs text-muted-foreground">Ресурсы</dt><dd class="text-xl font-semibold tabular-nums">{{ resources.length }}</dd></div>
        <div><dt class="text-xs text-muted-foreground">События за период</dt><dd class="text-xl font-semibold tabular-nums">{{ filtered.length }}</dd></div>
      </dl>
      <MonitorTimeRange v-model="range" :now="now" />
    </div>
    <div class="grid min-w-0 gap-4 xl:grid-cols-2">
      <section aria-label="Тревоги" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Тревоги</h3>
        <AlarmQueue :alarms="alarms" @acknowledge="update($event, 'acknowledged')" @resolve="update($event, 'resolved')" />
      </section>
      <section aria-label="Лента событий (UTC)" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Лента событий (UTC)</h3>
        <LiveEventFeed :events="filtered" />
      </section>
      <section aria-label="Топология контура" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Топология контура</h3>
        <ResourceTopology v-model="selected" :resources="resources" :links="links" />
      </section>
      <section aria-label="Состояние узлов" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Состояние узлов</h3>
        <HealthOverview v-model="selected" :resources="resources" selectable />
      </section>
      <section :aria-label="'Доступность: ' + node.name" v-if="node" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Доступность: {{ node.name }}</h3>
        <UptimeHistory :key="selected" :buckets="buckets" />
      </section>
      <section :aria-label="'Проверка порога: ' + node.name" v-if="node" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <h3 class="text-sm font-semibold">Проверка порога: {{ node.name }}</h3>
        <AlertRuleEditor v-model="rule" :reading="node.latencyMs" />
        <p class="text-xs text-muted-foreground">Проверка использует последний замер и не создаёт тревогу.</p>
      </section>
      <section aria-label="Диагностический журнал" class="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 xl:col-span-2">
        <h3 class="text-sm font-semibold">Диагностический журнал</h3>
        <LogViewer :entries="filtered" />
      </section>
    </div>
  </div>
</template>
