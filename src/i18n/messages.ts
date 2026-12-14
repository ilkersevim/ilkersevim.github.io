import type { Locale } from './locale'
import { buildProjects } from '../content/projectCatalog'
import type { Project } from '../content/projects'
import { buildPackages, type PackageEntry } from '../content/packages'
import { buildSkillGroups, type SkillGroup } from '../content/skills'
import { profileCopy, type ProfileCopy } from '../content/profile'
import { buildExperience, type ExperienceEntry } from '../content/experience'
import { ar } from './ui/ar'
import { de } from './ui/de'
import { en } from './ui/en'
import { es } from './ui/es'
import { fr } from './ui/fr'
import { it } from './ui/it'
import { ja } from './ui/ja'
import { tr } from './ui/tr'
import { zh } from './ui/zh'
import type { UiStrings } from './ui/types'

export type Messages = Omit<UiStrings, 'experience' | 'packages' | 'skills'> & {
  experience: UiStrings['experience'] & { entries: ExperienceEntry[] }
  packages: UiStrings['packages'] & { items: PackageEntry[] }
  skills: UiStrings['skills'] & { groups: SkillGroup[] }
  profile: ProfileCopy
  projects: Project[]
}

const ui: Record<Locale, UiStrings> = { en, tr, fr, es, de, it, ar, ja, zh }

function compose(locale: Locale): Messages {
  const strings = ui[locale]
  return {
    ...strings,
    experience: {
      ...strings.experience,
      entries: buildExperience(locale, strings.experience),
    },
    profile: profileCopy[locale],
    projects: buildProjects(locale, strings.work.links),
    packages: { ...strings.packages, items: buildPackages(locale) },
    skills: { ...strings.skills, groups: buildSkillGroups(locale) },
  }
}

export const messagesByLocale: Record<Locale, Messages> = {
  en: compose('en'),
  tr: compose('tr'),
  fr: compose('fr'),
  es: compose('es'),
  de: compose('de'),
  it: compose('it'),
  ar: compose('ar'),
  ja: compose('ja'),
  zh: compose('zh'),
}

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale]
}

export function applyDocumentMeta(locale: Locale): void {
  const messages = getMessages(locale)
  document.title = messages.meta.title

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', messages.meta.description)
  }

  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) {
    ogTitle.setAttribute('content', messages.meta.title)
  }

  const ogDescription = document.querySelector('meta[property="og:description"]')
  if (ogDescription) {
    ogDescription.setAttribute('content', messages.meta.description)
  }

  const ogLocale = document.querySelector('meta[property="og:locale"]')
  if (ogLocale) {
    ogLocale.setAttribute('content', messages.meta.ogLocale)
  }

  const twitterTitle = document.querySelector('meta[name="twitter:title"]')
  if (twitterTitle) {
    twitterTitle.setAttribute('content', messages.meta.title)
  }

  const twitterDescription = document.querySelector(
    'meta[name="twitter:description"]',
  )
  if (twitterDescription) {
    twitterDescription.setAttribute('content', messages.meta.description)
  }

  for (const selector of ['meta[property="og:image:alt"]', 'meta[name="twitter:image:alt"]']) {
    document.querySelector(selector)?.setAttribute('content', messages.meta.title)
  }

  const person = document.querySelector('script[type="application/ld+json"]')
  if (person?.textContent) {
    const data = JSON.parse(person.textContent)
    data.jobTitle = messages.profile.role
    person.textContent = JSON.stringify(data)
  }
}
