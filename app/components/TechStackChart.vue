<script setup lang="ts">
// Apache ECharts doughnut built from the real tech stack list in app/utils/techStack.ts.
import type { ECharts } from 'echarts/core'

const el = ref<HTMLDivElement | null>(null)

const counts = computed(() =>
  techKinds.map(({ kind, label }) => ({
    name: label,
    value: techStack.filter((tech) => tech.kind === kind).length,
  })),
)

let chart: ECharts | null = null
let observer: ResizeObserver | null = null

onMounted(async () => {
  // Load ECharts only in the browser, and only the parts this chart needs.
  const [core, charts, components, renderers] = await Promise.all([
    import('echarts/core'),
    import('echarts/charts'),
    import('echarts/components'),
    import('echarts/renderers'),
  ])
  core.use([charts.PieChart, components.TooltipComponent, components.LegendComponent, renderers.CanvasRenderer])

  if (!el.value) return
  chart = core.init(el.value)
  chart.setOption({
    color: ['#1f74b8', '#5bb1eb', '#9dd3f7', '#c9e6fb'],
    tooltip: { trigger: 'item', formatter: '{b}: {c}' },
    legend: {
      bottom: 0,
      icon: 'circle',
      textStyle: { color: '#0f2740', fontFamily: 'Figtree, sans-serif', fontSize: 14 },
    },
    series: [
      {
        name: 'Tech stack by category',
        type: 'pie',
        radius: ['46%', '70%'],
        center: ['50%', '44%'],
        itemStyle: { borderColor: '#ffffff', borderWidth: 3, borderRadius: 6 },
        label: { formatter: '{c}', color: '#0f2740', fontWeight: 700, fontSize: 16 },
        data: counts.value,
      },
    ],
  })

  observer = new ResizeObserver(() => chart?.resize())
  observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  chart?.dispose()
})
</script>

<template>
  <div>
    <div
      ref="el"
      class="h-72 w-full"
      role="img"
      :aria-label="`Doughnut chart of ${techStack.length} technologies by category`"
    />
    <!-- Text version of the chart for screen readers -->
    <ul class="sr-only">
      <li v-for="item in counts" :key="item.name">{{ item.name }}: {{ item.value }}</li>
    </ul>
  </div>
</template>