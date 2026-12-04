export type AnnotationPoint = { x: number; y: number }
export type SceneAnnotation = AnnotationPoint & { id: string; label: string; color?: string }
export type FileTransferState = "queued" | "uploading" | "paused" | "done" | "error"
export type FileTransfer = { id: string; label: string; state: FileTransferState; progress: number; detail?: string }
export type FileTransferAction = "start" | "pause" | "resume" | "retry" | "remove"
export type DocumentSheet = { id: string; label: string }

export const percent = (n: number) => Math.max(0, Math.min(100, Number.isFinite(n) ? n : 50))
export const TRANSFER_LABEL: Record<FileTransferState, string> = {
  queued: "В очереди", uploading: "Загрузка", paused: "Пауза", done: "Готово", error: "Не загружен",
}
export const ACTION: Record<FileTransferState, { id: FileTransferAction; text: string } | null> = {
  queued: { id: "start", text: "Начать" }, uploading: { id: "pause", text: "Приостановить" },
  paused: { id: "resume", text: "Продолжить" }, error: { id: "retry", text: "Повторить" }, done: null,
}
