<script setup lang="ts">
import { InfoIcon } from "@lucide/vue"
import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@mgc/ui-vue"
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="outline" size="icon"><InfoIcon /><span class="sr-only">Справка</span></Button>
        </TooltipTrigger>
        <TooltipContent>Короткая подсказка</TooltipContent>
      </Tooltip>
    </TooltipProvider>
    <Popover>
      <PopoverTrigger as-child><Button variant="outline">Смена 2</Button></PopoverTrigger>
      <PopoverContent aria-label="Смена 2">
        <PopoverHeader>
          <PopoverTitle>Смена 2</PopoverTitle>
          <PopoverDescription>08:00–20:00, мастер — Сидорова А. В.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
    <HoverCard>
      <HoverCardTrigger href="#overlays" class="text-sm font-medium underline underline-offset-4">ЗН-2026-00481</HoverCardTrigger>
      <HoverCardContent>
        <span class="text-sm">Течь масла, пресс П-400</span>
      </HoverCardContent>
    </HoverCard>
  </div>
</template>
