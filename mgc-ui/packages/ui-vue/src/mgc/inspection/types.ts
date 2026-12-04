/* Типы компонентов «Приёмки» — те же, что в React-ките (inspection-exchange.tsx, inspection-operations.tsx, inspection-views.tsx). */
export type MappingTarget = { id: string; label: string; required?: boolean }
export type DependencyStep = { id: string; label: string; requires?: readonly string[]; description?: string }
export type HandoffTask = { id: string; label: string; required?: boolean }
/** Во Vue ячейки — строки; свою разметку ячейки задаёт слот #cell. */
export type TreeGridRow = { id: string; label: string; cells?: readonly string[]; children?: readonly TreeGridRow[] }
