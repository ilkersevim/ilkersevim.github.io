import { useRef } from 'react'
import styles from './ScreenshotButton.module.css'
import { useLocale } from '../i18n/useLocale'

type Image = { src: string; width: number; height: number; alt: string }

export function ScreenshotButton({ image }: { image: Image }) {
  const { t } = useLocale()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const src = import.meta.env.BASE_URL + image.src

  function open() {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
  }

  function close() {
    const dialog = dialogRef.current
    if (!dialog) return
    if (typeof dialog.close === 'function') dialog.close()
    else dialog.removeAttribute('open')
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-label={t.a11y.enlargeImage(image.alt)}
        aria-haspopup="dialog"
      >
        <img
          src={src}
          width={image.width}
          height={image.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={image.alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <button
          type="button"
          className={styles.close}
          onClick={close}
          aria-label={t.a11y.closeImage}
        >
          <span aria-hidden="true">×</span>
        </button>
        <img
          className={styles.full}
          src={src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          decoding="async"
        />
      </dialog>
    </>
  )
}
