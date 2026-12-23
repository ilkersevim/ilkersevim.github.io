export type WorkLinkKey =
  | 'review'
  | 'mac'
  | 'companions'
  | 'case'
  | 'race'
  | 'delayed'
  | 'offline'
  | 'crud'
  | 'deepLink'
  | 'run'
  | 'unitRun'
  | 'emulatorRun'
  | 'navigation'
  | 'qa'
  | 'comparison'
  | 'counter'
  | 'chatIntegration'
  | 'gameAbout'
  | 'liveVersion'

/** Interface strings shared by every locale; long-form content lives in `src/content`. */
export type UiStrings = {
  meta: { title: string; description: string; ogLocale: string }
  a11y: {
    skipToContent: string
    primaryNav: string
    brandTop: string
    language: string
    opensInNewTab: string
    projectLink: (project: string, label: string) => string
    packageLink: (pkg: string, label: string) => string
    openMenu: string
    closeMenu: string
    menu: string
    languageMenu: (current: string) => string
    enlargeImage: (alt: string) => string
    closeImage: string
  }
  theme: {
    switchToLight: string
    switchToDark: string
    darkOn: string
    lightOn: string
  }
  nav: {
    experience: string
    work: string
    packages: string
    skills: string
    about: string
    contact: string
  }
  hero: {
    downloadFlutterCv: string
    downloadIosCv: string
    cvMeta: string
    contactMe: string
    viewProjects: string
    profiles: string
    portraitAlt: string
  }
  experience: {
    title: string
    lead: string
    tech: string
    showDetails: string
    products: string
    remote: string
    istanbul: string
  }
  work: {
    title: string
    lead: string
    liveDemo: string
    play: string
    github: string
    technicalDetails: string
    problem: string
    decision: string
    implementation: string
    regression: string
    verification: string
    related: string
    /** Shown when technical write-ups are not translated; empty otherwise. */
    detailsNote: string
    links: Record<WorkLinkKey, string>
  }
  packages: {
    title: string
    lead: string
    github: string
    pubDev: string
    showMore: string
    showLess: string
  }
  skills: { title: string; lead: string }
  about: {
    title: string
    paragraphs: [string, string, string]
    location: string
    arrangements: string
    education: string
    educationValue: string
  }
  contact: {
    emailMe: string
    copyEmail: string
    copied: string
    cvHeading: string
    invitation: string
  }
  footer: { websiteSource: string }
}
