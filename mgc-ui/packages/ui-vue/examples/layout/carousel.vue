<script setup lang="ts">
import { AspectRatio, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@mgc/ui-vue"
</script>

<template>
  <div class="w-full px-12">
    <Carousel aria-label="Фото дефекта">
      <CarouselContent>
        <CarouselItem v-for="n in 5" :key="n" class="basis-full sm:basis-1/2 lg:basis-1/3">
          <AspectRatio :ratio="4 / 3" class="flex items-center justify-center overflow-hidden rounded-lg border bg-muted text-sm text-muted-foreground">
            Фото {{ n }}
          </AspectRatio>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  </div>
</template>
