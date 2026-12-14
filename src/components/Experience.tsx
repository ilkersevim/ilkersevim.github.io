import styles from './Experience.module.css'
import { useLocale } from '../i18n/useLocale'
import type { ExperienceEntry } from '../content/experience'
import { ExternalLink } from './ExternalLink'
import { Arrow } from './Arrow'

function Meta({ entry }: { entry: ExperienceEntry }) {
  return (
    <p className={styles.meta}>
      <span className={styles.company}>{entry.company}</span>
      <span aria-hidden="true">·</span>
      <span>{entry.period}</span>
      {entry.placeLabel ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{entry.placeLabel}</span>
        </>
      ) : null}
    </p>
  )
}

function hasDetails(entry: ExperienceEntry): boolean {
  return (
    entry.context !== null ||
    entry.more.length > 0 ||
    entry.tech.length > 0 ||
    entry.links.length > 0
  )
}

export function Experience() {
  const { t } = useLocale()
  const { entries, title, lead, tech, products, showDetails } = t.experience

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="shell">
        <h2 id="experience-title" className="section__title">
          {title}
        </h2>
        <p className="section__lead">{lead}</p>
        <ol className={styles.list}>
          {entries.map((entry) => (
            <li
              key={entry.id}
              className={[
                styles.item,
                entry.compact ? styles.compact : '',
                entry.featured ? styles.featured : '',
              ].join(' ')}
            >
              <article aria-labelledby={`exp-${entry.id}`}>
                <h3 id={`exp-${entry.id}`} className={styles.role}>
                  {entry.role}
                </h3>
                <Meta entry={entry} />
                <p className={styles.summary}>{entry.lead}</p>
                {hasDetails(entry) ? (
                  <details className={styles.details}>
                    <summary className={styles.toggle}>
                      {showDetails}
                      <span className="visually-hidden">
                        {' '}
                        — {entry.role}, {entry.company}
                      </span>
                    </summary>
                    <div className={styles.detailsBody}>
                      {entry.context ? (
                        <p className={styles.context}>{entry.context}</p>
                      ) : null}
                      {entry.more.length > 0 ? (
                        <ul className={styles.highlights}>
                          {entry.more.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {entry.tech.length > 0 ? (
                        <ul className={styles.tech} aria-label={tech}>
                          {entry.tech.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {entry.links.length > 0 ? (
                        <ul className={styles.links} aria-label={products}>
                          {entry.links.map((link) => (
                            <li key={link.href}>
                              <ExternalLink href={link.href} className="text-link">
                                {link.label}
                                <Arrow />
                              </ExternalLink>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </details>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
