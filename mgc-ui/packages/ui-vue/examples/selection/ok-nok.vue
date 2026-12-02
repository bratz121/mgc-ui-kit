<script setup lang="ts">
import { ref } from "vue"
import { OkNok } from "@mgc/ui-vue"

type Result = "ok" | "nok" | "na" | null
const bolts = ref<Result>("ok")
const leaks = ref<Result>(null)
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3 text-sm">
    <div class="flex items-center justify-between gap-4">Затяжка болтов М12 <OkNok v-model="bolts" label="Затяжка болтов М12" /></div>
    <div class="flex items-center justify-between gap-4">Утечки масла <OkNok v-model="leaks" label="Утечки масла" allow-na /></div>
  </div>
</template>
