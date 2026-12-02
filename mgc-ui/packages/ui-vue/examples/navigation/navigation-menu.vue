<script setup lang="ts">
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@mgc/ui-vue"

const REPORTS = [
  { title: "Выпуск", text: "План и факт по линиям" },
  { title: "Простои", text: "Причины и длительность" },
  { title: "Качество", text: "Брак по участкам" },
  { title: "OEE", text: "Загрузка оборудования" },
]
</script>

<template>
  <div class="flex min-h-56 w-full items-start">
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Отчёты</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[22rem] max-w-full gap-1 sm:grid-cols-2">
              <li v-for="r in REPORTS" :key="r.title">
                <NavigationMenuLink href="#" class="flex-col items-start gap-0.5" @click.prevent>
                  <span class="font-medium">{{ r.title }}</span>
                  <span class="text-muted-foreground">{{ r.text }}</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" @click.prevent>Справочники</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </div>
</template>
