import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'
import { profile } from '../content/profile'
import { CvLinks } from './CvLinks'
import { ExternalLink } from './ExternalLink'
import { useLocale } from '../i18n/useLocale'

export function Contact() {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section
      id="contact"
      className={['section', styles.contact].join(' ')}
      aria-labelledby="contact-title"
    >
      <div className={['shell', styles.layout].join(' ')}>
        <div>
          <h2 id="contact-title" className={styles.title}>
            {t.profile.contactTitle}
          </h2>
          <p className={styles.note}>{t.profile.contactNote}</p>
          <div className={styles.actions}>
            <a
              className={['btn', styles.emailButton].join(' ')}
              href={'mailto:' + profile.email}
            >
              {t.contact.emailMe}
            </a>
            <button
              type="button"
              className={['btn', styles.copyButton].join(' ')}
              onClick={copyEmail}
            >
              {t.contact.copyEmail}
            </button>
          </div>
          <div className={styles.social}>
            <ExternalLink href={profile.links.linkedin} label="LinkedIn">
              LinkedIn
            </ExternalLink>
            <ExternalLink href={profile.links.github} label="GitHub">
              GitHub
            </ExternalLink>
          </div>
          <p className={styles.email}>
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <span className={styles.status} role="status">
              {copied ? t.contact.copied : ''}
            </span>
          </p>
          <h3 className={styles.cvHeading}>{t.contact.cvHeading}</h3>
          <CvLinks variant="contact" />
        </div>
        <p className={styles.invitation}>{t.contact.invitation}</p>
      </div>
    </section>
  )
}
