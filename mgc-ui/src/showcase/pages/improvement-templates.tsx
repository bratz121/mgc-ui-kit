import { cn } from "cn"

import { DocPage, DocSection, Example, Rules } from "@/showcase/doc"

/*
 * Шаблоны, не компоненты кита: матрица приоритизации 2×2 и компактная Исикава.
 * Достаточно правил окраски, чтобы модули не раскрашивали их каждый по-своему:
 * подложки нейтральные, акцент модуля — только у «Внедрить» и у наиболее вероятной причины. Янтарный (warning) не используется.
 */

type Quadrant = { id: string; title: string; hint: string; accent?: boolean; ideas: string[] }

/* Порядок — как на сетке: сверху высокий эффект, слева легко сделать. */
const QUADRANTS: Quadrant[] = [
  { id: "do", title: "Внедрить", hint: "высокий эффект, легко", accent: true, ideas: ["Отметить точку передачи комплекта", "Карточка комплекта на тележке"] },
  { id: "challenge", title: "Вызов", hint: "высокий эффект, сложно", ideas: ["Супермаркет у линии"] },
  { id: "maybe", title: "Возможно", hint: "низкий эффект, легко", ideas: ["Сигнал мастеру по кнопке"] },
  { id: "later", title: "Отложить", hint: "низкий эффект, сложно", ideas: ["Новая система учёта склада"] },
]

function PriorityMatrix() {
  return (
    <figure className="flex w-full max-w-2xl flex-col gap-2">
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <span className="self-center text-xs text-muted-foreground [writing-mode:vertical-rl] rotate-180">эффект →</span>
        <ul aria-label="Матрица приоритизации: эффект и сложность" className="grid grid-cols-2 gap-2">
          {QUADRANTS.map((q) => (
            <li
              key={q.id}
              className={cn(
                "flex min-h-32 flex-col gap-2 rounded-lg border p-3",
                q.accent ? "border-transparent bg-module-soft text-module-strong" : "bg-muted/60"
              )}
            >
              <span className="text-sm font-semibold">
                {q.title} <span className={cn("font-normal", q.accent ? "text-module-strong" : "text-muted-foreground")}>· {q.hint}</span>
              </span>
              <ul className="flex flex-wrap gap-1.5">
                {q.ideas.map((idea) => (
                  <li key={idea} className="rounded-md border bg-card px-2 py-1 text-[13px] text-card-foreground">{idea}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="flex justify-between pl-7 text-xs text-muted-foreground">
        <span>← легко сделать</span>
        <span>сложно сделать →</span>
      </figcaption>
    </figure>
  )
}

/* 6M в фиксированном порядке; пустая ветвь — «—». likely — наиболее вероятные причины, буквами A, B… */
const BRANCHES: { name: string; causes: { text: string; likely?: string }[] }[] = [
  { name: "Человек", causes: [{ text: "Новый комплектовщик" }, { text: "Нет обучения по спецификации" }] },
  { name: "Машина", causes: [{ text: "Тележка без ячеек" }] },
  { name: "Метод", causes: [{ text: "Комплект по старой спецификации", likely: "A" }, { text: "Нет точки передачи" }] },
  { name: "Материал", causes: [{ text: "Корпуса приходят партиями", likely: "B" }] },
  { name: "Измерение", causes: [] },
  { name: "Среда", causes: [{ text: "Проход занят тарой" }] },
]

function CompactIshikawa({ problem }: { problem: string }) {
  return (
    <figure className="flex w-full min-w-0 flex-col gap-3 @container">
      <div className="grid grid-cols-1 gap-2 @md:grid-cols-2 @3xl:grid-cols-3">
        {BRANCHES.map((b) => (
          <section key={b.name} aria-label={`Ветвь «${b.name}»`} className="flex flex-col gap-2 rounded-lg border bg-card p-3">
            <h4 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{b.name}</h4>
            {b.causes.length === 0 ? (
              <span className="text-sm text-muted-foreground">—</span>
            ) : (
              <ul className="flex flex-wrap gap-1.5">
                {b.causes.map((c) => (
                  <li
                    key={c.text}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px]",
                      c.likely ? "bg-module-accent font-medium text-background" : "bg-muted text-foreground"
                    )}
                  >
                    {c.likely && (
                      <span className="inline-flex size-4 items-center justify-center rounded-sm bg-background font-mono text-[11px] font-semibold text-foreground">
                        {c.likely}
                        <span className="sr-only"> — наиболее вероятная причина</span>
                      </span>
                    )}
                    {c.text}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <figcaption className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-sm">
        <span className="text-muted-foreground">Проблема</span>
        <span className="font-medium">{problem}</span>
      </figcaption>
    </figure>
  )
}

export function ImprovementTemplatesPage() {
  return (
    <DocPage
      title="Матрица и Исикава"
      lead="Два шаблона для улучшений — это не компоненты кита, а правила окраски: нейтральные подложки, акцент модуля только там, где решение. Янтарный (warning) здесь не используется — он означает отклонение."
    >
      <DocSection title="Матрица приоритизации 2×2" description="Эффект × сложность: «Внедрить», «Вызов», «Возможно», «Отложить». Акцент модуля — только у «Внедрить», остальные — нейтральные подложки.">
        <Example
          className="block"
          code={`// Шаблон: подложки — bg-muted/60, у «Внедрить» — bg-module-soft text-module-strong.
// warning (янтарный) не используйте: «Отложить» — не отклонение.
<ul className="grid grid-cols-2 gap-2">
  <li className="rounded-lg bg-module-soft p-3 text-module-strong">Внедрить · высокий эффект, легко</li>
  <li className="rounded-lg border bg-muted/60 p-3">Вызов · высокий эффект, сложно</li>
  <li className="rounded-lg border bg-muted/60 p-3">Возможно · низкий эффект, легко</li>
  <li className="rounded-lg border bg-muted/60 p-3">Отложить · низкий эффект, сложно</li>
</ul>`}
        >
          <PriorityMatrix />
        </Example>
      </DocSection>

      <DocSection title="Компактная Исикава" description="Для свёрнутой сводки и телефона: сетка ветвей 6M с причинами-чипами. Наиболее вероятная причина залита акцентом модуля и помечена буквой; полная диаграмма остаётся в записи.">
        <Example
          className="block"
          code={`// Ветви 6M в фиксированном порядке; пустая ветвь — «—».
<li className="rounded-md bg-module-accent px-2 py-1 text-background">
  <span className="rounded-sm bg-background font-mono text-foreground">A</span> Комплект по старой спецификации
</li>
<li className="rounded-md bg-muted px-2 py-1">Нет точки передачи</li>`}
        >
          <CompactIshikawa problem="Ожидание комплекта на линии сборки" />
        </Example>
      </DocSection>

      <Rules
        do={[
          "Подложки квадрантов и ветвей — нейтральные (muted), акцент модуля — одно место: «Внедрить» или вероятная причина.",
          "Вероятные причины помечайте буквами A, B… — на них ссылаются в плане действий.",
        ]}
        dont={[
          "Не раскрашивайте квадранты четырьмя цветами и не ставьте янтарный на «Отложить».",
          "Не меняйте порядок ветвей 6M от записи к записи.",
        ]}
      />
    </DocPage>
  )
}
