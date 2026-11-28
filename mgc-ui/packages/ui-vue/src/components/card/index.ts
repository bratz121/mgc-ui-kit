import { slotComponent } from "@/lib/simple"

/* Классы — как у Card в React-ките (src/components/ui/card.tsx). Размер: <Card data-size="sm">. */
export const Card = slotComponent(
  "Card",
  "div",
  "card",
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground border border-border shadow-xs [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl"
)
export const CardHeader = slotComponent(
  "CardHeader",
  "div",
  "card-header",
  "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)"
)
export const CardTitle = slotComponent("CardTitle", "div", "card-title", "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm")
export const CardDescription = slotComponent("CardDescription", "div", "card-description", "text-sm text-muted-foreground")
export const CardAction = slotComponent("CardAction", "div", "card-action", "col-start-2 row-span-2 row-start-1 self-start justify-self-end")
export const CardContent = slotComponent("CardContent", "div", "card-content", "px-(--card-spacing)")
export const CardFooter = slotComponent("CardFooter", "div", "card-footer", "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)")
