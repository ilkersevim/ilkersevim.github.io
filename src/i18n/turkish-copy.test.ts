import { describe, expect, it } from 'vitest'
import { getMessages } from './messages'

describe('Turkish copy', () => {
  const tr = getMessages('tr')
  const text = JSON.stringify(tr)

  it('uses the reviewed wording', () => {
    expect(tr.profile.role).toBe('Kıdemli Mobil Yazılım Mühendisi | Flutter ve Native iOS')
    expect(tr.nav.work).toBe('Projeler')
    expect(tr.hero.viewProjects).toBe('Projelerimi İncele')
    expect(tr.work.title).toBe('Öne çıkan projeler')
    expect(tr.about.title).toBe('Hakkımda')
    expect(tr.work.links.race).toBe('Eşzamanlılık regresyon testi')
  })

  it('has none of the awkward phrasings left', () => {
    for (const phrase of [
      'Çoklu Platform',
      'İşler',
      'İşlerimi keşfet',
      'Seçilmiş işler',
      'edinilmiş',
      'İstek yarışları',
      'Yarış regresyonu',
      'Eski okuma testi',
      'Güvenilir bir şey inşa edelim',
    ]) {
      expect(text, phrase).not.toContain(phrase)
    }
  })
})
