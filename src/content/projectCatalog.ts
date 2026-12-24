import type { Locale } from '../i18n/locale'
import type { UiStrings, WorkLinkKey } from '../i18n/ui/types'
import { projectCopy } from './projectCopy'
import { detailsEn, detailsTr } from './projectDetails'
import type { Project, ProjectId, ProjectLink } from './projects'

const flutter = 'https://github.com/redjadet/flutter_bloc_app'
const apple = 'https://github.com/redjadet/super_demo_ios'
const android = 'https://github.com/redjadet/super_demo_android'
const hatirla = 'https://hatirla-game.web.app/'
const web = 'https://github.com/redjadet/react-web-portfolio'
const flutterTestCommit = 'b4314263aa134b935cec9f4a1948b89af8f01f77'
const appleRun = '17d795f471aafae5010b5736d052b316cdedd02a'
const androidRun = '2d09e86001c73172a6dc4a4555197d9eaff346df'

type Reference = {
  label: WorkLinkKey | 'store'
  href: string
  hrefTr?: string
  suffix?: string
}

const catalog: Record<
  ProjectId,
  {
    tags: string[]
    image?: { src: string; width: number; height: number }
    demo: string | null
    demoLabel?: 'play'
    stores?: readonly ProjectLink[]
    github?: string
    links: Reference[]
    related?: Reference
  }
> = {
  flutter: {
    tags: [
      'Flutter',
      'Dart',
      'BLoC / Cubit',
      'Swift / Kotlin integration',
      'Unit · widget · integration tests',
    ],
    image: { src: 'projects/flutter-social-feed.webp', width: 780, height: 1688 },
    demo: 'https://redjadet.github.io/flutter_bloc_app/',
    github: flutter,
    links: [
      { label: 'review', href: `${flutter}#reviewer-path` },
      { label: 'case', href: `${flutter}/blob/main/docs/case_studies/engineering/social_feed_offline_ownership.md` },
      { label: 'delayed', href: `${flutter}/blob/${flutterTestCommit}/apps/mobile/test/features/social_feed_demo/data/offline_first_social_feed_repository_test.dart#L244` },
      { label: 'run', suffix: '2026-10-09', href: `${flutter}/actions/runs/37902949216/job/113729610021` },
      { label: 'counter', href: `${flutter}/blob/main/docs/EVIDENCE.md#1-offline-first-counter-local-persistence-and-queue-replay` },
      { label: 'chatIntegration', href: `${flutter}/blob/main/supabase/README.md#chat--hugging-face-proxy-chat-complete` },
      { label: 'store', href: 'https://play.google.com/store/apps/details?id=com.ilkersevim.blocflutter' },
    ],
    related: { label: 'comparison', href: 'https://github.com/redjadet/iOS_Android_Flutter_Comparison' },
  },
  apple: {
    tags: ['SwiftUI', 'SwiftData', 'Swift Concurrency', 'UIKit', 'macOS · watchOS · tvOS demos'],
    image: { src: 'projects/apple-feed.webp', width: 640, height: 1391 },
    demo: null,
    github: apple,
    links: [
      { label: 'review', href: `${apple}/blob/main/docs/portfolio.md#3-minute-path` },
      { label: 'case', href: `${apple}/blob/main/docs/EVIDENCE.md#lead-case-preserve-the-latest-bookmark-intent` },
      { label: 'race', href: `${apple}/blob/${appleRun}/superDemoAppTests/Features/Feed/OutboxSyncEngineTests.swift#L214-L231` },
      { label: 'run', suffix: '2026-10-08', href: `${apple}/actions/runs/37828018857/job/113485831800` },
      { label: 'mac', href: `${apple}/blob/main/docs/macos-demo.md` },
      { label: 'companions', href: `${apple}/blob/main/docs/watch-tv-demo.md` },
    ],
  },
  android: {
    tags: ['Kotlin', 'Jetpack Compose', 'Coroutines / Flow', 'Room', 'Hilt', 'Retrofit'],
    image: { src: 'projects/android-feed.webp', width: 640, height: 1422 },
    demo: null,
    github: android,
    links: [
      { label: 'review', href: `${android}/blob/main/docs/portfolio.md#3-minute-path` },
      { label: 'case', href: `${android}/blob/main/docs/EVIDENCE.md#lead-case-preserve-bookmark-toggles-during-refresh` },
      { label: 'race', href: `${android}/blob/${androidRun}/app/src/test/java/com/redjadet/superdemo/features/feed/CachingFeedRepositoryTest.kt` },
      { label: 'offline', href: `${android}/blob/${androidRun}/app/src/androidTest/java/com/redjadet/superdemo/OfflineFeedInstrumentationTest.kt` },
      { label: 'crud', href: `${android}/blob/${androidRun}/app/src/test/java/com/redjadet/superdemo/features/items/RoomItemRepositoryTest.kt` },
      { label: 'deepLink', href: `${android}/blob/${androidRun}/app/src/androidTest/java/com/redjadet/superdemo/FeedDeepLinkInstrumentationTest.kt` },
      { label: 'unitRun', suffix: '2026-10-20', href: `${android}/actions/runs/39417272605` },
      { label: 'emulatorRun', suffix: '2026-10-20', href: `${android}/actions/runs/39417272616` },
    ],
  },
  hatirla: {
    tags: ['Flutter Web', 'Dart', 'BLoC / Cubit', 'Firebase Hosting'],
    image: { src: 'projects/hatirla-cover.webp', width: 640, height: 1058 },
    demo: hatirla,
    demoLabel: 'play',
    stores: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.ilkersevim.hatirla' },
      { label: 'Uptodown', href: 'https://hatirla-ka-ttan-hayatlar.en.uptodown.com/android' },
    ],
    links: [
      { label: 'gameAbout', href: `${hatirla}about.html`, hrefTr: `${hatirla}oyun-hakkinda.html` },
      { label: 'liveVersion', href: `${hatirla}version.json`, suffix: '0.1.24+25' },
    ],
  },
  react: {
    tags: ['React', 'TypeScript', 'Vite', 'CSS Modules'],
    image: { src: 'projects/react-site.webp', width: 640, height: 1385 },
    demo: null,
    github: web,
    links: [
      { label: 'navigation', href: `${web}/blob/main/src/hooks/useActiveSection.test.tsx` },
      { label: 'qa', href: `${web}/blob/main/docs/validation/2026-10-20-browser-zoom.md` },
    ],
  },
}

const order: ProjectId[] = ['flutter', 'apple', 'android', 'hatirla', 'react']

export function buildProjects(
  locale: Locale,
  work: UiStrings['work'],
): Project[] {
  const detailsLang = locale === 'tr' ? 'tr' : 'en'
  const details = detailsLang === 'tr' ? detailsTr : detailsEn
  const localize = (reference: Reference): ProjectLink => ({
    href: locale === 'tr' ? reference.hrefTr ?? reference.href : reference.href,
    label:
      (reference.label === 'store' ? 'Google Play' : work.links[reference.label]) +
      (reference.suffix ? ` · ${reference.suffix}` : ''),
  })

  return order.map((id) => {
    const entry = catalog[id]
    const copy = projectCopy[locale][id]
    return {
      id,
      title: copy.title,
      summary: copy.summary,
      tags: entry.tags,
      demoPath: copy.demoPath,
      image: entry.image ? { ...entry.image, alt: copy.imageAlt } : null,
      actions: {
        demo: entry.demo ? { href: entry.demo, label: work[entry.demoLabel ?? 'liveDemo'] } : null,
        stores: entry.stores ?? [],
        github: entry.github ?? null,
      },
      details: details[id] ?? null,
      detailsLang,
      links: entry.links.map(localize),
      related: entry.related ? localize(entry.related) : null,
    }
  })
}
