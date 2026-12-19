import type { Locale } from '../i18n/locale'

export type ExperienceId =
  | 'independent'
  | 'realtyme'
  | 'inventiv'
  | 'ericsson'
  | 'triodor'
  | 'intertech'
  | 'amvg'
  | 'spexco'

export type ExperienceBase = {
  id: ExperienceId
  company: string
  /** "YYYY-MM", dates verified against the published CVs. */
  start: string
  end: string
  place: 'remote' | 'istanbul' | null
  compact: boolean
  /** Which text is the single collapsed contribution. */
  leadFrom: 'summary' | number
  /** Highlighted entry (Qt/QML and Java/JNI work). */
  featured?: boolean
  tech: string[]
  links: { label: string; href: string }[]
}

export type ExperienceCopy = {
  role: string
  summary: string
  highlights: string[]
  /** Overrides the collapsed one-line contribution. */
  lead?: string
}

export const experienceBase: ExperienceBase[] = [
  {
    id: 'independent',
    company: 'Self-employed',
    start: '2025-06',
    end: '2026-05',
    place: 'remote',
    compact: false,
    leadFrom: 0,
    tech: ['Flutter', 'Dart', 'BLoC / Cubit', 'Clean Architecture', 'Swift / Kotlin Platform Channels', 'Dio', 'Firebase', 'GitHub Actions'],
    links: [],
  },
  {
    id: 'realtyme',
    company: 'RealTyme',
    start: '2022-04',
    end: '2024-01',
    place: 'remote',
    compact: false,
    leadFrom: 2,
    tech: ['iOS', 'WebRTC', 'End-to-end encryption', 'Offline sync', 'CI/CD'],
    links: [
      { label: 'RealTyme · App Store', href: 'https://apps.apple.com/app/id1534277077' },
      { label: 'realtyme.com', href: 'https://www.realtyme.com/' },
    ],
  },
  {
    id: 'inventiv',
    company: 'Inventiv / Multinet',
    start: '2020-08',
    end: '2022-04',
    place: 'remote',
    compact: false,
    leadFrom: 'summary',
    tech: ['Swift', 'Flutter', 'CocoaPods', 'Fastlane', 'Azure DevOps', 'GitHub Actions'],
    links: [
      { label: 'MultiPay · App Store', href: 'https://apps.apple.com/app/id680381668' },
      { label: 'MultiPay iOS SDK · GitHub', href: 'https://github.com/multinetinventiv/MultiPay-iOS-Sdk' },
    ],
  },
  {
    id: 'ericsson',
    company: 'Ericsson / Turkcell',
    start: '2018-12',
    end: '2020-02',
    place: null,
    compact: false,
    leadFrom: 'summary',
    tech: ['Swift 5', 'Objective-C', 'Realm', 'CocoaPods', 'Scrum'],
    links: [{ label: 'Mailim · App Store', href: 'https://apps.apple.com/app/id1488133835' }],
  },
  {
    id: 'intertech',
    company: 'Intertech',
    start: '2017-09',
    end: '2018-12',
    place: 'istanbul',
    compact: true,
    leadFrom: 'summary',
    tech: [],
    links: [{ label: 'fastPay · App Store', href: 'https://apps.apple.com/app/id489509999' }],
  },
  {
    id: 'triodor',
    company: 'Triodor Software',
    start: '2012-08',
    end: '2015-09',
    place: null,
    compact: false,
    leadFrom: 'summary',
    featured: true,
    tech: ['Qt', 'QML', 'Objective-C++', 'Java / JNI', 'Objective-C', 'Shell scripts'],
    links: [],
  },
  {
    id: 'amvg',
    company: 'AMVG',
    start: '2011-04',
    end: '2012-07',
    place: null,
    compact: true,
    leadFrom: 'summary',
    tech: ['Objective-C', 'Java (Android)'],
    links: [],
  },
  {
    id: 'spexco',
    company: 'Spexco',
    start: '2011-02',
    end: '2011-04',
    place: null,
    compact: true,
    leadFrom: 'summary',
    tech: [],
    links: [],
  },
]

type Copy = Record<ExperienceId, ExperienceCopy>

const en: Copy = {
  independent: {
    role: 'Independent Flutter Developer',
    summary:
      'Self-employed Flutter engineering. The public repositories on this site are my personal portfolio and open-source work; any client work is confidential and not shown.',
    highlights: [
      'I kept shared business rules in Dart and used native Swift and Kotlin for biometrics and secure credential storage.',
      'Feature-based Flutter modules with Clean Architecture, BLoC / Cubit, repositories and dependency injection.',
      'Integrated device permission handling through platform channels.',
      'JWT sessions with token refresh, offline caching, validated forms and reusable Dio networking.',
      'Firebase Analytics, Crashlytics and FCM, deep links with GoRouter, and automated tests with GitHub Actions checks.',
    ],
  },
  realtyme: {
    role: 'Senior iOS Developer',
    summary:
      'Maintained and extended the RealTyme iOS app and its shared frameworks for secure communication.',
    highlights: [
      'Implemented features and fixed defects across WebRTC audio / video, real-time synchronization and offline access.',
      'Implemented end-to-end encryption for application data and media files.',
      'I added automatic retries on app relaunch and showed users the outcome of failed operations.',
      'Contributed automated tests, CI/CD and peer reviews with product and engineering partners.',
    ],
  },
  inventiv: {
    role: 'Lead iOS & Flutter Developer',
    summary:
      'I built Flutter prototypes to compare code reuse and maintenance with native delivery. The team kept separate native iOS and Android apps over concerns about production readiness.',
    highlights: [
      'I proposed keeping API versions available in parallel during transitions so a forced app update wouldn’t interrupt checkout.',
      'I led iOS development for MultiPay, GastroPay and Buddy Performance and trained iOS and Android developers in Flutter.',
      'Built and published the MultiPay iOS SDK through CocoaPods, with Markdown integration documentation.',
      'Automated MultiPay and GastroPay builds and releases with Fastlane, Ruby / shell scripts, Azure DevOps and GitHub Actions.',
    ],
  },
  ericsson: {
    role: 'Lead iOS Developer',
    summary:
      'I built Turkcell’s Mailim (Yaani Mail) from scratch with design and engineering teams, using one offline-first codebase for iPhone and iPad.',
    highlights: [
      'Worked with design and software teams on architecture, API contracts and UI / UX in a Scrum workflow.',
      'Used Swift 5, Objective-C, Realm and CocoaPods.',
    ],
  },
  triodor: {
    role: 'Senior iOS Developer',
    summary:
      'Cross-platform and native mobile work, including Qt/QML apps and more than ten native iOS apps.',
    lead: "Built Qt/QML cross-platform apps (ConnectTier, UptimeKing, Roadbook) with Objective-C++ integrations on iOS and Java / JNI integrations on Android.",
    highlights: [
      'Built 10+ native iOS apps for Lely Industries, including System, Cow, SystemToday and FarmVisit.',
      'Automated builds and localization with shell scripts; shipped Speeleiland with separate iPhone and iPad interfaces from one codebase.',
    ],
  },
  intertech: {
    role: 'Mobile iOS Software Developer',
    summary:
      'Built and maintained banking and payment apps including DenizPos, fastPay and Deniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'Mobile Software Developer',
    summary:
      'Professional native Java Android and iOS work: Carrefour apps for iOS and Android, Turkcell TV Plus for iPhone and iPad, and the Hürriyet Emlak iPhone app as sole developer.',
    highlights: [],
  },
  spexco: {
    role: 'iOS Developer',
    summary: 'Built TRT Radyo Kaşif for iPhone and iPad.',
    highlights: [],
  },
}

const tr: Copy = {
  independent: {
    role: 'Bağımsız Flutter Geliştirici',
    summary:
      'Serbest çalışan Flutter mühendisliği. Bu sitedeki herkese açık depolar kişisel portfolyo ve açık kaynak çalışmalarımdır; müşteri işleri gizlidir ve gösterilmez.',
    highlights: [
      'Ortak iş kurallarını Dart’ta tuttum. Biyometri ve kimlik bilgilerinin güvenli saklanması için platforma özgü Swift ve Kotlin kodu kullandım.',
      'Clean Architecture, BLoC / Cubit, repository ve bağımlılık enjeksiyonu ile özellik tabanlı Flutter modülleri.',
      'Cihaz izinlerini platform kanalları üzerinden yönettim.',
      'Token yenilemeli JWT oturumları, çevrimdışı önbellek, doğrulamalı formlar ve yeniden kullanılabilir Dio ağ katmanı.',
      'Firebase Analytics, Crashlytics ve FCM, GoRouter ile derin bağlantılar, GitHub Actions kontrolleriyle otomatik testler.',
    ],
  },
  realtyme: {
    role: 'Kıdemli iOS Geliştirici',
    summary:
      'Güvenli iletişim için RealTyme iOS uygulamasını ve paylaşılan framework’lerini geliştirdim ve sürdürdüm.',
    highlights: [
      'WebRTC ses / video, gerçek zamanlı senkronizasyon ve çevrimdışı erişim alanlarında özellik geliştirdim, hata giderdim.',
      'Uygulama verileri ve medya dosyaları için uçtan uca şifrelemeyi uyguladım.',
      'Uygulama yeniden açıldığında başarısız işlemleri otomatik olarak yeniden denemeyi ve sonucu kullanıcıya göstermeyi sağladım.',
      'Ürün ve mühendislik ortaklarıyla otomatik testlere, CI/CD’ye ve kod incelemelerine katkıda bulundum.',
    ],
  },
  inventiv: {
    role: 'Lider iOS ve Flutter Geliştirici',
    summary:
      'Kod paylaşımı ve bakım açısından Flutter’ı native geliştirmeyle karşılaştırmak için prototipler hazırladım. Ekip, Flutter’ın üretime hazır olup olmadığına dair kaygılar nedeniyle ayrı native iOS ve Android uygulamalarını korudu.',
    highlights: [
      'Zorunlu uygulama güncellemelerinin ödeme akışını kesintiye uğratmaması için geçiş dönemlerinde API sürümlerini eşzamanlı olarak açık tutmayı önerdim.',
      'MultiPay, GastroPay ve Buddy Performance’ın iOS geliştirmesine liderlik ettim. iOS ve Android geliştiricilerine Flutter eğitimi verdim.',
      'MultiPay iOS SDK’sını geliştirip CocoaPods üzerinden yayımladım; Markdown entegrasyon dokümantasyonu yazdım.',
      'MultiPay ve GastroPay derleme ve yayın süreçlerini Fastlane, Ruby / shell betikleri, Azure DevOps ve GitHub Actions ile otomatikleştirdim.',
    ],
  },
  ericsson: {
    role: 'Lider iOS Geliştirici',
    summary:
      'Turkcell’in Mailim (Yaani Mail) uygulamasını tasarım ve yazılım ekipleriyle sıfırdan geliştirdim. iPhone ve iPad için tek, çevrimdışı öncelikli bir kod tabanı kullandım.',
    highlights: [
      'Scrum akışında tasarım ve yazılım ekipleriyle mimari, API sözleşmeleri ve UI / UX üzerinde çalıştım.',
      'Swift 5, Objective-C, Realm ve CocoaPods kullandım.',
    ],
  },
  triodor: {
    role: 'Kıdemli iOS Geliştirici',
    summary:
      'Qt/QML uygulamaları ve ondan fazla native iOS uygulaması dahil çapraz platform ve native mobil geliştirme.',
    lead: "ConnectTier, UptimeKing ve Roadbook dahil Qt/QML ile çapraz platform uygulamalar geliştirdim; iOS’ta Objective-C++, Android’de Java / JNI entegrasyonları yaptım.",
    highlights: [
      'Lely Industries için System, Cow, SystemToday ve FarmVisit dahil 10’dan fazla native iOS uygulaması geliştirdim.',
      'Derleme ve yerelleştirmeyi shell betikleriyle otomatikleştirdim; Speeleiland’ı tek kod tabanından ayrı iPhone ve iPad arayüzleriyle yayımladım.',
    ],
  },
  intertech: {
    role: 'Mobil iOS Yazılım Geliştirici',
    summary:
      'DenizPos, fastPay ve Deniz’e Çek Gönder dahil bankacılık ve ödeme uygulamalarını geliştirdim ve sürdürdüm.',
    highlights: [],
  },
  amvg: {
    role: 'Mobil Yazılım Geliştirici',
    summary:
      'Profesyonel native Java Android ve iOS çalışması: iOS ve Android için Carrefour uygulamaları, iPhone ve iPad için Turkcell TV Plus, tek geliştirici olarak Hürriyet Emlak iPhone uygulaması.',
    highlights: [],
  },
  spexco: {
    role: 'iOS Geliştirici',
    summary: 'iPhone ve iPad için TRT Radyo Kaşif’i geliştirdim.',
    highlights: [],
  },
}

const fr: Copy = {
  independent: {
    role: 'Développeur Flutter indépendant',
    summary:
      'Ingénierie Flutter en indépendant. Les dépôts publics de ce site sont mon portfolio personnel et mes projets open source ; les éventuelles missions clients sont confidentielles et non présentées.',
    highlights: [
      'J’ai gardé les règles métier communes en Dart et utilisé du code natif en Swift et Kotlin pour la biométrie et le stockage sécurisé des identifiants.',
      'Modules Flutter par fonctionnalité avec Clean Architecture, BLoC / Cubit, dépôts et injection de dépendances.',
      'Gestion des autorisations de l’appareil via les canaux de plateforme.',
      'Sessions JWT avec rafraîchissement de jeton, cache hors ligne, formulaires validés et couche réseau Dio réutilisable.',
      'Firebase Analytics, Crashlytics et FCM, liens profonds avec GoRouter, tests automatisés et contrôles GitHub Actions.',
    ],
  },
  realtyme: {
    role: 'Développeur iOS senior',
    summary:
      'Maintenance et évolution de l’app iOS RealTyme et de ses frameworks partagés pour la communication sécurisée.',
    highlights: [
      'Fonctionnalités et corrections autour de l’audio / vidéo WebRTC, de la synchronisation en temps réel et de l’accès hors ligne.',
      'Chiffrement de bout en bout des données applicatives et des fichiers multimédias.',
      'J’ai ajouté la relance automatique des opérations en échec à la réouverture de l’app et affiché leur résultat aux utilisateurs.',
      'Contribution aux tests automatisés, au CI/CD et aux revues de code avec les équipes produit et ingénierie.',
    ],
  },
  inventiv: {
    role: 'Développeur iOS et Flutter lead',
    summary:
      'J’ai créé des prototypes Flutter pour comparer la réutilisation du code et la maintenance avec une approche native. L’équipe a conservé des apps natives distinctes pour iOS et Android, car la mise en production avec Flutter soulevait encore des réserves.',
    highlights: [
      'J’ai proposé de maintenir plusieurs versions de l’API en parallèle pendant les transitions pour éviter qu’une mise à jour obligatoire de l’app n’interrompe le paiement.',
      'J’ai dirigé le développement iOS de MultiPay, GastroPay et Buddy Performance et formé les développeurs iOS et Android à Flutter.',
      'Création et publication du SDK iOS MultiPay via CocoaPods, avec documentation d’intégration en Markdown.',
      'Automatisation des builds et publications MultiPay et GastroPay avec Fastlane, scripts Ruby / shell, Azure DevOps et GitHub Actions.',
    ],
  },
  ericsson: {
    role: 'Développeur iOS lead',
    summary:
      'J’ai créé Mailim (Yaani Mail) pour Turkcell avec les équipes de design et de développement. Une seule base de code pour iPhone et iPad permettait à l’app de fonctionner hors ligne.',
    highlights: [
      'Travail avec les équipes design et logicielles sur l’architecture, les contrats d’API et l’UI / UX, en Scrum.',
      'Swift 5, Objective-C, Realm et CocoaPods.',
    ],
  },
  triodor: {
    role: 'Développeur iOS senior',
    summary:
      'Développement mobile multiplateforme et natif, dont des apps Qt/QML et plus de dix apps iOS natives.',
    lead: "Apps multiplateformes Qt/QML (ConnectTier, UptimeKing, Roadbook) avec intégrations Objective-C++ sur iOS et Java / JNI sur Android.",
    highlights: [
      'Plus de 10 apps iOS natives pour Lely Industries, dont System, Cow, SystemToday et FarmVisit.',
      'Builds et localisation automatisés par scripts shell ; Speeleiland livré avec des interfaces iPhone et iPad distinctes depuis une seule base de code.',
    ],
  },
  intertech: {
    role: 'Développeur logiciel mobile iOS',
    summary:
      'Développement et maintenance d’apps bancaires et de paiement, dont DenizPos, fastPay et Deniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'Développeur logiciel mobile',
    summary:
      'Expérience professionnelle native Java Android et iOS : apps Carrefour iOS et Android, Turkcell TV Plus pour iPhone et iPad, et app iPhone Hürriyet Emlak en tant que seul développeur.',
    highlights: [],
  },
  spexco: {
    role: 'Développeur iOS',
    summary: 'Création de TRT Radyo Kaşif pour iPhone et iPad.',
    highlights: [],
  },
}

const es: Copy = {
  independent: {
    role: 'Desarrollador Flutter independiente',
    summary:
      'Ingeniería Flutter por cuenta propia. Los repositorios públicos de este sitio son mi portafolio personal y mi trabajo open source; el trabajo para clientes, si lo hay, es confidencial y no se muestra.',
    highlights: [
      'Mantuve las reglas de negocio compartidas en Dart y usé código nativo en Swift y Kotlin para la biometría y el almacenamiento seguro de credenciales.',
      'Módulos Flutter por funcionalidad con Clean Architecture, BLoC / Cubit, repositorios e inyección de dependencias.',
      'Integré la gestión de permisos del dispositivo mediante canales de plataforma.',
      'Sesiones JWT con renovación de token, caché sin conexión, formularios validados y capa de red Dio reutilizable.',
      'Firebase Analytics, Crashlytics y FCM, enlaces profundos con GoRouter, pruebas automatizadas y comprobaciones con GitHub Actions.',
    ],
  },
  realtyme: {
    role: 'Desarrollador iOS sénior',
    summary:
      'Mantuve y amplié la app iOS de RealTyme y sus frameworks compartidos para comunicación segura.',
    highlights: [
      'Implementé funciones y corregí errores en audio / vídeo WebRTC, sincronización en tiempo real y acceso sin conexión.',
      'Implementé cifrado de extremo a extremo para datos y archivos multimedia.',
      'Añadí reintentos automáticos al volver a abrir la app y mostré a los usuarios el resultado de las operaciones fallidas.',
      'Contribuí con pruebas automatizadas, CI/CD y revisiones de código junto a producto e ingeniería.',
    ],
  },
  inventiv: {
    role: 'Desarrollador líder de iOS y Flutter',
    summary:
      'Creé prototipos con Flutter para comparar la reutilización de código y el mantenimiento con el desarrollo nativo. El equipo mantuvo apps nativas separadas para iOS y Android por dudas sobre la preparación de Flutter para producción.',
    highlights: [
      'Propuse mantener versiones de la API en paralelo durante las transiciones para que una actualización obligatoria de la app no interrumpiera el pago.',
      'Lideré el desarrollo iOS de MultiPay, GastroPay y Buddy Performance y formé a desarrolladores de iOS y Android en Flutter.',
      'Construí y publiqué el SDK iOS de MultiPay con CocoaPods, con documentación de integración en Markdown.',
      'Automaticé compilaciones y lanzamientos de MultiPay y GastroPay con Fastlane, scripts Ruby / shell, Azure DevOps y GitHub Actions.',
    ],
  },
  ericsson: {
    role: 'Desarrollador líder de iOS',
    summary:
      'Creé Mailim (Yaani Mail) de Turkcell desde cero con los equipos de diseño e ingeniería. Usé una sola base de código con funcionamiento sin conexión como prioridad para iPhone y iPad.',
    highlights: [
      'Trabajé con equipos de diseño y software en arquitectura, contratos de API y UI / UX con Scrum.',
      'Usé Swift 5, Objective-C, Realm y CocoaPods.',
    ],
  },
  triodor: {
    role: 'Desarrollador iOS sénior',
    summary:
      'Desarrollo móvil multiplataforma y nativo, incluidas apps Qt/QML y más de diez apps iOS nativas.',
    lead: "Apps multiplataforma Qt/QML (ConnectTier, UptimeKing, Roadbook) con integraciones Objective-C++ en iOS y Java / JNI en Android.",
    highlights: [
      'Más de 10 apps iOS nativas para Lely Industries, entre ellas System, Cow, SystemToday y FarmVisit.',
      'Compilaciones y localización automatizadas con scripts shell; Speeleiland con interfaces separadas de iPhone y iPad desde una sola base de código.',
    ],
  },
  intertech: {
    role: 'Desarrollador de software móvil iOS',
    summary:
      'Desarrollo y mantenimiento de apps bancarias y de pagos, como DenizPos, fastPay y Deniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'Desarrollador de software móvil',
    summary:
      'Experiencia profesional nativa en Java Android e iOS: apps de Carrefour para iOS y Android, Turkcell TV Plus para iPhone y iPad, y la app iPhone de Hürriyet Emlak como único desarrollador.',
    highlights: [],
  },
  spexco: {
    role: 'Desarrollador iOS',
    summary: 'Desarrollé TRT Radyo Kaşif para iPhone y iPad.',
    highlights: [],
  },
}

const de: Copy = {
  independent: {
    role: 'Freiberuflicher Flutter-Entwickler',
    summary:
      'Selbstständige Flutter-Entwicklung. Die öffentlichen Repositories auf dieser Seite sind mein persönliches Portfolio und Open-Source-Arbeit; Kundenprojekte sind vertraulich und werden nicht gezeigt.',
    highlights: [
      'Gemeinsame Geschäftsregeln blieben in Dart. Für Biometrie und die sichere Speicherung von Zugangsdaten nutzte ich nativen Swift- und Kotlin-Code.',
      'Feature-basierte Flutter-Module mit Clean Architecture, BLoC / Cubit, Repositories und Dependency Injection.',
      'Geräteberechtigungen über Platform Channels eingebunden.',
      'JWT-Sitzungen mit Token-Refresh, Offline-Cache, validierte Formulare und wiederverwendbare Dio-Netzwerkschicht.',
      'Firebase Analytics, Crashlytics und FCM, Deep Links mit GoRouter, automatisierte Tests und GitHub-Actions-Prüfungen.',
    ],
  },
  realtyme: {
    role: 'Senior iOS-Entwickler',
    summary:
      'Wartung und Erweiterung der RealTyme-iOS-App und ihrer gemeinsamen Frameworks für sichere Kommunikation.',
    highlights: [
      'Features und Fehlerbehebungen rund um WebRTC-Audio / -Video, Echtzeit-Synchronisation und Offline-Zugriff.',
      'Ende-zu-Ende-Verschlüsselung für Anwendungsdaten und Mediendateien.',
      'Ich ließ fehlgeschlagene Vorgänge beim Neustart der App automatisch wiederholen und machte das Ergebnis für Nutzer sichtbar.',
      'Beitrag zu automatisierten Tests, CI/CD und Code-Reviews mit Produkt- und Engineering-Partnern.',
    ],
  },
  inventiv: {
    role: 'Lead iOS- & Flutter-Entwickler',
    summary:
      'Mit Flutter-Prototypen verglich ich Code-Wiederverwendung und Wartungsaufwand mit der nativen Entwicklung. Wegen Bedenken zur Produktionsreife behielt das Team separate native Apps für iOS und Android bei.',
    highlights: [
      'Ich schlug vor, API-Versionen während der Umstellung parallel verfügbar zu halten, damit ein erzwungenes App-Update den Bezahlvorgang nicht unterbricht.',
      'Ich leitete die iOS-Entwicklung für MultiPay, GastroPay und Buddy Performance und schulte iOS- und Android-Entwickler in Flutter.',
      'MultiPay-iOS-SDK entwickelt und über CocoaPods veröffentlicht, mit Integrationsdokumentation in Markdown.',
      'Builds und Releases von MultiPay und GastroPay mit Fastlane, Ruby- / Shell-Skripten, Azure DevOps und GitHub Actions automatisiert.',
    ],
  },
  ericsson: {
    role: 'Lead iOS-Entwickler',
    summary:
      'Mit den Design- und Entwicklungsteams baute ich Turkcells Mailim (Yaani Mail) von Grund auf. iPhone und iPad nutzten dieselbe Offline-First-Codebasis.',
    highlights: [
      'Zusammenarbeit mit Design- und Softwareteams zu Architektur, API-Verträgen und UI / UX im Scrum-Prozess.',
      'Swift 5, Objective-C, Realm und CocoaPods.',
    ],
  },
  triodor: {
    role: 'Senior iOS-Entwickler',
    summary:
      'Plattformübergreifende und native mobile Entwicklung, darunter Qt/QML-Apps und über zehn native iOS-Apps.',
    lead: "Qt/QML-Cross-Platform-Apps (ConnectTier, UptimeKing, Roadbook) mit Objective-C++-Integration auf iOS und Java / JNI auf Android.",
    highlights: [
      'Über 10 native iOS-Apps für Lely Industries, darunter System, Cow, SystemToday und FarmVisit.',
      'Builds und Lokalisierung per Shell-Skripten automatisiert; Speeleiland mit getrennten iPhone- und iPad-Oberflächen aus einer Codebasis.',
    ],
  },
  intertech: {
    role: 'Mobile-iOS-Softwareentwickler',
    summary:
      'Entwicklung und Wartung von Banking- und Zahlungs-Apps, darunter DenizPos, fastPay und Deniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'Mobile-Softwareentwickler',
    summary:
      'Berufliche native Java-Android- und iOS-Erfahrung: Carrefour-Apps für iOS und Android, Turkcell TV Plus für iPhone und iPad sowie die Hürriyet-Emlak-iPhone-App als alleiniger Entwickler.',
    highlights: [],
  },
  spexco: {
    role: 'iOS-Entwickler',
    summary: 'TRT Radyo Kaşif für iPhone und iPad entwickelt.',
    highlights: [],
  },
}

const it: Copy = {
  independent: {
    role: 'Sviluppatore Flutter freelance',
    summary:
      'Ingegneria Flutter in proprio. I repository pubblici di questo sito sono il mio portfolio personale e il mio lavoro open source; l’eventuale lavoro per clienti è riservato e non viene mostrato.',
    highlights: [
      'Ho mantenuto in Dart le regole di business condivise e ho usato codice nativo in Swift e Kotlin per la biometria e l’archiviazione sicura delle credenziali.',
      'Moduli Flutter per funzionalità con Clean Architecture, BLoC / Cubit, repository e dependency injection.',
      'Ho gestito i permessi del dispositivo tramite i canali di piattaforma.',
      'Sessioni JWT con rinnovo del token, cache offline, form validati e livello di rete Dio riutilizzabile.',
      'Firebase Analytics, Crashlytics e FCM, deep link con GoRouter, test automatici e controlli con GitHub Actions.',
    ],
  },
  realtyme: {
    role: 'Sviluppatore iOS senior',
    summary:
      'Manutenzione ed evoluzione dell’app iOS RealTyme e dei suoi framework condivisi per la comunicazione sicura.',
    highlights: [
      'Funzionalità e correzioni su audio / video WebRTC, sincronizzazione in tempo reale e accesso offline.',
      'Crittografia end-to-end per dati applicativi e file multimediali.',
      'Ho aggiunto tentativi automatici per le operazioni fallite al riavvio dell’app e ne ho mostrato l’esito agli utenti.',
      'Contributo a test automatici, CI/CD e code review con prodotto e ingegneria.',
    ],
  },
  inventiv: {
    role: 'Lead iOS e Flutter Developer',
    summary:
      'Ho realizzato prototipi Flutter per confrontare il riuso del codice e la manutenzione con lo sviluppo nativo. Il team ha mantenuto app native separate per iOS e Android per dubbi sulla maturità di Flutter per la produzione.',
    highlights: [
      'Ho proposto di mantenere attive più versioni dell’API durante le transizioni, così che un aggiornamento obbligatorio dell’app non interrompesse il pagamento.',
      'Ho guidato lo sviluppo iOS di MultiPay, GastroPay e Buddy Performance e formato gli sviluppatori iOS e Android su Flutter.',
      'Sviluppo e pubblicazione dell’SDK iOS di MultiPay tramite CocoaPods, con documentazione di integrazione in Markdown.',
      'Automazione di build e rilasci di MultiPay e GastroPay con Fastlane, script Ruby / shell, Azure DevOps e GitHub Actions.',
    ],
  },
  ericsson: {
    role: 'Lead iOS Developer',
    summary:
      'Ho sviluppato Mailim (Yaani Mail) di Turkcell da zero con i team di design e ingegneria, usando un’unica base di codice offline-first per iPhone e iPad.',
    highlights: [
      'Collaborazione con i team di design e software su architettura, contratti API e UI / UX in Scrum.',
      'Swift 5, Objective-C, Realm e CocoaPods.',
    ],
  },
  triodor: {
    role: 'Sviluppatore iOS senior',
    summary:
      'Sviluppo mobile multipiattaforma e nativo, incluse app Qt/QML e oltre dieci app iOS native.',
    lead: "App multipiattaforma Qt/QML (ConnectTier, UptimeKing, Roadbook) con integrazioni Objective-C++ su iOS e Java / JNI su Android.",
    highlights: [
      'Oltre 10 app iOS native per Lely Industries, tra cui System, Cow, SystemToday e FarmVisit.',
      'Build e localizzazione automatizzate con script shell; Speeleiland con interfacce iPhone e iPad distinte da un’unica base di codice.',
    ],
  },
  intertech: {
    role: 'Sviluppatore software mobile iOS',
    summary:
      'Sviluppo e manutenzione di app bancarie e di pagamento, tra cui DenizPos, fastPay e Deniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'Sviluppatore software mobile',
    summary:
      'Esperienza professionale nativa in Java Android e iOS: app Carrefour per iOS e Android, Turkcell TV Plus per iPhone e iPad e l’app iPhone Hürriyet Emlak come unico sviluppatore.',
    highlights: [],
  },
  spexco: {
    role: 'Sviluppatore iOS',
    summary: 'Ho sviluppato TRT Radyo Kaşif per iPhone e iPad.',
    highlights: [],
  },
}

const ar: Copy = {
  independent: {
    role: 'مطوّر Flutter مستقل',
    summary:
      'هندسة Flutter كعمل حر. المستودعات العامة في هذا الموقع هي أعمالي الشخصية ومشاريعي مفتوحة المصدر؛ أما أي عمل للعملاء فهو سري ولا يُعرض.',
    highlights: [
      'أبقيت قواعد العمل المشتركة في Dart، واستخدمت شيفرة أصلية بلُغتي Swift وKotlin للقياسات الحيوية وتخزين بيانات الاعتماد بأمان.',
      'وحدات Flutter قائمة على الميزات مع Clean Architecture وBLoC / Cubit والمستودعات وحقن التبعيات.',
      'ربطت إدارة أذونات الجهاز بالتطبيق عبر قنوات المنصة.',
      'جلسات JWT مع تجديد الرمز وتخزين مؤقت دون اتصال ونماذج مُتحقق منها وطبقة شبكة Dio قابلة لإعادة الاستخدام.',
      'Firebase Analytics وCrashlytics وFCM وروابط عميقة مع GoRouter واختبارات آلية وفحوصات GitHub Actions.',
    ],
  },
  realtyme: {
    role: 'مطوّر iOS أول',
    summary:
      'صيانة وتطوير تطبيق RealTyme لنظام iOS وأطر العمل المشتركة الخاصة بالتواصل الآمن.',
    highlights: [
      'تنفيذ ميزات وإصلاح أخطاء في صوت / فيديو WebRTC والمزامنة الفورية والوصول دون اتصال.',
      'تنفيذ التشفير من طرف إلى طرف لبيانات التطبيق وملفات الوسائط.',
      'أضفت إعادة المحاولة تلقائيًا للعمليات الفاشلة عند تشغيل التطبيق مجددًا، وعرضت نتائجها للمستخدمين.',
      'المساهمة في الاختبارات الآلية وCI/CD ومراجعات الكود مع فرق المنتج والهندسة.',
    ],
  },
  inventiv: {
    role: 'قائد تطوير iOS وFlutter',
    summary:
      'بنيت نماذج أولية باستخدام Flutter لمقارنة إعادة استخدام الشيفرة وصيانتها بالتطوير الأصلي. أبقى الفريق على تطبيقين أصليين منفصلين لـ iOS وAndroid بسبب مخاوف بشأن الجاهزية للإنتاج.',
    highlights: [
      'اقترحت إبقاء إصدارات واجهة API متاحة بالتوازي خلال الانتقال، حتى لا يقطع تحديث إجباري للتطبيق عملية الدفع.',
      'قدت تطوير تطبيقات MultiPay وGastroPay وBuddy Performance لنظام iOS ودرّبت مطوّري iOS وAndroid على Flutter.',
      'بناء ونشر MultiPay iOS SDK عبر CocoaPods مع توثيق للتكامل بصيغة Markdown.',
      'أتمتة بناء وإصدار MultiPay وGastroPay باستخدام Fastlane وسكربتات Ruby / shell وAzure DevOps وGitHub Actions.',
    ],
  },
  ericsson: {
    role: 'قائد تطوير iOS',
    summary:
      'بنيت تطبيق Mailim (Yaani Mail) لشركة Turkcell من الصفر مع فريقي التصميم والهندسة، باستخدام قاعدة شيفرة واحدة لـ iPhone وiPad مصممة للعمل دون اتصال.',
    highlights: [
      'العمل مع فرق التصميم والبرمجيات على البنية وعقود API وUI / UX وفق Scrum.',
      'استخدام Swift 5 وObjective-C وRealm وCocoaPods.',
    ],
  },
  triodor: {
    role: 'مطوّر iOS أول',
    summary:
      'تطوير جوال متعدد المنصات وأصلي، يشمل تطبيقات Qt/QML وأكثر من عشرة تطبيقات iOS أصلية.',
    lead: "تطبيقات Qt/QML متعددة المنصات (ConnectTier وUptimeKing وRoadbook) مع تكامل Objective-C++ على iOS وJava / JNI على Android.",
    highlights: [
      'أكثر من 10 تطبيقات iOS أصلية لشركة Lely Industries منها System وCow وSystemToday وFarmVisit.',
      'أتمتة البناء والتعريب بسكربتات shell؛ وتسليم Speeleiland بواجهتين منفصلتين لـ iPhone وiPad من قاعدة شيفرة واحدة.',
    ],
  },
  intertech: {
    role: 'مطوّر برمجيات iOS للجوال',
    summary:
      'تطوير وصيانة تطبيقات مصرفية ومدفوعات منها DenizPos وfastPay وDeniz’e Çek Gönder.',
    highlights: [],
  },
  amvg: {
    role: 'مطوّر برمجيات الجوال',
    summary:
      'خبرة مهنية أصلية في Java لنظام Android وفي iOS: تطبيقات Carrefour لـ iOS وAndroid، وTurkcell TV Plus لـ iPhone وiPad، وتطبيق Hürriyet Emlak لـ iPhone كمطوّر وحيد.',
    highlights: [],
  },
  spexco: {
    role: 'مطوّر iOS',
    summary: 'طوّرت TRT Radyo Kaşif لـ iPhone وiPad.',
    highlights: [],
  },
}

const ja: Copy = {
  independent: {
    role: 'フリーランス Flutter 開発者',
    summary:
      '個人事業としての Flutter 開発。このサイトの公開リポジトリは個人ポートフォリオとオープンソース活動であり、クライアント案件があれば機密のため掲載していません。',
    highlights: [
      '共通のビジネスルールは Dart にまとめ、生体認証と認証情報の安全な保存には Swift と Kotlin のネイティブコードを使いました。',
      'Clean Architecture、BLoC / Cubit、リポジトリ、依存性注入による機能単位の Flutter モジュール。',
      '端末の権限処理はプラットフォームチャネル経由で実装。',
      'トークン更新付き JWT セッション、オフラインキャッシュ、検証付きフォーム、再利用可能な Dio ネットワーク層。',
      'Firebase Analytics・Crashlytics・FCM、GoRouter によるディープリンク、自動テストと GitHub Actions のチェック。',
    ],
  },
  realtyme: {
    role: 'シニア iOS 開発者',
    summary:
      'セキュアコミュニケーション向け RealTyme iOS アプリと共有フレームワークの保守・拡張。',
    highlights: [
      'WebRTC 音声 / 映像、リアルタイム同期、オフラインアクセスに関する機能実装と不具合修正。',
      'アプリデータとメディアファイルのエンドツーエンド暗号化を実装。',
      'アプリの再起動時に失敗した処理を自動で再試行し、その結果をユーザーに表示するようにしました。',
      'プロダクト・エンジニアリングと連携し、自動テスト、CI/CD、ピアレビューに貢献。',
    ],
  },
  inventiv: {
    role: 'iOS / Flutter リード開発者',
    summary:
      'Flutter の試作を作り、コードの再利用と保守のしやすさをネイティブ開発と比較しました。本番運用への懸念があったため、チームは iOS と Android で別々のネイティブアプリを維持しました。',
    highlights: [
      'アプリの強制アップデートで決済が中断されないよう、移行期間中は新旧の API バージョンを並行して使えるようにする案を提案しました。',
      'MultiPay、GastroPay、Buddy Performance の iOS 開発をリードし、iOS と Android の開発者に Flutter の研修を行いました。',
      'MultiPay iOS SDK を構築し CocoaPods で公開。Markdown の導入ドキュメントも作成。',
      'MultiPay と GastroPay のビルドとリリースを Fastlane、Ruby / シェルスクリプト、Azure DevOps、GitHub Actions で自動化。',
    ],
  },
  ericsson: {
    role: 'iOS リード開発者',
    summary:
      'デザインと開発の両チームと協力し、Turkcell の Mailim（Yaani Mail）をゼロから開発しました。iPhone と iPad はオフラインファーストのコードベースを共有しています。',
    highlights: [
      'Scrum のもとデザイン・ソフトウェアチームと、アーキテクチャ、API 契約、UI / UX に取り組みました。',
      'Swift 5、Objective-C、Realm、CocoaPods を使用。',
    ],
  },
  triodor: {
    role: 'シニア iOS 開発者',
    summary:
      'Qt/QML アプリと 10 以上のネイティブ iOS アプリを含む、クロスプラットフォームとネイティブのモバイル開発。',
    lead: "Qt/QML のクロスプラットフォームアプリ（ConnectTier、UptimeKing、Roadbook）を開発し、iOS では Objective-C++、Android では Java / JNI を統合。",
    highlights: [
      'Lely Industries 向けに System、Cow、SystemToday、FarmVisit など 10 以上のネイティブ iOS アプリを開発。',
      'シェルスクリプトでビルドとローカライズを自動化。1 つのコードベースから iPhone / iPad 別 UI の Speeleiland を提供。',
    ],
  },
  intertech: {
    role: 'モバイル iOS ソフトウェア開発者',
    summary:
      'DenizPos、fastPay、Deniz’e Çek Gönder など銀行・決済アプリの開発と保守。',
    highlights: [],
  },
  amvg: {
    role: 'モバイルソフトウェア開発者',
    summary:
      'ネイティブ Java の Android と iOS の実務経験：iOS / Android の Carrefour アプリ、iPhone / iPad の Turkcell TV Plus、単独開発の Hürriyet Emlak iPhone アプリ。',
    highlights: [],
  },
  spexco: {
    role: 'iOS 開発者',
    summary: 'iPhone / iPad 向け TRT Radyo Kaşif を開発。',
    highlights: [],
  },
}

const zh: Copy = {
  independent: {
    role: '独立 Flutter 开发者',
    summary:
      '个人从业的 Flutter 开发。本站公开仓库为个人作品集与开源项目；如有客户项目，均属保密，不予展示。',
    highlights: [
      '我把共用的业务规则放在 Dart 中，使用原生 Swift 和 Kotlin 代码处理生物识别和凭据的安全存储。',
      '基于 Clean Architecture、BLoC / Cubit、仓库层与依赖注入的功能模块化 Flutter 架构。',
      '通过平台通道接入设备权限管理。',
      '带令牌刷新的 JWT 会话、离线缓存、表单校验与可复用的 Dio 网络层。',
      'Firebase Analytics、Crashlytics 与 FCM，基于 GoRouter 的深度链接，自动化测试与 GitHub Actions 检查。',
    ],
  },
  realtyme: {
    role: '高级 iOS 开发工程师',
    summary: '维护并扩展面向安全通信的 RealTyme iOS 应用及其共享框架。',
    highlights: [
      '围绕 WebRTC 音视频、实时同步与离线访问实现功能并修复缺陷。',
      '为应用数据与媒体文件实现端到端加密。',
      '我让应用在重新启动时自动重试失败的操作，并向用户显示处理结果。',
      '与产品和工程伙伴一起参与自动化测试、CI/CD 与代码评审。',
    ],
  },
  inventiv: {
    role: 'iOS 与 Flutter 技术负责人',
    summary:
      '我用 Flutter 原型对比跨平台与原生开发在代码复用和维护上的差异。出于对生产环境就绪程度的顾虑，团队保留了独立的原生 iOS 和 Android 应用。',
    highlights: [
      '我建议在过渡期并行保留多个 API 版本，避免强制更新应用时中断结账。',
      '我主导了 MultiPay、GastroPay 和 Buddy Performance 的 iOS 开发，并为 iOS 和 Android 开发人员提供 Flutter 培训。',
      '构建并通过 CocoaPods 发布 MultiPay iOS SDK，并编写 Markdown 集成文档。',
      '使用 Fastlane、Ruby / Shell 脚本、Azure DevOps 与 GitHub Actions 自动化 MultiPay 和 GastroPay 的构建与发布。',
    ],
  },
  ericsson: {
    role: 'iOS 技术负责人',
    summary:
      '我与设计和工程团队合作，从零开发了 Turkcell 的 Mailim（Yaani Mail）。iPhone 和 iPad 共用一套离线优先的代码。',
    highlights: [
      '在 Scrum 流程中与设计和软件团队协作，处理架构、API 约定与 UI / UX。',
      '使用 Swift 5、Objective-C、Realm 与 CocoaPods。',
    ],
  },
  triodor: {
    role: '高级 iOS 开发工程师',
    summary: '跨平台与原生移动开发，包括 Qt/QML 应用和十余款原生 iOS 应用。',
    lead: "使用 Qt/QML 构建跨平台应用（ConnectTier、UptimeKing、Roadbook），并在 iOS 上集成 Objective-C++、在 Android 上集成 Java / JNI。",
    highlights: [
      '为 Lely Industries 构建 10 余款原生 iOS 应用，包括 System、Cow、SystemToday 与 FarmVisit。',
      '用 Shell 脚本自动化构建与本地化；基于单一代码库交付 iPhone / iPad 独立界面的 Speeleiland。',
    ],
  },
  intertech: {
    role: '移动 iOS 软件开发工程师',
    summary: '开发并维护银行与支付应用，包括 DenizPos、fastPay 和 Deniz’e Çek Gönder。',
    highlights: [],
  },
  amvg: {
    role: '移动软件开发工程师',
    summary:
      '原生 Java Android 与 iOS 的职业经验：Carrefour 的 iOS / Android 应用、iPhone / iPad 版 Turkcell TV Plus，以及作为唯一开发者完成的 Hürriyet Emlak iPhone 应用。',
    highlights: [],
  },
  spexco: {
    role: 'iOS 开发工程师',
    summary: '开发 iPhone 与 iPad 版 TRT Radyo Kaşif。',
    highlights: [],
  },
}

export const experienceCopy: Record<Locale, Copy> = { en, tr, fr, es, de, it, ar, ja, zh }

export type ExperienceEntry = Omit<ExperienceBase, 'leadFrom'> & {
  role: string
  period: string
  placeLabel: string | null
  /** The single contribution shown in the collapsed view. */
  lead: string
  /** Context paragraph and extra bullets shown behind "Show details". */
  context: string | null
  more: string[]
}

function formatMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-').map(Number)
  const tag = locale === 'ar' ? 'ar-u-nu-latn' : locale
  return new Intl.DateTimeFormat(tag, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)))
}

export function buildExperience(
  locale: Locale,
  labels: { remote: string; istanbul: string },
): ExperienceEntry[] {
  return [...experienceBase]
    .sort((a, b) => b.start.localeCompare(a.start))
    .map(({ leadFrom, ...base }) => {
      const copy = experienceCopy[locale][base.id]
      const lead =
        copy.lead ??
        (leadFrom === 'summary' ? copy.summary : copy.highlights[leadFrom])
      return {
        ...base,
        role: copy.role,
        lead,
        context: copy.summary === lead ? null : copy.summary,
        more: copy.highlights.filter((item) => item !== lead),
        period: `${formatMonth(base.start, locale)} – ${formatMonth(base.end, locale)}`,
        placeLabel: base.place ? labels[base.place] : null,
      }
    })
}
