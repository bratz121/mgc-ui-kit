<script setup lang="ts">
import { ImageGallery, type GalleryImage } from "@mgc/ui-vue"

// рисунки вместо фото: примеру не нужны файлы
const picture = (text: string, fill: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${fill}"/><text x="400" y="320" font-size="56" font-family="sans-serif" fill="white" text-anchor="middle">${text}</text></svg>`)}`
const images: GalleryImage[] = [
  { src: picture("Течь", "#46586f"), alt: "Течь гидроцилиндра", caption: "Иванов И. И., 30.11.2026, 14:21" },
  { src: picture("Уплотнение", "#5f5a4c"), alt: "Изношенное уплотнение", caption: "Иванов И. И., 30.11.2026, 14:40" },
  { src: "data:image/png;base64,00", alt: "Повреждённый файл" },
]
</script>

<template>
  <ImageGallery :images="images" label="Фото заявки" class="max-w-md" />
</template>
