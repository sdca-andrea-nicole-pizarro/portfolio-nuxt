export type TechKind = 'Language' | 'Framework' | 'Library' | 'Tool'

export type TechItem = { name: string; kind: TechKind; logo: string }

// The order and the heading shown above each group on the Tech Stack page.
export const techKinds: { kind: TechKind; label: string }[] = [
  { kind: 'Language', label: 'Languages' },
  { kind: 'Framework', label: 'Frameworks' },
  { kind: 'Library', label: 'Libraries' },
  { kind: 'Tool', label: 'Tools' },
]

export const techStack: TechItem[] = [
  // Languages
  { name: 'C', kind: 'Language', logo: '/images/tech-stack/c-logo.png' },
  { name: 'Python', kind: 'Language', logo: '/images/tech-stack/python-logo.png' },
  { name: 'HTML', kind: 'Language', logo: '/images/tech-stack/html-logo.png' },
  { name: 'CSS', kind: 'Language', logo: '/images/tech-stack/css-logo.png' },
  { name: 'JavaScript', kind: 'Language', logo: '/images/tech-stack/javascript-logo.png' },
  { name: 'TypeScript', kind: 'Language', logo: '/images/tech-stack/typescript.svg' },

  // Frameworks
  { name: 'Vue', kind: 'Framework', logo: '/images/tech-stack/vue.svg' },
  { name: 'Nuxt', kind: 'Framework', logo: '/images/tech-stack/nuxt.svg' },
  { name: 'Tailwind CSS', kind: 'Framework', logo: '/images/tech-stack/tailwindcss.svg' },
  { name: 'DaisyUI', kind: 'Framework', logo: '/images/tech-stack/daisyui.svg' },

  // Libraries
  { name: 'Lucide', kind: 'Library', logo: '/images/tech-stack/lucide.svg' },
  { name: 'Apache ECharts', kind: 'Library', logo: '/images/tech-stack/echarts.svg' },

  // Tools
  { name: 'Android Studio', kind: 'Tool', logo: '/images/tech-stack/androidstudio-logo.png' },
  { name: 'VS Code', kind: 'Tool', logo: '/images/tech-stack/vs-code-logo.png' },
  { name: 'Git', kind: 'Tool', logo: '/images/tech-stack/git.svg' },
  { name: 'GitHub', kind: 'Tool', logo: '/images/tech-stack/github-logo.png' },
  { name: 'Node.js', kind: 'Tool', logo: '/images/tech-stack/nodejs.svg' },
  { name: 'npm', kind: 'Tool', logo: '/images/tech-stack/npm.svg' },
  { name: 'Render', kind: 'Tool', logo: '/images/tech-stack/render.svg' },
]