<script setup lang="ts">
import { VersionBadge } from "@mgc/ui-vue"
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VersionBadge version="2.4.1" app-name="Техобслуживание" build-date="2026-11-28T09:30:00Z" commit="a1b2c3d" />
    <VersionBadge version="2.5.0" app-name="Техобслуживание" environment="test" />
  </div>
</template>
