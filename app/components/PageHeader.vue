<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ title: string; intro?: string; icon: Component }>()
</script>

<template>
  <header class="mb-8">
    <div class="flex items-center gap-3">
      <span class="flex size-11 items-center justify-center rounded-box bg-primary text-primary-content">
        <component :is="icon" :size="24" aria-hidden="true" />
      </span>
      <h1 class="text-3xl font-bold sm:text-4xl">{{ title }}</h1>
    </div>
    <p v-if="intro" class="mt-3 max-w-2xl text-lg text-base-content/75">{{ intro }}</p>
  </header>
</template>