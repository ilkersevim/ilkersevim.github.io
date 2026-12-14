import { createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { getMessages } from './i18n/messages'
import { LOCALE_STORAGE_KEY } from './i18n/locale'
import { THEME_STORAGE_KEY } from './theme/theme'
import { renderWithProviders } from './test/render'

const roleText = (role: string) => (_: string, node: Element | null) =>
  node?.tagName === 'P' && node.textContent === role

describe('App integration', () => {
  it('exposes the visible email label and CV downloads in hero and contact', async () => {
    renderWithProviders(createElement(App))
    const { contact, hero } = getMessages('en')
    expect(await screen.findByRole('link', { name: contact.emailMe, exact: true }))
      .toHaveAttribute('href', 'mailto:ilkersevim2007@gmail.com')
    for (const [label, filename] of [[hero.downloadFlutterCv, 'flutter'], [hero.downloadIosCv, 'ios']]) {
      const links = screen.getAllByRole('link', { name: new RegExp(`^${label}`) })
      expect(links).toHaveLength(2)
      for (const link of links) {
        expect(link).toHaveAttribute('href', `/cv/ilker-sevim-${filename}.pdf`)
        expect(link).toHaveAttribute('download', `ilker-sevim-${filename}.pdf`)
        expect(link).toHaveTextContent(hero.cvMeta)
      }
    }
  })

  it('copies the email address with an accessible status message', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(createElement(App))
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    const { contact } = getMessages('en')
    await user.click(screen.getByRole('button', { name: contact.copyEmail }))
    expect(writeText).toHaveBeenCalledWith('ilkersevim2007@gmail.com')
    expect(await screen.findByRole('status')).toHaveTextContent(contact.copied)
  })

  it('keeps LinkedIn and GitHub in the hero and contact sections', async () => {
    renderWithProviders(createElement(App))
    await screen.findByRole('heading', { level: 1 })
    expect(screen.getAllByRole('link', { name: /^LinkedIn/ }).length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByRole('link', { name: /^GitHub/ }).length).toBeGreaterThanOrEqual(2)
  })

  it('shows professional experience directly after the hero', async () => {
    renderWithProviders(createElement(App))
    const { experience } = getMessages('en')
    const heading = await screen.findByRole('heading', { name: experience.title })
    expect(heading.closest('section')?.id).toBe('experience')
    expect(heading.closest('section')?.previousElementSibling?.tagName).toBe('SECTION')
    for (const entry of experience.entries) {
      expect(document.getElementById(`exp-${entry.id}`)).toHaveTextContent(entry.role)
    }
  })

  it('switches language copy and document lang/dir', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(App))

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'İlker Sevim',
    )
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: getMessages('en').nav.work })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /EN\s*Language: English/ }))
    await user.click(screen.getByRole('button', { name: /العربية/ }))

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('ar')
      expect(document.documentElement.dir).toBe('rtl')
    })
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('ar')
    expect(
      screen.getByRole('link', { name: getMessages('ar').nav.work }),
    ).toBeInTheDocument()
    expect(screen.getByText(roleText(getMessages('ar').profile.role))).toBeInTheDocument()
  })

  it('uses action labels without pressed state while toggling and persisting theme', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(App))

    const toggle = await screen.findByRole('button', {
      name: getMessages('en').theme.switchToDark,
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(toggle).not.toHaveAttribute('aria-pressed')

    await user.click(toggle)

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    const switchToLight = screen.getByRole('button', {
      name: getMessages('en').theme.switchToLight,
    })
    expect(switchToLight).not.toHaveAttribute('aria-pressed')

    await user.click(switchToLight)

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    })
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', {
      name: getMessages('en').theme.switchToDark,
    })).not.toHaveAttribute('aria-pressed')
  })

  it.each([
    ['en', 'ltr'] as const,
    ['ar', 'rtl'] as const,
    ['zh', 'ltr'] as const,
  ])('renders critical sections for %s without crashing', async (locale, dir) => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    renderWithProviders(createElement(App))

    const messages = getMessages(locale)
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'İlker Sevim',
    )
    expect(screen.getByText(roleText(messages.profile.role))).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: messages.work.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: messages.skills.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: messages.about.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: messages.profile.contactTitle })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: messages.experience.title })).toBeInTheDocument()

    await waitFor(() => {
      expect(document.documentElement.lang).toBe(locale)
      expect(document.documentElement.dir).toBe(dir)
    })
  })
})
