<script setup lang="ts">
import { Layers, ChartPie } from 'lucide-vue-next'

const route = useRoute()
const description =
  'The programming languages, frameworks, libraries and tools Andrea Nicole Pizarro uses, from C and Python to Nuxt, Tailwind CSS and Render.'

// Page title
useHead({
  title: 'Tech Stack',
  link: [{ rel: 'canonical', href: pageUrl(route.path) }],
})

// Page SEO information
useSeoMeta(buildSeo({ title: 'Tech Stack', description, path: route.path }))

// One group per category, in the order set in techKinds.
const groups = techKinds.map((group) => ({
  ...group,
  items: techStack.filter((tech) => tech.kind === group.kind),
}))
</script>

<template>
  <div>
    <PageHeader
      title="Tech stack"
      :icon="Layers"
      intro="The languages, frameworks, libraries and tools I use, from my first courses to this portfolio."
    />

    <div class="space-y-8">
      <section v-for="group in groups" :key="group.kind" :aria-labelledby="`tech-${group.kind}`">
        <h2
          :id="`tech-${group.kind}`"
          class="mb-3 font-sans text-sm font-bold uppercase tracking-wider text-base-content/60"
        >
          {{ group.label }}
        </h2>
        <ul class="flex flex-wrap gap-3">
          <li v-for="tech in group.items" :key="tech.name">
            <TechCard :tech="tech" />
          </li>
        </ul>
      </section>
    </div>

    <!-- ECharts integration -->
    <ContentCard title="Stack at a glance" :icon="ChartPie" class="mt-10">
      <p class="text-base-content/80">
        How many languages, frameworks, libraries and tools are listed above. The chart is drawn with Apache ECharts
        from the same data as the cards.
      </p>
      <TechStackChart />
    </ContentCard>
  </div>
</template>