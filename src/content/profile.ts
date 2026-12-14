import type { Locale } from '../i18n/locale'

export type ProfileCopy = {
  /** "Title | Specialisation" — the hero splits on " | ". */
  role: string
  headline: string
  basedLine: string
  availabilityLine: string
  location: string
  arrangements: string
  contactTitle: string
  contactNote: string
}

/** Shared identity — not localized. Availability copy lives in `profileCopy`. */
export const profile = {
  name: 'İlker Sevim',
  email: 'ilkersevim2007@gmail.com',
  links: {
    github: 'https://github.com/redjadet',
    linkedin: 'https://www.linkedin.com/in/ilker-sevim-95020820/',
    portfolioRepo: 'https://github.com/redjadet/react-web-portfolio',
  },
} as const

export const profileCopyEn: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter & Native iOS',
  headline:
    '10+ years of mobile engineering experience across banking, payments, telecommunications and secure communications. I build cross-platform applications with Flutter and Qt/QML, develop native iOS software, and lead mobile architecture and delivery.',
  basedLine: 'Based in Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Available for remote, hybrid and contract opportunities.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Remote, hybrid in Istanbul, or contract-based',
  contactTitle: 'Available for Flutter and iOS Engineering Roles',
  contactNote:
    'I’m based in Istanbul, Türkiye, and available for remote opportunities, hybrid positions in Istanbul, and contract-based mobile development projects.',
}

export const profileCopyTr: ProfileCopy = {
  role: 'Kıdemli Mobil Yazılım Mühendisi | Flutter ve Native iOS',
  headline:
    'Bankacılık, ödeme sistemleri, telekomünikasyon ve güvenli iletişim alanlarında 10 yılı aşkın mobil yazılım deneyimine sahibim. Flutter ve Qt/QML ile çapraz platform uygulamalar geliştiriyor, iOS uygulamalarında mimari tasarım ve ürün geliştirme süreçlerine liderlik ediyorum.',
  basedLine: 'İstanbul, Türkiye · UTC+3',
  availabilityLine:
    'Uzaktan, hibrit ve sözleşmeli çalışma fırsatlarına açığım.',
  location: 'İstanbul, Türkiye · UTC+3',
  arrangements: 'Uzaktan, İstanbul’da hibrit veya sözleşmeli',
  contactTitle: 'Flutter ve iOS Mühendisliği Rollerine Açığım',
  contactNote:
    'İstanbul’da yaşıyorum; uzaktan çalışma fırsatlarına, İstanbul’da hibrit pozisyonlara ve sözleşmeli mobil uygulama geliştirme projelerine açığım.',
}

export const profileCopyFr: ProfileCopy = {
  role: 'Ingénieur mobile senior | Flutter et iOS natif',
  headline:
    'Plus de 10 ans d’expérience en ingénierie mobile dans la banque, les paiements, les télécommunications et les communications sécurisées. Je développe des applications multiplateformes avec Flutter et Qt/QML, des logiciels iOS natifs, et je pilote l’architecture et la livraison mobiles.',
  basedLine: 'Basé à Istanbul, Türkiye · UTC+3',
  availabilityLine:
    'Disponible pour des missions à distance, hybrides et en contrat.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'À distance, hybride à Istanbul ou en contrat',
  contactTitle: 'Disponible pour des postes d’ingénierie Flutter et iOS',
  contactNote:
    'Je suis basé à Istanbul, en Türkiye, et disponible pour des opportunités à distance, des postes hybrides à Istanbul et des missions de développement mobile sous contrat.',
}

export const profileCopyEs: ProfileCopy = {
  role: 'Ingeniero móvil sénior | Flutter e iOS nativo',
  headline:
    'Más de 10 años de experiencia en ingeniería móvil en banca, pagos, telecomunicaciones y comunicaciones seguras. Creo aplicaciones multiplataforma con Flutter y Qt/QML, desarrollo software nativo para iOS y lidero la arquitectura y la entrega móvil.',
  basedLine: 'Con sede en Estambul, Türkiye · UTC+3',
  availabilityLine:
    'Disponible para oportunidades remotas, híbridas y por contrato.',
  location: 'Estambul, Türkiye · UTC+3',
  arrangements: 'Remoto, híbrido en Estambul o por contrato',
  contactTitle: 'Disponible para puestos de ingeniería Flutter e iOS',
  contactNote:
    'Resido en Estambul, Türkiye, y estoy disponible para oportunidades remotas, puestos híbridos en Estambul y proyectos de desarrollo móvil por contrato.',
}

export const profileCopyDe: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter & natives iOS',
  headline:
    'Über 10 Jahre Erfahrung in der mobilen Softwareentwicklung in Banking, Zahlungsverkehr, Telekommunikation und sicherer Kommunikation. Ich entwickle plattformübergreifende Apps mit Flutter und Qt/QML, native iOS-Software und leite mobile Architektur und Delivery.',
  basedLine: 'Ansässig in Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Verfügbar für Remote-, Hybrid- und Vertragsprojekte.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Remote, hybrid in Istanbul oder vertragsbasiert',
  contactTitle: 'Verfügbar für Flutter- und iOS-Engineering-Rollen',
  contactNote:
    'Ich lebe in Istanbul, Türkiye, und bin offen für Remote-Stellen, Hybrid-Positionen in Istanbul und vertragsbasierte Mobile-Projekte.',
}

export const profileCopyIt: ProfileCopy = {
  role: 'Senior Mobile Engineer | Flutter e iOS nativo',
  headline:
    'Oltre 10 anni di esperienza nell’ingegneria mobile in ambito bancario, pagamenti, telecomunicazioni e comunicazioni sicure. Sviluppo app multipiattaforma con Flutter e Qt/QML, software iOS nativo e guido architettura e delivery mobile.',
  basedLine: 'Sede a Istanbul, Türkiye · UTC+3',
  availabilityLine: 'Disponibile per opportunità remote, ibride e a contratto.',
  location: 'Istanbul, Türkiye · UTC+3',
  arrangements: 'Da remoto, ibrido a Istanbul o a contratto',
  contactTitle: 'Disponibile per ruoli di ingegneria Flutter e iOS',
  contactNote:
    'Vivo a Istanbul, in Türkiye, e sono disponibile per opportunità da remoto, posizioni ibride a Istanbul e progetti di sviluppo mobile a contratto.',
}

export const profileCopyAr: ProfileCopy = {
  role: 'مهندس تطبيقات جوال أول | Flutter وiOS الأصلي',
  headline:
    'أكثر من 10 سنوات من الخبرة في هندسة تطبيقات الجوال في القطاع المصرفي والمدفوعات والاتصالات والتواصل الآمن. أبني تطبيقات متعددة المنصات باستخدام Flutter وQt/QML، وأطوّر برمجيات iOS الأصلية، وأقود الهندسة المعمارية للتطبيقات وتسليمها.',
  basedLine: 'مقيم في إسطنبول، تركيا · UTC+3',
  availabilityLine: 'متاح لفرص العمل عن بُعد والهجينة والتعاقدية.',
  location: 'إسطنبول، تركيا · UTC+3',
  arrangements: 'عن بُعد أو هجين في إسطنبول أو بعقود',
  contactTitle: 'متاح لوظائف هندسة Flutter وiOS',
  contactNote:
    'أقيم في إسطنبول، تركيا، وأنا متاح لفرص العمل عن بُعد، والوظائف الهجينة في إسطنبول، ومشاريع تطوير تطبيقات الجوال بالعقود.',
}

export const profileCopyJa: ProfileCopy = {
  role: 'シニアモバイルエンジニア | Flutter とネイティブ iOS',
  headline:
    '金融、決済、通信、セキュアコミュニケーション分野で10年以上のモバイル開発経験があります。Flutter と Qt/QML でクロスプラットフォームアプリを構築し、ネイティブ iOS ソフトウェアを開発し、モバイルのアーキテクチャとデリバリーをリードしています。',
  basedLine: 'トルコ・イスタンブール在住 · UTC+3',
  availabilityLine: 'リモート、ハイブリッド、契約ベースの案件に対応可能です。',
  location: 'トルコ・イスタンブール · UTC+3',
  arrangements: 'リモート、イスタンブールでのハイブリッド、または契約',
  contactTitle: 'Flutter / iOS エンジニア職に対応可能です',
  contactNote:
    'トルコ・イスタンブール在住で、リモート勤務、イスタンブールでのハイブリッド勤務、契約ベースのモバイル開発案件に対応できます。',
}

export const profileCopyZh: ProfileCopy = {
  role: '高级移动工程师 | Flutter 与原生 iOS',
  headline:
    '拥有 10 年以上移动开发经验，涵盖银行、支付、电信与安全通信领域。使用 Flutter 和 Qt/QML 构建跨平台应用，开发原生 iOS 软件，并主导移动端架构与交付。',
  basedLine: '常驻土耳其伊斯坦布尔 · UTC+3',
  availabilityLine: '可接受远程、混合办公及合同制机会。',
  location: '土耳其伊斯坦布尔 · UTC+3',
  arrangements: '远程、伊斯坦布尔混合办公或合同制',
  contactTitle: '可承接 Flutter 与 iOS 工程岗位',
  contactNote:
    '我常驻土耳其伊斯坦布尔，可接受远程工作、伊斯坦布尔的混合办公岗位以及合同制移动开发项目。',
}

export const profileCopy: Record<Locale, ProfileCopy> = {
  en: profileCopyEn,
  tr: profileCopyTr,
  fr: profileCopyFr,
  es: profileCopyEs,
  de: profileCopyDe,
  it: profileCopyIt,
  ar: profileCopyAr,
  ja: profileCopyJa,
  zh: profileCopyZh,
}
