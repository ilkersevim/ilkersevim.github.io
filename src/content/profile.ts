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
    'I help teams decide when sharing code speeds up delivery and when native features are worth the extra work. I bring 10+ years in mobile engineering, from payments to secure communications.',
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
    'Ortak kodun geliştirmeyi ne zaman hızlandırdığına, hangi platforma özgü özelliklerin ise ek emeğe değdiğine ekiplerle birlikte karar veriyorum. Ödeme sistemlerinden güvenli iletişime kadar mobil yazılımda 10 yılı aşkın deneyimim var.',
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
    'J’aide les équipes à décider quand le partage de code accélère la livraison et quand des fonctions natives justifient le travail supplémentaire. J’ai plus de 10 ans d’expérience en développement mobile, des paiements aux communications sécurisées.',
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
    'Ayudo a los equipos a decidir cuándo compartir código acelera la entrega y cuándo vale la pena el trabajo adicional de desarrollar funciones nativas. Tengo más de 10 años de experiencia en ingeniería móvil, desde pagos hasta comunicaciones seguras.',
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
    'Ich helfe Teams zu entscheiden, wann gemeinsamer Code die Auslieferung beschleunigt und wann native Funktionen den zusätzlichen Aufwand wert sind. Ich bringe über 10 Jahre Erfahrung in der mobilen Entwicklung mit, vom Zahlungsverkehr bis zur sicheren Kommunikation.',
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
    'Aiuto i team a decidere quando condividere il codice accelera il rilascio e quando le funzionalità native valgono il lavoro in più. Ho oltre 10 anni di esperienza nello sviluppo mobile, dai pagamenti alle comunicazioni sicure.',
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
    'أساعد الفرق على تحديد متى تسرّع مشاركة الشيفرة تسليم التطبيق، ومتى تستحق الميزات الأصلية جهدًا إضافيًا. لديّ أكثر من 10 سنوات من الخبرة في هندسة تطبيقات الجوال، من المدفوعات إلى التواصل الآمن.',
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
    'コードを共有すれば開発が速くなる場面と、手間をかけてでもネイティブ機能を使うべき場面を、チームと一緒に見極めます。決済からセキュアな通信まで、モバイル開発に 10 年以上携わってきました。',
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
    '我帮助团队判断何时共享代码能加快交付，何时原生功能值得投入额外的开发时间。从支付到安全通信，我有 10 年以上的移动开发经验。',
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
