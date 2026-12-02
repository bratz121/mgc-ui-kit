<script setup lang="ts">
import { onBeforeUnmount } from "vue"

/* Миниатюра фото. Ссылка на файл живёт, пока миниатюра на экране. Для другого файла нужен другой key. */
const props = defineProps<{ file: File }>()
const url = URL.createObjectURL(props.file)
onBeforeUnmount(() => URL.revokeObjectURL(url))
</script>

<template>
  <img :src="url" alt="" class="size-10 shrink-0 rounded-md border object-cover" />
</template>
