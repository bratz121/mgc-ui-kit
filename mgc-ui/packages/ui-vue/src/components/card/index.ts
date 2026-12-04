import { card } from "@kit/recipes/card"

import { slotComponent } from "@/lib/simple"

/* Классы — общий рецепт кита (src/recipes/card.ts), тот же, что у React. Размер: <Card data-size="sm">. */
export const Card = slotComponent("Card", "div", "card", card.root)
export const CardHeader = slotComponent("CardHeader", "div", "card-header", card.header)
export const CardTitle = slotComponent("CardTitle", "div", "card-title", card.title)
export const CardDescription = slotComponent("CardDescription", "div", "card-description", card.description)
export const CardAction = slotComponent("CardAction", "div", "card-action", card.action)
export const CardContent = slotComponent("CardContent", "div", "card-content", card.content)
export const CardFooter = slotComponent("CardFooter", "div", "card-footer", card.footer)
