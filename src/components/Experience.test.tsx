import { createElement } from 'react'
import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Experience } from './Experience'
import { getMessages } from '../i18n/messages'
import { LOCALES, LOCALE_STORAGE_KEY } from '../i18n/locale'
import { experienceBase } from '../content/experience'
import { renderWithProviders } from '../test/render'

function card(id: string): HTMLElement {
  return document.getElementById(`exp-${id}`)!.closest('article') as HTMLElement
}

describe('Experience', () => {
  it('lists roles newest first, matching the CV dates', () => {
    const ids = getMessages('en').experience.entries.map((entry) => entry.id)
    expect(ids).toEqual([
      'independent',
      'realtyme',
      'inventiv',
      'ericsson',
      'intertech',
      'triodor',
      'amvg',
      'spexco',
    ])
    const starts = ids.map((id) => experienceBase.find((base) => base.id === id)!.start)
    expect(starts).toEqual([...starts].sort().reverse())
    renderWithProviders(createElement(Experience))
    const rendered = [...document.querySelectorAll('h3[id^="exp-"]')].map((node) => node.id)
    expect(rendered).toEqual(ids.map((id) => `exp-${id}`))
  })

  it('shows one contribution per role and hides the rest behind Show details', () => {
    renderWithProviders(createElement(Experience))
    const { experience } = getMessages('en')
    for (const entry of experience.entries) {
      const article = card(entry.id)
      const details = article.querySelector('details')
      expect(article.querySelectorAll(':scope > p')).toHaveLength(2)
      expect(within(article).getByText(entry.lead)).toBeInTheDocument()
      if (!details) {
        expect(entry.compact).toBe(true)
        continue
      }
      expect(details).not.toHaveAttribute('open')
      expect(details.textContent).not.toContain(entry.lead)
      expect(within(details).getByText(experience.showDetails, { exact: false })).toBeInTheDocument()
      for (const item of entry.more) expect(details).toHaveTextContent(item)
    }
  })

  it('keeps the Qt/QML and Java/JNI contribution in the collapsed Triodor view', () => {
    renderWithProviders(createElement(Experience))
    const article = card('triodor')
    const lead = [...article.querySelectorAll(':scope > p')].map((node) => node.textContent).join(' ')
    expect(lead).toMatch(/Qt\/QML/)
    expect(lead).toMatch(/Java \/ JNI/)
    expect(lead).toMatch(/Objective-C\+\+/)
    expect(article.querySelector('details')).not.toHaveAttribute('open')
  })

  it('toggles details with a role-specific name (keyboard covered in Playwright)', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(Experience))
    const article = card('realtyme')
    const summary = article.querySelector('summary') as HTMLElement
    expect(summary).toHaveTextContent('Show details')
    expect(summary).toHaveTextContent('RealTyme')
    await user.click(summary)
    expect(article.querySelector('details')).toHaveAttribute('open')
    await user.click(summary)
    expect(article.querySelector('details')).not.toHaveAttribute('open')
  })

  it('localizes the control in every locale, Turkish included', () => {
    for (const locale of LOCALES) {
      expect(getMessages(locale).experience.showDetails.length).toBeGreaterThan(0)
    }
    expect(getMessages('tr').experience.showDetails).toBe('Ayrıntıları göster')
    localStorage.setItem(LOCALE_STORAGE_KEY, 'tr')
    renderWithProviders(createElement(Experience))
    expect(screen.getAllByText('Ayrıntıları göster', { exact: false }).length).toBeGreaterThan(0)
  })
})
