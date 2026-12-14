import { useEffect, useRef } from 'react'
import styles from './LanguageSwitcher.module.css'
import {
  LOCALES,
  LOCALE_LABELS,
  LOCALE_NATIVE_NAMES,
  type Locale,
} from '../i18n/locale'
import { useLocale } from '../i18n/useLocale'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LanguageSwitcher({ open, onOpenChange }: Props) {
  const { locale, setLocale, t } = useLocale()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)
  const panelId = 'language-menu'

  useEffect(() => {
    if (open) activeRef.current?.focus()
  }, [open])

  function choose(code: Locale) {
    setLocale(code)
    onOpenChange(false)
    triggerRef.current?.focus()
  }

  return (
    <div
      className={styles.switcher}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          onOpenChange(false)
          triggerRef.current?.focus()
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
      >
        <span>{LOCALE_LABELS[locale]}</span>
        <span className="visually-hidden">
          {' '}
          {t.a11y.languageMenu(LOCALE_NATIVE_NAMES[locale])}
        </span>
        <svg
          aria-hidden="true"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className={styles.chevron}
        >
          <path
            d="M2 4.25 6 8l4-3.75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div
        id={panelId}
        className={styles.panel}
        role="group"
        aria-label={t.a11y.language}
        hidden={!open}
      >
        {LOCALES.map((code) => {
          const selected = locale === code
          return (
            <button
              key={code}
              ref={selected ? activeRef : undefined}
              type="button"
              className={selected ? styles.active : undefined}
              lang={code}
              aria-pressed={selected}
              onClick={() => choose(code)}
            >
              <span className={styles.code} aria-hidden="true">
                {LOCALE_LABELS[code]}
              </span>
              <span>{LOCALE_NATIVE_NAMES[code]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
