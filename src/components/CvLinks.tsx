import styles from './CvLinks.module.css'
import { cvLinks } from '../content/cv'
import { useLocale } from '../i18n/useLocale'

type Variant = 'hero' | 'contact'

export function CvLinks({ variant }: { variant: Variant }) {
  const { t } = useLocale()
  const labels = {
    flutter: t.hero.downloadFlutterCv,
    ios: t.hero.downloadIosCv,
  }

  return (
    <div className={[styles.group, styles[variant]].join(' ')}>
      {cvLinks.map((cv, index) => (
        <a
          key={cv.id}
          className={[
            'btn',
            styles.link,
            index === 0 ? styles.first : styles.second,
          ].join(' ')}
          href={import.meta.env.BASE_URL + cv.path}
          download={cv.filename}
        >
          <span className={styles.label}>{labels[cv.id]}</span>
          <span className={styles.meta}>{t.hero.cvMeta}</span>
        </a>
      ))}
    </div>
  )
}
