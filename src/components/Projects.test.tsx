import { createElement } from 'react'
import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Projects } from './Projects'
import { getMessages } from '../i18n/messages'
import { LOCALES, LOCALE_STORAGE_KEY } from '../i18n/locale'
import { renderWithProviders } from '../test/render'

describe('Projects', () => {
  it('keeps platform order and the visible action limit for each card', () => {
    renderWithProviders(createElement(Projects))
    const { projects } = getMessages('en')
    expect(projects.map((project) => project.id)).toEqual([
      'flutter',
      'apple',
      'android',
      'hatirla',
      'react',
    ])
    for (const project of projects) {
      const card = screen
        .getByRole('heading', { level: 3, name: project.title })
        .closest('article') as HTMLElement
      const summary = within(card).queryByText('Technical Details')
      if (project.details) expect(summary?.tagName).toBe('SUMMARY')
      const details = summary?.closest('details')
      const visibleLinks = within(card)
        .getAllByRole('link')
        .filter((link) => !details?.contains(link))
      const screenshot = within(card).queryByRole('button')
      const actionLimit = project.id === 'hatirla' ? 6 : 3
      expect(visibleLinks.length + Number(Boolean(screenshot))).toBeLessThanOrEqual(actionLimit)
    }
  })

  it.each([
    ['en', 'İlker Sevim, sole creator and developer', 'about.html'],
    ['tr', 'İlker Sevim, tek yaratıcı ve geliştirici', 'oyun-hakkinda.html'],
    ['ar', 'صانع اللعبة ومطوّرها الوحيد', 'about.html'],
  ] as const)('renders the HATIRLA credit and public links in %s', (locale, credit, aboutPath) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    renderWithProviders(createElement(Projects))
    const card = within(screen.getByRole('article', { name: 'HATIRLA · Kâğıttan Hayatlar' }))
    const { work } = getMessages(locale)
    expect(card.getByText((text) => text.includes(credit))).toBeVisible()
    expect(card.getByText(work.play)).toHaveAttribute('href', 'https://hatirla-game.web.app/')
    expect(card.getByText(work.links.gameAbout)).toHaveAttribute('href', `https://hatirla-game.web.app/${aboutPath}`)
    expect(card.getByText(`${work.links.liveVersion} · 0.1.24+25`)).toHaveAttribute('href', 'https://hatirla-game.web.app/version.json')
    expect(card.getAllByRole('link')).toHaveLength(5)
  })

  it.each(LOCALES)('renders the HATIRLA screenshot and both store actions in %s', (locale) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    renderWithProviders(createElement(Projects))
    const card = within(screen.getByRole('article', { name: 'HATIRLA · Kâğıttan Hayatlar' }))
    const { a11y, projects, work } = getMessages(locale)
    const imageAlt = projects.find((project) => project.id === 'hatirla')?.image?.alt ?? ''
    expect(imageAlt.trim()).not.toBe('')
    const screenshot = card.getByRole('button', { name: a11y.enlargeImage(imageAlt) })
    expect(screenshot.querySelector('img')).toHaveAttribute('src', '/projects/hatirla-cover.webp')
    const browser = card.getByText(work.play)
    const googlePlay = card.getByRole('link', { name: /Google Play/ })
    const uptodown = card.getByRole('link', { name: /Uptodown/ })
    expect(googlePlay).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.ilkersevim.hatirla')
    expect(uptodown).toHaveAttribute('href', 'https://hatirla-ka-ttan-hayatlar.en.uptodown.com/android')
    for (const store of [googlePlay, uptodown]) {
      expect(store).toHaveClass('btn', 'btn--outline')
      expect(store).toHaveAttribute('target', '_blank')
      expect(store).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(browser.nextElementSibling).toBe(googlePlay)
    expect(googlePlay.nextElementSibling).toBe(uptodown)
    expect(card.queryByText('GitHub')).toBeNull()
  })

  it('leads with a real Flutter app screenshot, not the counter demo', () => {
    const flutter = getMessages('en').projects[0]
    expect(flutter.title).toBe('Flutter Cross-Platform Application')
    expect(flutter.image.src).toContain('social-feed')
    expect(JSON.stringify(flutter.summary)).not.toMatch(/counter/i)
  })

  it('links reviewer paths and case-study evidence', () => {
    const [flutter, apple, android] = getMessages('en').projects
    const hrefs = (project: typeof flutter) => project.links.map((link) => link.href)
    expect(hrefs(flutter)).toContain('https://github.com/redjadet/flutter_bloc_app#reviewer-path')
    expect(hrefs(apple)).toContain('https://github.com/redjadet/super_demo_ios/blob/main/docs/portfolio.md#3-minute-path')
    expect(hrefs(apple)).toContain('https://github.com/redjadet/super_demo_ios/blob/main/docs/EVIDENCE.md#lead-case-preserve-the-latest-bookmark-intent')
    expect(hrefs(android)).toContain('https://github.com/redjadet/super_demo_android/blob/main/docs/EVIDENCE.md#lead-case-preserve-bookmark-toggles-during-refresh')
    expect(flutter.related?.href).toBe('https://github.com/redjadet/iOS_Android_Flutter_Comparison')
  })

  it('only labels dated runs as passing evidence', () => {
    for (const project of getMessages('en').projects) {
      for (const link of project.links.filter((item) => /passing|run/i.test(item.label))) {
        expect(link.label).toMatch(/\d{4}-\d{2}-\d{2}/)
      }
    }
  })

  it('opens a screenshot dialog and closes it from the keyboard-reachable button', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(Projects))
    const { projects, a11y } = getMessages('en')
    const trigger = screen.getAllByRole('button', {
      name: a11y.enlargeImage(projects[0].image.alt),
    })[0]
    await user.click(trigger)
    const dialog = trigger.parentElement?.querySelector('dialog') as HTMLDialogElement
    expect(dialog).toHaveAttribute('open')
    await user.click(within(dialog).getByRole('button', { name: a11y.closeImage }))
    expect(dialog).not.toHaveAttribute('open')
  })

  it.each(['de', 'ar', 'ja', 'zh'] as const)(
    'keeps %s headings localized and marks only the English body as LTR English',
    (locale) => {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale)
      renderWithProviders(createElement(Projects))
      const { work } = getMessages(locale)
      const note = screen.getAllByText(work.detailsNote)[0]
      const ownAttributes = (node: Element) => {
        const found: Element[] = []
        for (let el: Element | null = node; el && el.tagName !== 'DETAILS'; el = el.parentElement) {
          if (el.hasAttribute('lang') || el.hasAttribute('dir')) found.push(el)
        }
        return found
      }
      expect(ownAttributes(note)).toEqual([])

      const headings = screen.getAllByRole('heading', { level: 4, hidden: true })
      expect(headings.length).toBe(20)
      for (const heading of headings) {
        expect(ownAttributes(heading)).toEqual([])
        const body = heading.nextElementSibling as HTMLElement
        expect(body.tagName).toBe('P')
        expect(body).toHaveAttribute('lang', 'en')
        expect(body).toHaveAttribute('dir', 'ltr')
      }
      expect(headings.map((heading) => heading.textContent).slice(0, 5)).toEqual([
        work.problem,
        work.decision,
        work.implementation,
        work.regression,
        work.verification,
      ])
    },
  )

  it.each(['en', 'tr'] as const)('does not tag %s translated details as foreign', (locale) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    renderWithProviders(createElement(Projects))
    expect(document.querySelector('details [lang], details [dir]')).toBeNull()
  })
})
