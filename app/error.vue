<script setup lang="ts">
import type { NuxtError } from '#app'
import { Compass, House, User, Mail, SearchX, TriangleAlert } from 'lucide-vue-next'

const props = defineProps<{ error: NuxtError }>()
const route = useRoute()

const is404 = computed(() => props.error?.statusCode === 404)
const title = is404.value ? 'Page not found' : 'Something went wrong'
const description = is404.value
  ? 'The page you are looking for does not exist or may have moved. Use the links to get back to Andrea Nicole Pizarro’s portfolio.'
  : 'An unexpected error occurred. Go back to the home page and try again.'

useHead({
  title,
  titleTemplate: (t) => (t ? `${t} | ${siteProfile.name}` : siteProfile.name),
})
useSeoMeta(buildSeo({ title, description, path: '/404', noindex: true }))

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="mx-auto max-w-2xl py-6 text-center sm:py-12">
      <div class="relative mx-auto mb-2 flex w-fit items-center justify-center">
        <p
          class="outline-text select-none font-display text-[7rem] font-extrabold leading-none sm:text-[10rem]"
          aria-hidden="true"
        >
          {{ is404 ? '404' : error.statusCode }}
        </p>
        <span
          class="absolute -right-4 -top-2 flex size-14 items-center justify-center rounded-full bg-primary text-primary-content sm:-right-8 sm:size-16"
        >
          <component
            :is="is404 ? Compass : TriangleAlert"
            :size="30"
            :class="is404 ? 'compass-sway' : ''"
            aria-hidden="true"
          />
        </span>
      </div>

      <h1 class="text-3xl font-bold sm:text-4xl">{{ is404 ? 'This page is lost' : title }}</h1>
      <p class="mx-auto mt-3 max-w-lg text-lg text-base-content/80">
        <template v-if="is404">
          The link may be broken or the page may have moved. Let’s get you back on track.
        </template>
        <template v-else>{{ error.message || description }}</template>
      </p>

      <p
        v-if="is404"
        class="mt-4 inline-flex max-w-full items-center gap-2 rounded-field bg-base-100 px-3 py-2 text-sm text-base-content/70"
      >
        <SearchX :size="16" class="shrink-0" aria-hidden="true" />
        <code class="break-all">{{ route.fullPath }}</code>
      </p>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" class="btn btn-primary gap-2" @click="goHome">
          <House :size="20" aria-hidden="true" />
          Back to home
        </button>
        <NuxtLink to="/about" class="btn btn-outline gap-2" @click="clearError()">
          <User :size="20" aria-hidden="true" />
          About me
        </NuxtLink>
        <NuxtLink to="/contact" class="btn btn-outline gap-2" @click="clearError()">
          <Mail :size="20" aria-hidden="true" />
          Contact me
        </NuxtLink>
      </div>
    </section>
  </NuxtLayout>
</template>