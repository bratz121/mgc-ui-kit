<template>
  <Select v-model="inner">
    <SelectTrigger aria-label="Размер"><SelectValue /></SelectTrigger>
    <SelectContent><SelectItem value="m">Средний</SelectItem><SelectItem value="l">Большой</SelectItem></SelectContent>
  </Select>
</template>
<script>
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@mgc/ui-vue2"
export default {
  components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue },
  props: ["value"],
  computed: { inner: { get() { return this.value }, set(v) { this.$emit("input", v) } } },
}
</script>
