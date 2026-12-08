<script setup lang="ts">
import type { TechItem } from '~/utils/techStack'

defineProps<{ tech: TechItem }>()
</script>

<template>
  <div
    class="inline-flex items-center gap-3 rounded-box border border-base-300 bg-base-100/90 px-4 py-3 shadow-sm backdrop-blur-sm"
  >
    <!-- The name sits right next to the logo, so the image is decorative. -->
    <img :src="tech.logo" alt="" width="28" height="28" class="size-7 object-contain" loading="lazy" />
    <span class="font-medium">{{ tech.name }}</span>
  </div>
</template>