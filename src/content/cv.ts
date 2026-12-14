export type CvId = 'flutter' | 'ios'

export type CvLink = {
  id: CvId
  /** Path relative to the Vite base URL. */
  path: string
  filename: string
}

/** Single source for CV downloads, shared by Hero and Contact. */
export const cvLinks: readonly CvLink[] = [
  { id: 'flutter', path: 'cv/ilker-sevim-flutter.pdf', filename: 'ilker-sevim-flutter.pdf' },
  { id: 'ios', path: 'cv/ilker-sevim-ios.pdf', filename: 'ilker-sevim-ios.pdf' },
]
