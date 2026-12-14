import { useState } from 'react'
import styles from './Packages.module.css'
import { useLocale } from '../i18n/useLocale'
import type { PackageEntry } from '../content/packages'
import { Arrow } from './Arrow'
import { ExternalLink } from './ExternalLink'

const VISIBLE = 3

export function Packages() {
  const { t } = useLocale()
  const [expanded, setExpanded] = useState(false)
  const { items, title, lead, github, pubDev, showMore, showLess } = t.packages
  const first = items.slice(0, VISIBLE)
  const rest = items.slice(VISIBLE)

  const renderItem = (item: PackageEntry) => (
    <li key={item.id} className={styles.item}>
      <h3>
        <code>{item.name}</code>
      </h3>
      <p>{item.problem}</p>
      <div className={styles.links}>
        <ExternalLink
          href={item.github}
          className="text-link"
          label={t.a11y.packageLink(item.name, github)}
        >
          {github}
          <Arrow />
        </ExternalLink>
        <ExternalLink
          href={item.pubDev}
          className="text-link"
          label={t.a11y.packageLink(item.name, pubDev)}
        >
          {pubDev}
          <Arrow />
        </ExternalLink>
      </div>
    </li>
  )

  return (
    <section id="packages" className="section" aria-labelledby="packages-title">
      <div className="shell">
        <h2 id="packages-title" className="section__title">
          {title}
        </h2>
        <p className="section__lead">{lead}</p>
        <ul className={styles.grid}>{first.map(renderItem)}</ul>
        <ul
          id="packages-more"
          className={styles.grid}
          hidden={!expanded}
        >
          {rest.map(renderItem)}
        </ul>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls="packages-more"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? showLess : showMore}
        </button>
      </div>
    </section>
  )
}
