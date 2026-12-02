/* Типы рабочих компонентов — те же, что в React-ките (workflow-controls.tsx, workflow-records.tsx). */
export type ActiveFilter = { id: string; label: string; value: string }
export type TransferOption = { id: string; label: string; description?: string; disabled?: boolean }
export type ChoiceCardOption = { id: string; label: string; description?: string; disabled?: boolean }
export type FieldChange = { id: string; label: string; before?: string | null; after?: string | null }
export type InboxNotice = { id: string; title: string; description?: string; timeLabel?: string; unread: boolean }
export type ChecklistEntry = { id: string; label: string; description?: string; disabled?: boolean }
export type AttachmentItem = { id: string; name: string; detail?: string }
