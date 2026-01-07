// Shared TypeScript types and interfaces
import type { ReactNode } from 'react'

export interface Service {
  title: string
  image: string
}

export interface Statistic {
  title: string
  value: string
  description: string
}

export interface FAQ {
  id: number
  category: string
  title: string
  description: string
  stat: {
    label: string
    value: string
  }
  image: string
}

export interface BlogPost {
  category: string
  title: string
  date: string
  image: string
}

export interface Testimonial {
  name: string
  role: string
  quote?: string
  description?: string
  stats?: {
    revenue?: string
    efficiency?: string
  }
  image?: string
  dark?: boolean
}

export interface Step {
  title: string
  description: string
}

export interface NavigationLink {
  label: string
  href: string
}

export interface SocialLink {
  name: string
  href: string
  icon: ReactNode
}

