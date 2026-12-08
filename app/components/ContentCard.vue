<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ title?: string; icon?: Component }>()
</script>

<template>
  <section class="card border border-base-300 bg-base-100/90 shadow-sm backdrop-blur-sm">
    <div class="card-body gap-3">
      <h2 v-if="title" class="card-title font-display text-xl">
        <component :is="icon" v-if="icon" :size="22" class="text-accent" aria-hidden="true" />
        {{ title }}
      </h2>
      <slot />
    </div>
  </section>
</template>