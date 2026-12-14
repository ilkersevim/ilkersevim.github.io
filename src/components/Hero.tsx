import styles from './Hero.module.css'
import { profile } from '../content/profile'
import { useLocale } from '../i18n/useLocale'
import { CvLinks } from './CvLinks'
import { ExternalLink } from './ExternalLink'

export function Hero() {
  const { t } = useLocale()
  const role = t.profile.role.split(' | ')

  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={['shell', styles.inner].join(' ')}>
        <div className={styles.copy}>
          <h1 id="hero-name" className={styles.name}>
            {profile.name}
          </h1>
          <p className={styles.role}>
            {role.map((part, index) => (
              <span key={part}>
                {index > 0 ? (
                  <span className={styles.separator}> | </span>
                ) : null}
                {part}
              </span>
            ))}
          </p>
          <p className={styles.headline}>{t.profile.headline}</p>
          <p className={styles.meta}>
            <span>{t.profile.basedLine}</span>
            <span>{t.profile.availabilityLine}</span>
          </p>
          <CvLinks variant="hero" />
          <div className={styles.actions}>
            <a className="btn btn--outline" href="#contact">
              {t.hero.contactMe}
            </a>
            <a className="btn btn--outline" href="#work">
              {t.hero.viewProjects}
            </a>
          </div>
          <ul className={styles.profiles} aria-label={t.hero.profiles}>
            <li>
              <ExternalLink href={profile.links.linkedin} label="LinkedIn">
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.links.github} label="GitHub">
                GitHub
              </ExternalLink>
            </li>
          </ul>
        </div>
        <img
          className={styles.portrait}
          src={import.meta.env.BASE_URL + 'ilker-sevim.jpg'}
          alt={t.hero.portraitAlt}
          width="720"
          height="959"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  )
}
