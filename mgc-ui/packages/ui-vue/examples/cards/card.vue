<script setup lang="ts">
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  StatusBadge,
} from "@mgc/ui-vue"
</script>

<template>
  <Card class="w-full max-w-md">
    <CardHeader>
      <CardTitle>Пресс П-400</CardTitle>
      <CardDescription>Прессовый цех · инв. ПР-0042</CardDescription>
      <CardAction><StatusBadge status="in_progress" /></CardAction>
    </CardHeader>
    <CardContent class="flex flex-col gap-4">
      <Progress :value="64" label="Выполнение ППР" show-value />
      <div class="flex items-center justify-between gap-2">
        <span class="text-sm text-muted-foreground">Исполнители</span>
        <AvatarGroup>
          <Avatar><AvatarFallback>ИИ</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>ПП</AvatarFallback></Avatar>
          <AvatarGroupCount>+2</AvatarGroupCount>
        </AvatarGroup>
      </div>
    </CardContent>
    <CardFooter class="justify-end"><Button variant="outline">Открыть карточку</Button></CardFooter>
  </Card>
</template>
