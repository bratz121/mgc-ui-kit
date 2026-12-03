import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, ImageOffIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { ZOOM, zoomTo, type GalleryImage } from "./logic"

export type { GalleryImage } from "./logic"

function Broken({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground", className)}>
      <ImageOffIcon aria-hidden className="size-5" />
      Не загрузилось
    </span>
  )
}

function ViewerBody({ images, index, onIndexChange }: { images: GalleryImage[]; index: number; onIndexChange: (i: number) => void }) {
  const [zoom, setZoom] = React.useState(1)
  const [failed, setFailed] = React.useState<string | null>(null)
  const image = images[index]
  const go = (delta: number) => {
    if (!images[index + delta]) return
    setZoom(1)
    onIndexChange(index + delta)
  }
  return (
    <div
      className="flex min-h-0 flex-1 flex-col"
      onKeyDown={(e) => {
        // при увеличении стрелки прокручивают фото
        if (e.key === "ArrowLeft" && zoom === 1) go(-1)
        else if (e.key === "ArrowRight" && zoom === 1) go(1)
        else if (e.key === "+" || e.key === "=") setZoom((z) => zoomTo(z, ZOOM.step))
        else if (e.key === "-") setZoom((z) => zoomTo(z, -ZOOM.step))
        else if (e.key === "0") setZoom(1)
        else return
        e.preventDefault()
      }}
    >
      <div className="flex flex-col gap-0.5 border-b border-sidebar-border px-4 py-3 pr-12">
        <DialogTitle className="leading-5 break-words">{image.alt}</DialogTitle>
        <DialogDescription>{image.caption ?? `Фото ${index + 1} из ${images.length}`}</DialogDescription>
      </div>
      <div tabIndex={0} role="group" aria-label="Фото" className="min-h-0 flex-1 overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset">
        {failed === image.src ? (
          <Broken className="h-full" />
        ) : (
          <div style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
            <img
              src={image.src}
              alt={image.alt}
              className="size-full object-contain"
              onDoubleClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
              onError={() => setFailed(image.src)}
            />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1 border-t border-sidebar-border p-2">
        {images.length > 1 && (
          <>
            <Button variant="ghost" size="icon-lg" aria-label="Предыдущее фото" disabled={index === 0} onClick={() => go(-1)}><ChevronLeftIcon /></Button>
            <span aria-live="polite" className="min-w-14 text-center text-sm tabular-nums">{index + 1} из {images.length}</span>
            <Button variant="ghost" size="icon-lg" aria-label="Следующее фото" disabled={index === images.length - 1} onClick={() => go(1)}><ChevronRightIcon /></Button>
            <span aria-hidden className="mx-1 h-5 w-px bg-sidebar-border" />
          </>
        )}
        <Button variant="ghost" size="icon-lg" aria-label="Уменьшить" disabled={zoom <= ZOOM.min} onClick={() => setZoom(zoomTo(zoom, -ZOOM.step))}><ZoomOutIcon /></Button>
        <span className="min-w-12 text-center text-sm tabular-nums">{Math.round(zoom * 100)}%</span>
        <Button variant="ghost" size="icon-lg" aria-label="Увеличить" disabled={zoom >= ZOOM.max} onClick={() => setZoom(zoomTo(zoom, ZOOM.step))}><ZoomInIcon /></Button>
      </div>
    </div>
  )
}

/*
 * Просмотр фото на весь экран: листание, масштаб 100–400%, двойной клик, клавиши ← → + − 0.
 * Увеличенное фото двигают прокруткой или пальцем. Окно тёмное в обеих темах: так лучше видно дефекты.
 * Спецификация: docs/03-components.md → ImageGallery / ImageViewer.
 */
export function ImageViewer({
  images,
  open,
  onOpenChange,
  index,
  onIndexChange,
}: {
  images: GalleryImage[]
  open: boolean
  onOpenChange: (open: boolean) => void
  index: number
  onIndexChange: (index: number) => void
}) {
  // список мог сократиться, пока окно открыто
  const safe = Math.min(Math.max(0, index), images.length - 1)
  return (
    <Dialog open={open && images.length > 0} onOpenChange={onOpenChange}>
      <DialogContent className="dark flex h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden bg-sidebar p-0 text-sidebar-foreground sm:max-w-5xl">
        {images.length > 0 && <ViewerBody images={images} index={safe} onIndexChange={onIndexChange} />}
      </DialogContent>
    </Dialog>
  )
}

/** Миниатюры фото; нажатие открывает просмотр. */
export function ImageGallery({ images, emptyText = "Фото нет", label = "Фото", className }: { images: GalleryImage[]; emptyText?: string; label?: string; className?: string }) {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const [failed, setFailed] = React.useState<Record<string, boolean>>({})
  if (!images.length) return <p data-slot="image-gallery" className={cn("text-sm text-muted-foreground", className)}>{emptyText}</p>
  return (
    <div data-slot="image-gallery" className={cn("w-full min-w-0", className)}>
      <ul aria-label={label} className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2">
        {images.map((image, i) => {
          const src = image.thumb ?? image.src
          return (
            <li key={`${image.src}/${i}`}>
              <button
                type="button"
                aria-label={`${failed[src] ? "Не загрузилось. " : ""}Открыть фото ${i + 1}: ${image.alt}`}
                onClick={() => {
                  setIndex(i)
                  setOpen(true)
                }}
                className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg border bg-muted outline-none hover:border-foreground/40 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {failed[src] ? (
                  <Broken />
                ) : (
                  <img src={src} alt="" loading="lazy" className="size-full object-cover" onError={() => setFailed((f) => ({ ...f, [src]: true }))} />
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <ImageViewer images={images} open={open} onOpenChange={setOpen} index={index} onIndexChange={setIndex} />
    </div>
  )
}
