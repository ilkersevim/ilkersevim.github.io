import { createElement } from 'react'
import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Packages } from './Packages'
import { getMessages } from '../i18n/messages'
import { renderWithProviders } from '../test/render'

describe('Packages', () => {
  it('pairs GitHub and pub.dev links for every package', () => {
    renderWithProviders(createElement(Packages))
    const { packages } = getMessages('en')
    expect(packages.items.map((item) => item.name)).toEqual([
      'ilkersevim_type_safe_bloc',
      'ilkersevim_async_utils',
      'ilkersevim_async_lifecycle',
      'ilkersevim_json_isolate',
      'ilkersevim_safe_parse',
      'ilkersevim_retry',
      'ilkersevim_disposables',
      'ilkersevim_relative_time',
    ])
    for (const item of packages.items) {
      expect(item.github).toBe(`https://github.com/redjadet/${item.name}`)
      expect(item.pubDev).toBe(`https://pub.dev/packages/${item.name}`)
      const card = screen.getByRole('heading', { name: item.name, hidden: true }).closest('li') as HTMLElement
      expect(within(card).getAllByRole('link', { hidden: true })).toHaveLength(2)
      expect(item.problem.split('. ')).toHaveLength(1)
    }
  })

  it('shows three packages first and reveals the rest on request', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(Packages))
    const { packages } = getMessages('en')
    const more = document.getElementById('packages-more') as HTMLElement
    expect(more).toHaveAttribute('hidden')
    expect(more.querySelectorAll('li')).toHaveLength(5)
    const toggle = screen.getByRole('button', { name: packages.showMore })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(more).not.toHaveAttribute('hidden')
    expect(screen.getByRole('button', { name: packages.showLess })).toHaveAttribute('aria-expanded', 'true')
  })
})
