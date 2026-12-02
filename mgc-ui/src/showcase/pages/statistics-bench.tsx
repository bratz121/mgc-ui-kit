import { useState } from "react"

import { BoxPlot, CalendarHeatmap, ControlChart, HistogramChart, ParetoChart, WaterfallChart } from "@/components/mgc/statistics-charts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DocPage, DocSection } from "@/showcase/doc"

const DATA = {
  morning: {
    label: "Утренняя смена",
    samples: [42, 43, 43, 45, 46, 47, 45, 44, 46, 48, 43, 52, 44, 45, 47, 44, 46, 45, 48, 56],
    causes: [2, 9, 4, 1, 5],
    changes: [18, -6, -3, 12, -7],
  },
  evening: {
    label: "Вечерняя смена",
    samples: [41, 39, 42, 40, 44, 43, 42, 39, 42, 40, 47, 44, 43, 41, 39, 42, 43, 44, 43, 31],
    causes: [7, 3, 11, 6, 3],
    changes: [12, -8, -9, 8, -4],
  },
} as const
const CAUSES = ["Сырьё", "Оснастка", "Маркировка", "Упаковка", "Другое"]
const STEPS = ["Доп. выпуск", "Наладка", "Брак", "Вторая партия", "Перенос"]
const CALENDAR = Array.from({ length: 28 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 10, i + 1)).toISOString().slice(0, 10), count: (i * 13) % 17,
})).filter((_, i) => i % 8 !== 6)

function AnalyticsGrid() {
  const [shift, setShift] = useState<keyof typeof DATA>("morning")
  const [bins, setBins] = useState(6)
  const [upper, setUpper] = useState(51)
  const data = DATA[shift]
  const control = data.samples.map((value, i) => ({ id: String(i), label: `Замер ${i + 1}`, value }))
  const categories = CAUSES.map((label, i) => ({ id: String(i), label, count: data.causes[i] }))
  const steps = STEPS.map((label, i) => ({ id: String(i), label, delta: data.changes[i] }))
  const readings = CALENDAR.map((day) => ({ ...day, count: shift === "morning" ? day.count : (day.count * 3) % 11 }))
  return <div className="grid min-w-0 gap-4">
    <div className="grid items-end gap-3 rounded-xl border bg-muted/30 p-4 sm:grid-cols-[1fr_auto]">
      <div className="grid gap-1.5">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Сводка по смене</p>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Набор измерений">
          {Object.entries(DATA).map(([key, value]) => <Button key={key} type="button" size="sm" variant={shift === key ? "secondary" : "outline"}
            aria-pressed={shift === key} onClick={() => setShift(key as keyof typeof DATA)}>{value.label}</Button>)}
        </div>
      </div>
      <p className="text-sm text-muted-foreground" role="status">{data.label} · {data.samples.length} замеров</p>
    </div>
    <div className="grid min-w-0 items-start gap-4 xl:grid-cols-2">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <HistogramChart label="Распределение размеров, мм" samples={data.samples} bins={bins} />
        <label className="grid gap-1.5 text-sm">Интервалы: {bins}
          <input type="range" min={3} max={12} value={bins} className="w-full accent-primary" onChange={(event) => setBins(event.target.valueAsNumber)} />
        </label>
      </div>
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <ControlChart label="Стабильность процесса, мм" samples={control} lower={37} upper={upper} target={45} />
        <label className="flex flex-wrap items-center gap-2 text-sm">Верхняя граница, мм
          <Input type="number" min={45} max={65} value={Number.isFinite(upper) ? upper : ""} onChange={(event) => setUpper(event.target.valueAsNumber)} className="w-24" />
        </label>
      </div>
      <div className="min-w-0 rounded-xl border bg-card p-4"><ParetoChart label="Причины брака" categories={categories} /></div>
      <div className="min-w-0 rounded-xl border bg-card p-4"><WaterfallChart label="Изменение выпуска, шт." steps={steps} start={100} /></div>
      <div className="min-w-0 rounded-xl border bg-card p-4"><BoxPlot label="Разброс размеров, мм" samples={data.samples} /></div>
      <div className="min-w-0 rounded-xl border bg-card p-4"><CalendarHeatmap label="Замечания по дням" days={readings} from="2026-11-01" to="2026-11-28" /></div>
    </div>
  </div>
}

export function StatisticsBenchPage() {
  return <DocPage title="Стенд статистики" lead="Сравнение двух смен: распределение размеров, контрольные границы, причины брака и выпуск по операциям.">
    <DocSection title="Качество и выпуск" description="Переключите смену, измените число интервалов или порог. Под каждым графиком можно открыть таблицу исходных или рассчитанных значений.">
      <AnalyticsGrid />
    </DocSection>
  </DocPage>
}

