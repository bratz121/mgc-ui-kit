<script setup lang="ts">
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@mgc/ui-vue"

const rows = [
  { line: "Линия 1", plan: 400, fact: 420 },
  { line: "Линия 2", plan: 380, fact: 365 },
]
</script>

<template>
  <Table data-density="compact">
    <TableCaption>Выпуск за смену, шт</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Линия</TableHead>
        <TableHead class="text-right">План</TableHead>
        <TableHead class="text-right">Факт</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="r in rows" :key="r.line">
        <TableCell>{{ r.line }}</TableCell>
        <TableCell class="text-right tabular-nums">{{ r.plan }}</TableCell>
        <TableCell class="text-right tabular-nums">{{ r.fact }}</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell>Итого</TableCell>
        <TableCell class="text-right tabular-nums">780</TableCell>
        <TableCell class="text-right tabular-nums">785</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
</template>
