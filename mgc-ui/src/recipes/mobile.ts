import { parts } from "./parts"

/* Рецепт mobile — общие классы React (src/components) и Vue (packages/ui-vue). */
export const mobile = parts({
  header: "sticky top-0 z-10 flex min-h-14 shrink-0 items-center gap-1 border-b bg-background/95 px-1 pt-[env(safe-area-inset-top)] backdrop-blur",
  headerText: "flex min-w-0 flex-1 flex-col py-2",
  headerTitle: "truncate text-base leading-tight font-semibold",
  bottomNav: "sticky bottom-0 z-10 grid shrink-0 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur",
})

/* KpiHero — главный показатель экрана на графитовой карточке (в обеих темах). */
export const kpiHero = parts({
  root: "flex flex-col gap-4 rounded-2xl bg-sidebar p-4 text-sidebar-foreground shadow-lg",
  top: "flex items-start justify-between gap-4",
  label: "text-xs font-semibold tracking-[0.06em] text-sidebar-foreground/70 uppercase",
  valueRow: "mt-1.5 flex items-baseline gap-1.5",
  value: "text-5xl leading-none font-semibold tracking-[-0.03em] tabular-nums",
  unit: "text-xl text-sidebar-foreground/70",
  note: "mt-2 text-sm text-sidebar-foreground/80",
  aside: "shrink-0 text-right",
  asideLabel: "text-xs text-sidebar-foreground/70",
  asideValue: "mt-0.5 font-mono text-lg font-medium tabular-nums",
  bars: "flex h-11 items-end gap-1",
  bar: "min-h-1.5 flex-1 rounded-[3px] bg-sidebar-foreground/55",
  barCurrent: "bg-sidebar-foreground",
  barLow: "bg-warning-soft",
  barEmpty: "bg-sidebar-foreground/12",
  metrics: "grid gap-3 border-t border-sidebar-border pt-3.5",
  metricLabel: "text-[11px] text-sidebar-foreground/70",
  metricValue: "mt-0.5 mb-1.5 text-base font-semibold tabular-nums",
  track: "h-[3px] overflow-hidden rounded-full bg-sidebar-foreground/12",
  fill: "h-full rounded-full bg-sidebar-foreground",
})

/* Тон плитки и метки в мобильных строках: цвет + подложка из семантических токенов. */
export const mobileTone = parts({
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  info: "bg-info-soft text-info",
  critical: "bg-destructive text-destructive-foreground",
  neutral: "bg-muted text-muted-foreground",
})

/* MobileListItem — строка списка: плитка с кодом, название, пояснение, метка и значение справа. */
export const mobileListItem = parts({
  root: "flex min-h-16 w-full items-center gap-3 border-b border-border bg-card px-3.5 py-3 text-left outline-none transition-colors last:border-b-0",
  interactive: "focus-visible:bg-muted active:bg-muted",
  tile: "flex size-10 shrink-0 items-center justify-center rounded-[10px] font-mono text-xs font-medium",
  tileCritical: "bg-destructive-soft text-destructive",
  body: "flex min-w-0 flex-1 flex-col",
  title: "truncate text-[15px] font-medium",
  description: "truncate text-[13px] text-muted-foreground",
  end: "flex shrink-0 flex-col items-end gap-1",
  label: "rounded-md px-2 py-0.5 text-xs font-semibold",
  value: "text-xs text-muted-foreground tabular-nums",
})

/* SwipeRow — строка, которую сдвигают влево, чтобы открыть действия. */
export const swipeRow = parts({
  root: "relative overflow-hidden bg-primary",
  actions: "absolute inset-y-0 right-0 flex",
  action: "flex w-[76px] flex-col items-center justify-center gap-1 text-xs font-medium text-primary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset [&_svg]:size-5",
  actionDefault: "bg-primary",
  actionSecondary: "bg-primary/80",
  actionDestructive: "bg-destructive text-destructive-foreground",
  content: "relative touch-pan-y bg-card select-none",
  settle: "transition-transform duration-200 ease-out",
})

/* ChoiceTiles — крупные плитки выбора одного варианта (причина, тип). */
export const choiceTiles = parts({
  root: "grid gap-2",
  tile: "flex min-h-15 flex-col items-center justify-center gap-1 rounded-[14px] border-[1.5px] bg-card px-1.5 py-2 text-center text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-5",
  on: "border-primary bg-primary text-primary-foreground",
  off: "border-input hover:bg-muted",
})

/* QuantityPad — табло количества и клавиатура с «00» и стиранием. */
export const quantityPad = parts({
  root: "flex flex-col gap-3",
  display: "flex items-center justify-between gap-3 rounded-2xl bg-muted py-2.5 pr-3 pl-4",
  label: "text-xs text-muted-foreground",
  value: "mt-0.5 font-mono text-[32px] leading-tight font-medium tracking-[-0.02em] tabular-nums",
  valueWarning: "text-warning",
  hint: "text-right text-xs leading-normal text-muted-foreground",
  hintWarning: "text-warning",
  plan: "font-semibold text-foreground tabular-nums",
  keys: "grid grid-cols-3 gap-2",
  key: "flex h-[52px] items-center justify-center rounded-[14px] bg-muted text-[22px] font-medium tabular-nums outline-none transition-colors active:bg-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-6",
  keyAlt: "bg-secondary",
})

/* ElapsedTimer — сколько идёт событие (простой, авария), ЧЧ:ММ:СС. */
export const elapsedTimer = parts({
  root: "flex flex-col items-center gap-1 rounded-2xl py-5",
  critical: "bg-destructive-soft text-destructive",
  neutral: "bg-muted text-foreground",
  label: "text-xs font-medium tracking-[0.06em] uppercase",
  time: "font-mono text-5xl font-medium tabular-nums",
  caption: "text-xs",
})
