// ---------------------------------------------------------------------------
// The site's profile, navigation and social links live in this file.
// Page content lives in its own file in this folder (about.ts, techStack.ts ...).
// ---------------------------------------------------------------------------
import type { Component } from 'vue'
import { House, User, Layers, Award, Mail, GitBranch, Briefcase } from 'lucide-vue-next'

export const siteProfile = {
  name: 'Andrea Nicole Pizarro',
  firstName: 'Andrea',
  initials: 'AP',
  title: 'Aspiring UI/UX Developer',
  tagline: 'Eager to Learn',
  school: 'St. Dominic College of Asia',
  // Drop your photo at public/images/profile.jpg. Initials show until then.
  photo: '/images/profile.jpg',
  email: 'andreanicole.pizarro@sdca.edu.ph',
  github: 'https://github.com/sdca-andrea-nicole-pizarro',
  linkedin: 'https://www.linkedin.com/in/andrea-nicole-pizarro-1a607a401/',
}

export type NavItem = { label: string; to: string; icon: Component }

export const siteNav: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'About', to: '/about', icon: User },
  { label: 'Tech Stack', to: '/tech-stack', icon: Layers },
  { label: 'Certificates', to: '/certificates', icon: Award },
  { label: 'Contact', to: '/contact', icon: Mail },
]

export type SocialItem = { label: string; href: string; icon: Component; external: boolean }

export const siteSocials: SocialItem[] = [
  { label: 'Email', href: `mailto:${siteProfile.email}`, icon: Mail, external: false },
  { label: 'GitHub', href: siteProfile.github, icon: GitBranch, external: true },
  { label: 'LinkedIn', href: siteProfile.linkedin, icon: Briefcase, external: true },
]