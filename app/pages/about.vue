<script setup lang="ts">
import { User, Sparkles, Target, Heart, Layers, Mail } from 'lucide-vue-next'

const route = useRoute()
const description =
  'Learn about Andrea Nicole Pizarro: her passion for building efficient, good-looking applications, her goals as a developer and her hobbies.'

// Page title
useHead({
  title: 'About',
  link: [{ rel: 'canonical', href: pageUrl(route.path) }],
})

// Page SEO information
useSeoMeta(buildSeo({ title: 'About', description, path: route.path }))
</script>

<template>
  <div>
    <PageHeader title="About me" :icon="User" intro="A little about what drives me and what I do for fun." />

    <div class="grid gap-6">
      <ContentCard title="My passion" :icon="Sparkles">
        <div class="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <ProfileAvatar size="xl" />
          <p class="text-lg text-base-content/85">{{ aboutMe.passion }}</p>
        </div>
      </ContentCard>

      <div class="grid gap-6 md:grid-cols-2">
        <ContentCard title="Goals" :icon="Target">
          <p class="text-base-content/85">{{ aboutMe.goals }}</p>
        </ContentCard>

        <ContentCard title="Hobbies" :icon="Heart">
          <p class="text-base-content/85">{{ aboutMe.hobbies }}</p>
        </ContentCard>
      </div>

      <div class="flex flex-wrap gap-3">
        <NuxtLink to="/tech-stack" class="btn btn-primary gap-2">
          <Layers :size="20" aria-hidden="true" />
          See my tech stack
        </NuxtLink>
        <NuxtLink to="/contact" class="btn btn-secondary gap-2">
          <Mail :size="20" aria-hidden="true" />
          Get in touch
        </NuxtLink>
      </div>
    </div>
  </div>
</template>