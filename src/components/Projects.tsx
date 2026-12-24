import styles from './Projects.module.css'
import type { Project } from '../content/projects'
import { useLocale } from '../i18n/useLocale'
import { Arrow } from './Arrow'
import { ExternalLink } from './ExternalLink'
import { ScreenshotButton } from './ScreenshotButton'

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLocale()
  return (
    <ul className={styles.links}>
      {project.links.map((link) => (
        <li key={link.href}>
          <ExternalLink
            href={link.href}
            className="text-link"
            label={t.a11y.projectLink(project.title, link.label)}
          >
            {link.label}
            <Arrow />
          </ExternalLink>
        </li>
      ))}
      {project.related ? (
        <li>
          <ExternalLink
            href={project.related.href}
            className="text-link"
            label={t.a11y.projectLink(project.title, project.related.label)}
          >
            {t.work.related}: {project.related.label}
            <Arrow />
          </ExternalLink>
        </li>
      ) : null}
    </ul>
  )
}

function ProjectReferences({ project }: { project: Project }) {
  const { t, locale } = useLocale()
  const { work } = t
  if (!project.details) return <ProjectLinks project={project} />

  const sections = [
    [work.problem, project.details.problem],
    [work.decision, project.details.decision],
    [work.implementation, project.details.implementation],
    [work.regression, project.details.regression],
    [work.verification, project.details.verification],
  ] as const
  const untranslated = project.detailsLang !== locale

  return (
    <details className={styles.details}>
      <summary className={styles.summary}>{work.technicalDetails}</summary>
      <div className={styles.detailsBody}>
        {untranslated && work.detailsNote ? (
          <p className={styles.note}>{work.detailsNote}</p>
        ) : null}
        {sections.map(([heading, body]) => (
          <section key={heading} className={styles.detail}>
            <h4>{heading}</h4>
            <p
              lang={untranslated ? project.detailsLang : undefined}
              dir={untranslated ? 'ltr' : undefined}
            >
              {body}
            </p>
          </section>
        ))}
        <ProjectLinks project={project} />
      </div>
    </details>
  )
}

export function Projects() {
  const { t } = useLocale()

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <h2 id="work-title" className="section__title">
          {t.work.title}
        </h2>
        <p className="section__lead">{t.work.lead}</p>
        <ul className={styles.projects}>
          {t.projects.map((project) => (
            <li key={project.id} className={styles.project}>
              <article
                className={styles.card}
                aria-labelledby={`project-${project.id}`}
              >
                {project.image ? (
                  <div className={styles.media}>
                    <ScreenshotButton image={project.image} />
                  </div>
                ) : null}
                <div className={styles.copy}>
                  <h3 id={`project-${project.id}`}>{project.title}</h3>
                  <p className={styles.description}>{project.summary}</p>
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className={styles.actions}>
                    {project.actions.demo ? (
                      <ExternalLink
                        href={project.actions.demo.href}
                        className="btn btn--primary"
                        label={t.a11y.projectLink(project.title, project.actions.demo.label)}
                      >
                        {project.actions.demo.label}
                      </ExternalLink>
                    ) : null}
                    {project.actions.stores.map((store) => (
                      <ExternalLink
                        key={store.href}
                        href={store.href}
                        className="btn btn--outline"
                        label={t.a11y.projectLink(project.title, store.label)}
                      >
                        {store.label}
                      </ExternalLink>
                    ))}
                    {project.actions.github ? (
                      <ExternalLink
                        href={project.actions.github}
                        className="btn btn--outline"
                        label={t.a11y.projectLink(project.title, t.work.github)}
                      >
                        {t.work.github}
                      </ExternalLink>
                    ) : null}
                  </div>
                  {project.demoPath ? (
                    <p className={styles.demoPath}>{project.demoPath}</p>
                  ) : null}
                  <ProjectReferences project={project} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
