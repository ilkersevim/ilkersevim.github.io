import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'
import { applyDocumentMeta, getMessages } from './messages'
import { LOCALES } from './locale'

afterEach(() => { document.head.innerHTML = '' })

describe('localized identity metadata', () => {
  it.each(LOCALES)('updates title, sharing metadata and Person.jobTitle for %s', (locale) => {
    document.head.innerHTML = `
      <meta name="description"><meta property="og:title"><meta property="og:description">
      <meta property="og:locale"><meta property="og:image:alt"><meta name="twitter:title">
      <meta name="twitter:description"><meta name="twitter:image:alt">
      <script type="application/ld+json">{"@type":"Person","name":"İlker Sevim","jobTitle":"old"}</script>`
    applyDocumentMeta(locale)
    const { meta, profile } = getMessages(locale)
    expect(document.title).toBe(meta.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(meta.description)
    for (const selector of ['meta[property="og:title"]', 'meta[property="og:image:alt"]', 'meta[name="twitter:title"]', 'meta[name="twitter:image:alt"]']) {
      expect(document.querySelector(selector)?.getAttribute('content')).toBe(meta.title)
    }
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(meta.ogLocale)
    expect(JSON.parse(document.querySelector('script')!.textContent!)).toMatchObject({ name: 'İlker Sevim', jobTitle: profile.role })
  })
})

describe('static index.html metadata', () => {
  const html = readFileSync('index.html', 'utf8')
  const { meta, profile } = getMessages('en')
  const decode = (value: string) => value.replace(/&amp;/g, '&')

  it('matches the English title and description', () => {
    expect(meta.title).toBe('İlker Sevim | Senior Mobile Engineer – Flutter, iOS & Qt')
    expect(meta.description).toBe('Senior Mobile Engineer with 10+ years in mobile development. Flutter, native iOS, Qt/QML and scalable app architecture. Based in Istanbul, open to remote roles.')
    expect(decode(/<title>(.*?)<\/title>/.exec(html)![1])).toBe(meta.title)
    for (const attr of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
      const tag = new RegExp(`<meta\\s+${attr}\\s+content="([^"]*)"`).exec(html)
      expect(tag && decode(tag[1]), attr).toBe(meta.description)
    }
  })

  it('describes the person with personal profiles only', () => {
    const ld = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)![1])
    expect(ld.jobTitle).toBe(profile.role)
    expect(ld.sameAs).toEqual([
      'https://github.com/redjadet',
      'https://www.linkedin.com/in/ilker-sevim-95020820/',
    ])
    expect(ld.knowsAbout).toEqual(expect.arrayContaining(['Flutter', 'Qt/QML']))
    expect(ld.alumniOf.map((school: { name: string }) => school.name)).toEqual(['Işık University', 'Maltepe University'])
    expect(ld.hasOccupation.name).toBe('Senior Mobile Engineer')
  })

  it('keeps the noscript fallback aligned with the role and CV links', () => {
    expect(html).toContain('Senior Mobile Engineer | Flutter &amp; Native iOS')
    expect(html).toContain('/cv/ilker-sevim-flutter.pdf')
    expect(html).toContain('/cv/ilker-sevim-ios.pdf')
  })
})
