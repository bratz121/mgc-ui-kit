/* Типы компонентов «Лаборатории» — те же, что в React-ките (lab-fields.tsx, lab-data.tsx, lab-operations.tsx). */
export type NumericRange = { min: number | null; max: number | null }
export type KeyValueEntry = { id: string; key: string; value: string }
export type FormIssue = { fieldId: string; message: string }
export type MentionOption = { handle: string; label: string }

export type SavedView = { id: string; label: string; protected?: boolean }
export type ColumnChoice = { id: string; label: string; locked?: boolean }
export type SortCriterion = { field: string; direction: "asc" | "desc" }
export type QueryCondition = { id: string; field: string; operator: "contains" | "equals" | "not-equals"; value: string }
export type EditableColumn = { id: string; label: string; editable?: boolean }
export type EditableRow = { id: string; label: string; cells: Readonly<Record<string, string>> }
export type ComparisonRecord = { id: string; title: string; values: Readonly<Record<string, string | null | undefined>> }

export type AvailabilityState = "free" | "busy" | "closed"
export type AvailabilityColumn = { id: string; label: string }
export type AvailabilityRow = { id: string; label: string; slots: Readonly<Record<string, AvailabilityState | undefined>> }
export type AvailabilitySlot = { rowId: string; columnId: string }
export type AgendaEntry = { id: string; start: string; title: string; description?: string; state?: string }
export type AgendaDay = { id: string; label: string; events: readonly AgendaEntry[] }
export type ReviewItem = { id: string; title: string; description?: string; priority?: "normal" | "attention" }
export type QualityCheck = { id: string; label: string; detail?: string; passed: boolean }
export type ViewMode = "list" | "cards" | "agenda"
