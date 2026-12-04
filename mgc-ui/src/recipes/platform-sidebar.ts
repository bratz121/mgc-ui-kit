import { parts } from "./parts"

/* Рецепт platformSidebar — общие классы React (src/components) и Vue (packages/ui-vue). */
export const platformSidebar = parts({
  moduleTile: "flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-tile-placeholder",
  countPill: "inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-medium tabular-nums",
  countPillQuiet: "text-sidebar-foreground/80 ring-1 ring-sidebar-border ring-inset",
  branchCorner: "pointer-events-none absolute top-0 left-0 h-4.5 w-3 rounded-bl-[7px] border-b border-l border-sidebar-foreground/15",
  branchLine: "pointer-events-none absolute top-4.5 bottom-0 left-0 border-l border-sidebar-foreground/15",
  avatarFallback: "bg-muted text-sm font-semibold text-foreground",
  user: "flex items-center gap-2.5 rounded-xl bg-sidebar-accent/70 p-2 ring-1 ring-sidebar-border",
})
