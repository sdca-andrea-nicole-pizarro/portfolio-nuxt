<script setup lang="ts">
import { Mail, ExternalLink } from 'lucide-vue-next'

const route = useRoute()
const description =
  'Get in touch with Andrea Nicole Pizarro by email, GitHub or LinkedIn for inquiries, collaboration or feedback.'

// Page title
useHead({
  title: 'Contact',
  link: [{ rel: 'canonical', href: pageUrl(route.path) }],
})

// Page SEO information
useSeoMeta(buildSeo({ title: 'Contact', description, path: route.path }))

// Shows the address without "mailto:" or "https://".
const display = (href: string) =>
  href
    .replace(/^mailto:/, '')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '')
</script>

<template>
  <div>
    <PageHeader title="Contact me" :icon="Mail" intro="Hi there! For inquiries, contact me on the links below." />

    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="item in siteSocials" :key="item.label">
        <a
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          class="card h-full border border-base-300 bg-base-100/90 shadow-sm backdrop-blur-sm transition hover:border-accent hover:shadow-md"
        >
          <div class="card-body flex-row items-center gap-4">
            <span class="flex size-12 shrink-0 items-center justify-center rounded-box bg-primary text-primary-content">
              <component :is="item.icon" :size="26" aria-hidden="true" />
            </span>
            <span class="min-w-0">
              <span class="block font-display text-lg font-bold">{{ item.label }}</span>
              <span class="block break-all text-sm text-base-content/70">{{ display(item.href) }}</span>
            </span>
            <ExternalLink v-if="item.external" :size="16" class="ml-auto shrink-0 opacity-60" aria-hidden="true" />
          </div>
        </a>
      </li>
    </ul>
  </div>
</template>