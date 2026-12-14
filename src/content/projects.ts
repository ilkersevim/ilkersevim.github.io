import type { Locale } from '../i18n/locale'
import type { ProjectDetails } from './projectDetails'

export type ProjectId = 'flutter' | 'apple' | 'android' | 'react'
export type ProjectLink = { label: string; href: string }

export type Project = {
  id: ProjectId
  title: string
  summary: string
  tags: string[]
  /** Path to the showcased screen inside the live demo; may be empty. */
  demoPath: string
  image: { src: string; width: number; height: number; alt: string }
  actions: { demo: string | null; github: string }
  details: ProjectDetails
  /** Language of `details`; differs from the page locale when untranslated. */
  detailsLang: Locale
  links: ProjectLink[]
  related: ProjectLink | null
}
