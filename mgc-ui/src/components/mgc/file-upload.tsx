import * as React from "react"
import { FileIcon, Trash2Icon, UploadIcon } from "lucide-react"
import { cn } from "cn"

import { Button, buttonVariants } from "@/components/ui/button"
import { addFiles, fileKey, formatBytes, type FileRules } from "./logic"

import { fileUpload } from "@/recipes/file-upload"
import { layout } from "@/recipes/layout"

/** Миниатюра фото. Ссылка на файл живёт, пока миниатюра на экране. */
function Thumb({ file }: { file: File }) {
  const ref = React.useRef<HTMLImageElement>(null)
  React.useEffect(() => {
    const url = URL.createObjectURL(file)
    if (ref.current) ref.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])
  return <img ref={ref} alt="" className={fileUpload.thumb} />
}

/*
 * Выбор файлов: кнопкой, перетаскиванием, камерой телефона (capture="environment"). Проверяет тип, размер, число и повторы —
 * и при перетаскивании тоже. Отправляет файлы приложение: компонент только собирает список.
 * Спецификация: docs/03-components.md → FileUpload.
 */
export function FileUpload({
  value,
  onChange,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  capture,
  label = multiple ? "Выбрать файлы" : "Выбрать файл",
  hint,
  id,
  disabled = false,
  className,
  ...aria
}: FileRules & {
  value: File[]
  onChange: (files: File[]) => void
  /** На телефоне сразу открыть камеру. */
  capture?: "environment" | "user"
  label?: string
  /** Что подходит: «Фото до 10 МБ, не больше 5». */
  hint?: string
  /** Для FieldLabel htmlFor. */
  id?: string
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}) {
  const auto = React.useId()
  const inputId = id ?? auto
  const [errors, setErrors] = React.useState<string[]>([])
  const [over, setOver] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)

  function add(list: FileList | null) {
    if (disabled || !list?.length) return
    const next = addFiles(value, [...list], { accept, multiple, maxSize, maxFiles })
    setErrors(next.errors)
    onChange(next.files)
  }

  return (
    <div data-slot="file-upload" className={cn(layout.stack, className)}>
      <div
        data-over={over || undefined}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setOver(true)
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          add(e.dataTransfer.files)
        }}
        className={cn(
          fileUpload.dropzone,
          disabled && "opacity-50"
        )}
      >
        <UploadIcon aria-hidden className="size-5 text-muted-foreground" />
        <input
          ref={input}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          capture={capture}
          disabled={disabled}
          {...aria}
          className="peer sr-only"
          onChange={(e) => {
            add(e.target.files)
            // тот же файл можно выбрать ещё раз
            e.target.value = ""
          }}
        />
        <label
          htmlFor={inputId}
          className={cn(buttonVariants({ variant: "outline" }), fileUpload.pickButton)}
        >
          {label}
        </label>
        <p className="text-xs text-muted-foreground">{hint ?? "Или перетащите сюда"}</p>
      </div>

      {errors.length > 0 && (
        <ul role="alert" className={fileUpload.errors}>
          {errors.map((e, i) => <li key={i}>{e}</li>)}
        </ul>
      )}

      {value.length > 0 && (
        <ul aria-label="Выбранные файлы" className={fileUpload.list}>
          {value.map((file, i) => (
            <li key={`${fileKey(file)}/${i}`} className="flex items-center gap-3 border-b p-2 last:border-b-0">
              {file.type.startsWith("image/") ? (
                <Thumb file={file} />
              ) : (
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"><FileIcon className="size-5" /></span>
              )}
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium" title={file.name}>{file.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{formatBytes(file.size)}</span>
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled={disabled}
                aria-label={`Убрать ${file.name}`}
                onClick={() => {
                  setErrors([])
                  onChange(value.filter((_, j) => j !== i))
                  input.current?.focus()
                }}
              >
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
