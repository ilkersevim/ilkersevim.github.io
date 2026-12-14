import { createElement } from 'react'
import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../test/render'
import { Header } from './Header'
import { LOCALES, LOCALE_NATIVE_NAMES } from '../i18n/locale'
import { getMessages } from '../i18n/messages'

afterEach(() => vi.restoreAllMocks())

it('drops the scroll inset when a same-height header becomes static on resize', () => {
  let position = 'sticky'
  const getComputedStyle = window.getComputedStyle.bind(window)
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
    if (element.tagName === 'HEADER') return { position } as CSSStyleDeclaration
    return getComputedStyle(element, pseudo)
  })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockReturnValue({ height: 176 } as DOMRect)
  const { unmount } = renderWithProviders(createElement(Header))
  const offset = () => document.documentElement.style.getPropertyValue('--header-offset')
  expect(offset()).toBe('176px')

  position = 'static'
  act(() => window.dispatchEvent(new Event('resize')))
  expect(offset()).toBe('0px')

  position = 'sticky'
  act(() => window.dispatchEvent(new Event('resize')))
  expect(offset()).toBe('176px')

  unmount()
  act(() => window.dispatchEvent(new Event('resize')))
  expect(offset()).toBe('')
})

it('toggles the mobile menu with focus management and Escape', async () => {
  const user = userEvent.setup()
  renderWithProviders(createElement(Header))
  const { a11y, nav } = getMessages('en')
  const button = screen.getByRole('button', { name: a11y.openMenu })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(button).toHaveAttribute('aria-controls', 'site-menu')

  await user.click(button)
  const toggle = screen.getByRole('button', { name: a11y.closeMenu })
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await vi.waitFor(() =>
    expect(screen.getByRole('link', { name: nav.experience })).toHaveFocus(),
  )

  await user.keyboard('{Escape}')
  expect(screen.getByRole('button', { name: a11y.openMenu })).toHaveFocus()
  expect(screen.getByRole('button', { name: a11y.openMenu })).toHaveAttribute('aria-expanded', 'false')
})

it('closes the mobile menu after choosing a section', async () => {
  const user = userEvent.setup()
  renderWithProviders(createElement(Header))
  const { a11y, nav } = getMessages('en')
  await user.click(screen.getByRole('button', { name: a11y.openMenu }))
  await user.click(screen.getByRole('link', { name: nav.contact }))
  expect(screen.getByRole('button', { name: a11y.openMenu })).toHaveAttribute('aria-expanded', 'false')
})

it('offers all nine locales in an accessible language menu', async () => {
  const user = userEvent.setup()
  renderWithProviders(createElement(Header))
  const trigger = screen.getByRole('button', { name: /EN\s*Language: English/ })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await user.click(trigger)
  expect(trigger).toHaveAttribute('aria-expanded', 'true')

  const group = screen.getByRole('group', { name: getMessages('en').a11y.language })
  const buttons = within(group).getAllByRole('button')
  expect(buttons).toHaveLength(LOCALES.length)
  for (const code of LOCALES) {
    expect(within(group).getByRole('button', { name: new RegExp(LOCALE_NATIVE_NAMES[code]) })).toBeInTheDocument()
  }

  await user.keyboard('{Escape}')
  expect(trigger).toHaveFocus()
  expect(trigger).toHaveAttribute('aria-expanded', 'false')

  await user.click(trigger)
  await user.click(within(screen.getByRole('group', { name: 'Language' })).getByRole('button', { name: /Türkçe/ }))
  expect(document.documentElement.lang).toBe('tr')
  expect(screen.getByRole('button', { name: /TR\s*Dil: Türkçe/ })).toHaveFocus()
})
