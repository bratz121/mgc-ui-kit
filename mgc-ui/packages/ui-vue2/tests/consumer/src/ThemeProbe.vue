<template><button id="theme" type="button" @click="setTheme(theme === 'dark' ? 'light' : 'dark')">тема: {{ theme }}</button></template>
<script setup>
import { useTheme } from "@mgc/ui-vue2"
const { theme, setTheme } = useTheme()
</script>
