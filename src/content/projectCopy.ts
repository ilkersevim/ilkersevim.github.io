import type { Locale } from '../i18n/locale'
import type { ProjectId } from './projects'

export type ProjectCopy = {
  title: string
  summary: string
  /** How to reach the showcased screen inside a live demo; empty when not needed. */
  demoPath: string
  imageAlt: string
}

const hatirlaTitle = "HATIRLA · Kâğıttan Hayatlar"

export const projectCopy: Record<Locale, Record<ProjectId, ProjectCopy>> = {
  en: {
    flutter: {
      title: "Flutter Cross-Platform Application",
      summary: "A modular Flutter application demonstrating offline-first data synchronization, native platform integration, scalable state management and automated testing across mobile and desktop platforms. Highlights include an offline social feed, authentication and session management, and responsive, adaptive UI.",
      demoPath: "In the live demo: Feature demos (compass icon) → Social feed demo.",
      imageAlt: "Offline-capable social feed screen of the Flutter application.",
    },
    apple: {
      title: "Apple platforms portfolio",
      summary: "A SwiftUI / SwiftData feed for iOS and iPadOS, plus a macOS demo and local watchOS / tvOS companion demos. Companion snapshots do not sync with a phone.",
      demoPath: '',
      imageAlt: "iPhone feed with bookmark actions.",
    },
    android: {
      title: "Android portfolio · personal project",
      summary: "A Kotlin / Compose app with an offline feed, persistent CRUD and post deep links, built as a personal engineering project.",
      demoPath: '',
      imageAlt: "Android feed with cached posts.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, sole creator and developer. This independent personal project is a free interactive story set around Lake İznik, where choices connect two lifetimes. Play in Turkish or English on mobile or desktop browsers without an account. A full playthrough has 34 choices. The story branches, and the Memories menu lets you revisit earlier choices. Progress saves in the browser so you can continue offline.",
      demoPath: '',
      imageAlt: "HATIRLA title screen with a paper boat on a moonlit lake.",
    },
    react: {
      title: "React website · personal project",
      summary: "This React / TypeScript site: nine languages, theme switching and responsive navigation.",
      demoPath: '',
      imageAlt: "Mobile view of this portfolio website.",
    },
  },
  tr: {
    flutter: {
      title: "Flutter Çapraz Platform Uygulaması",
      summary: "Mobil ve masaüstü platformlarda çevrimdışı öncelikli veri senkronizasyonu, native platform entegrasyonu, ölçeklenebilir durum yönetimi ve otomatik testleri gösteren modüler bir Flutter uygulaması. Öne çıkanlar: çevrimdışı sosyal akış, kimlik doğrulama ve oturum yönetimi, duyarlı ve uyarlanabilir arayüz.",
      demoPath: "Canlı demoda: Feature demos (pusula simgesi) → Social feed demo.",
      imageAlt: "Flutter uygulamasının çevrimdışı çalışabilen sosyal akış ekranı.",
    },
    apple: {
      title: "Apple platformları portfolyosu",
      summary: "iOS ve iPadOS için SwiftUI / SwiftData akışı; macOS demosu ve yerel watchOS / tvOS companion demoları. Companion anlık görüntüleri telefonla senkronize olmaz.",
      demoPath: '',
      imageAlt: "Bookmark işlemleriyle iPhone akışı.",
    },
    android: {
      title: "Android portfolyosu · kişisel proje",
      summary: "Çevrimdışı akış, kalıcı CRUD ve gönderi deep link’leri içeren Kotlin / Compose uygulaması; kişisel mühendislik projesi.",
      demoPath: '',
      imageAlt: "Önbellekteki gönderilerle Android akışı.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, tek yaratıcı ve geliştirici. Bu kişisel ve bağımsız proje, İznik Gölü çevresinde geçen ve seçimlerin iki ömrü birbirine bağladığı ücretsiz bir interaktif hikâye oyunu. Mobil ve masaüstü tarayıcılarda, hesap açmadan Türkçe veya İngilizce oynanabilir. Bir tam tur 34 seçim içerir. Dallanan hikâyede Anılar menüsünden önceki seçimlere dönebilirsin. İlerleme tarayıcıya kaydedilir ve çevrimdışı devam edebilirsin.",
      demoPath: '',
      imageAlt: "HATIRLA’nın açılış ekranı. Ay ışığında gölde bir kâğıt kayık.",
    },
    react: {
      title: "React web sitesi · kişisel proje",
      summary: "Bu React / TypeScript sitesi: dokuz dil, tema seçimi ve farklı ekranlara uyarlanan gezinme.",
      demoPath: '',
      imageAlt: "Bu portfolyo web sitesinin mobil görünümü.",
    },
  },
  fr: {
    flutter: {
      title: "Application multiplateforme Flutter",
      summary: "Application Flutter modulaire démontrant la synchronisation de données offline-first, l’intégration de plateformes natives, une gestion d’état évolutive et des tests automatisés sur mobile et desktop. Points clés : fil social hors ligne, authentification et gestion de session, interface responsive et adaptative.",
      demoPath: "Dans la démo en ligne : Feature demos (icône boussole) → Social feed demo.",
      imageAlt: "Écran du fil social hors ligne de l’application Flutter.",
    },
    apple: {
      title: "Portfolio plateformes Apple",
      summary: "Fil SwiftUI / SwiftData pour iOS et iPadOS, démo macOS et démos compagnons locales watchOS / tvOS. Leurs instantanés ne sont pas synchronisés avec un téléphone.",
      demoPath: '',
      imageAlt: "Fil iPhone avec favoris.",
    },
    android: {
      title: "Portfolio Android · projet personnel",
      summary: "App Kotlin / Compose personnelle : fil hors ligne, CRUD persistant et liens profonds vers les publications.",
      demoPath: '',
      imageAlt: "Fil Android et publications en cache.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, seul créateur et développeur. Ce projet personnel indépendant est un récit interactif gratuit situé autour du lac d’İznik, où les choix relient deux vies. Jouez en turc ou en anglais, sans compte, dans un navigateur sur mobile ou ordinateur. Une partie complète compte 34 choix. Le récit se ramifie et le menu Souvenirs permet de revenir aux choix précédents. La progression est enregistrée dans le navigateur et vous pouvez reprendre hors ligne.",
      demoPath: '',
      imageAlt: "Écran titre de HATIRLA avec un bateau en papier sur un lac au clair de lune.",
    },
    react: {
      title: "Site React · projet personnel",
      summary: "Ce site React / TypeScript : neuf langues, thèmes et navigation responsive.",
      demoPath: '',
      imageAlt: "Vue mobile de ce site de portfolio.",
    },
  },
  es: {
    flutter: {
      title: "Aplicación multiplataforma Flutter",
      summary: "Aplicación Flutter modular que demuestra sincronización de datos offline-first, integración con plataformas nativas, gestión de estado escalable y pruebas automatizadas en móvil y escritorio. Incluye un feed social sin conexión, autenticación y gestión de sesión, e interfaz responsive y adaptable.",
      demoPath: "En la demo en vivo: Feature demos (icono de brújula) → Social feed demo.",
      imageAlt: "Pantalla del feed social sin conexión de la aplicación Flutter.",
    },
    apple: {
      title: "Portfolio de plataformas Apple",
      summary: "Feed SwiftUI / SwiftData para iOS y iPadOS, demo macOS y demos locales de watchOS / tvOS. Sus instantáneas no se sincronizan con un teléfono.",
      demoPath: '',
      imageAlt: "Feed de iPhone con marcadores.",
    },
    android: {
      title: "Portfolio Android · proyecto personal",
      summary: "App personal Kotlin / Compose: feed sin conexión, CRUD persistente y enlaces profundos a publicaciones.",
      demoPath: '',
      imageAlt: "Feed Android con publicaciones en caché.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, único creador y desarrollador. Este proyecto personal e independiente es una historia interactiva gratuita ambientada en torno al lago de İznik, donde las decisiones conectan dos vidas. Juega en turco o inglés desde el navegador del móvil o del ordenador, sin cuenta. Una partida completa incluye 34 decisiones. La historia se ramifica y el menú Recuerdos permite volver a decisiones anteriores. El progreso se guarda en el navegador y puedes continuar sin conexión.",
      demoPath: '',
      imageAlt: "Pantalla de inicio de HATIRLA con un barco de papel en un lago iluminado por la luna.",
    },
    react: {
      title: "Sitio React · proyecto personal",
      summary: "Este sitio React / TypeScript: nueve idiomas, temas y navegación adaptable.",
      demoPath: '',
      imageAlt: "Vista móvil de este sitio de portafolio.",
    },
  },
  de: {
    flutter: {
      title: "Plattformübergreifende Flutter-Anwendung",
      summary: "Modulare Flutter-Anwendung, die Offline-First-Datensynchronisation, native Plattformintegration, skalierbares State-Management und automatisierte Tests auf Mobile- und Desktop-Plattformen zeigt. Highlights: Offline-Social-Feed, Authentifizierung und Sitzungsverwaltung sowie responsives, adaptives UI.",
      demoPath: "In der Live-Demo: Feature demos (Kompass-Symbol) → Social feed demo.",
      imageAlt: "Offline-fähiger Social-Feed der Flutter-Anwendung.",
    },
    apple: {
      title: "Apple-Plattformen-Portfolio",
      summary: "SwiftUI-/SwiftData-Feed für iOS und iPadOS, macOS-Demo und lokale watchOS-/tvOS-Begleitdemos. Deren Snapshots werden nicht mit einem Telefon synchronisiert.",
      demoPath: '',
      imageAlt: "iPhone-Feed mit Lesezeichen.",
    },
    android: {
      title: "Android-Portfolio · persönliches Projekt",
      summary: "Persönliche Kotlin-/Compose-App: Offline-Feed, persistentes CRUD und Deep Links zu Beiträgen.",
      demoPath: '',
      imageAlt: "Android-Feed mit zwischengespeicherten Beiträgen.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, alleiniger Schöpfer und Entwickler. Dieses unabhängige persönliche Projekt erzählt kostenlos eine interaktive Geschichte rund um den İznik-See, in der Entscheidungen zwei Leben verbinden. Das Spiel läuft auf Türkisch oder Englisch im mobilen Browser oder am Desktop und braucht kein Konto. Ein vollständiger Durchlauf umfasst 34 Entscheidungen. Die Handlung verzweigt sich, und im Menü Erinnerungen kannst du frühere Entscheidungen erneut treffen. Der Browser speichert den Fortschritt, sodass du offline weiterspielen kannst.",
      demoPath: '',
      imageAlt: "Titelbildschirm von HATIRLA mit einem Papierboot auf einem See im Mondlicht.",
    },
    react: {
      title: "React-Website · persönliches Projekt",
      summary: "Diese React-/TypeScript-Website: neun Sprachen, Themes und responsive Navigation.",
      demoPath: '',
      imageAlt: "Mobile Ansicht dieser Portfolio-Website.",
    },
  },
  it: {
    flutter: {
      title: "Applicazione multipiattaforma Flutter",
      summary: "Applicazione Flutter modulare che dimostra sincronizzazione dati offline-first, integrazione con piattaforme native, gestione dello stato scalabile e test automatizzati su piattaforme mobile e desktop. Include un feed social offline, autenticazione e gestione delle sessioni, UI responsive e adattiva.",
      demoPath: "Nella demo live: Feature demos (icona bussola) → Social feed demo.",
      imageAlt: "Schermata del feed social offline dell’applicazione Flutter.",
    },
    apple: {
      title: "Portfolio piattaforme Apple",
      summary: "Feed SwiftUI / SwiftData per iOS e iPadOS, demo macOS e demo companion locali watchOS / tvOS. Le istantanee non si sincronizzano con un telefono.",
      demoPath: '',
      imageAlt: "Feed iPhone con segnalibri.",
    },
    android: {
      title: "Portfolio Android · progetto personale",
      summary: "App personale Kotlin / Compose: feed offline, CRUD persistente e deep link ai post.",
      demoPath: '',
      imageAlt: "Feed Android con post in cache.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim, unico creatore e sviluppatore. Questo progetto personale e indipendente è una storia interattiva gratuita ambientata attorno al lago di İznik, dove le scelte collegano due vite. Puoi giocare in turco o in inglese, senza account, dal browser su dispositivi mobili o computer. Una partita completa comprende 34 scelte. La storia si ramifica e il menu Ricordi permette di tornare alle scelte precedenti. Il browser salva i progressi e puoi continuare offline.",
      demoPath: '',
      imageAlt: "Schermata iniziale di HATIRLA con una barchetta di carta su un lago al chiaro di luna.",
    },
    react: {
      title: "Sito React · progetto personale",
      summary: "Questo sito React / TypeScript: nove lingue, temi e navigazione responsive.",
      demoPath: '',
      imageAlt: "Vista mobile di questo sito portfolio.",
    },
  },
  ar: {
    flutter: {
      title: "تطبيق Flutter متعدد المنصات",
      summary: "تطبيق Flutter معياري يوضح مزامنة البيانات بنهج «دون اتصال أولاً» والتكامل مع المنصات الأصلية وإدارة حالة قابلة للتوسع واختبارات آلية على منصات الجوال وسطح المكتب. يشمل خلاصة اجتماعية تعمل دون اتصال وإدارة المصادقة والجلسات وواجهة متجاوبة ومتكيفة.",
      demoPath: "في العرض المباشر: Feature demos (أيقونة البوصلة) ← Social feed demo.",
      imageAlt: "شاشة الخلاصة الاجتماعية العاملة دون اتصال في تطبيق Flutter.",
    },
    apple: {
      title: "ملف أعمال منصات Apple",
      summary: "موجز SwiftUI / SwiftData على iOS وiPadOS، وعرض macOS وعروض مرافقة محلية على watchOS / tvOS. اللقطات لا تتزامن مع الهاتف.",
      demoPath: '',
      imageAlt: "موجز iPhone مع الإشارات المرجعية.",
    },
    android: {
      title: "ملف أعمال Android · مشروع شخصي",
      summary: "تطبيق Kotlin / Compose شخصي، بموجز دون اتصال وعمليات CRUD دائمة وروابط عميقة للمنشورات.",
      demoPath: '',
      imageAlt: "موجز Android بمنشورات مخزنة مؤقتاً.",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim هو صانع اللعبة ومطوّرها الوحيد. هذا المشروع الشخصي المستقل قصة تفاعلية مجانية تدور حول بحيرة إزنيق، حيث تربط القرارات بين حياتين. يمكنك اللعب بالتركية أو الإنجليزية دون حساب من متصفح الهاتف أو الكمبيوتر. تتضمن الجولة الكاملة 34 خيارًا. تتفرع القصة، ويمكنك الرجوع إلى اختيارات سابقة من قائمة الذكريات. يُحفظ التقدم في المتصفح ويمكنك المتابعة دون اتصال.",
      demoPath: '',
      imageAlt: "شاشة بداية HATIRLA وفيها قارب ورقي يطفو على بحيرة يضيئها القمر.",
    },
    react: {
      title: "موقع React · مشروع شخصي",
      summary: "هذا الموقع بـReact / TypeScript: تسع لغات وسمات وتنقل متجاوب.",
      demoPath: '',
      imageAlt: "عرض الجوال لموقع الملف الشخصي هذا.",
    },
  },
  ja: {
    flutter: {
      title: "Flutter クロスプラットフォームアプリケーション",
      summary: "オフラインファーストのデータ同期、ネイティブプラットフォーム連携、スケーラブルな状態管理、モバイル／デスクトップ横断の自動テストを示すモジュラーな Flutter アプリ。オフライン対応のソーシャルフィード、認証とセッション管理、レスポンシブ／アダプティブ UI が見どころです。",
      demoPath: "ライブデモ：Feature demos（コンパスのアイコン）→ Social feed demo。",
      imageAlt: "Flutter アプリのオフライン対応ソーシャルフィード画面。",
    },
    apple: {
      title: "Apple プラットフォームのポートフォリオ",
      summary: "iOS・iPadOS 向け SwiftUI / SwiftData フィード、macOS デモ、watchOS / tvOS のローカル companion デモ。スナップショットは電話と同期しません。",
      demoPath: '',
      imageAlt: "ブックマーク操作のある iPhone フィード。",
    },
    android: {
      title: "Android ポートフォリオ・個人開発",
      summary: "オフラインフィード、永続 CRUD、投稿へのディープリンクを備えた Kotlin / Compose の個人プロジェクト。",
      demoPath: '',
      imageAlt: "キャッシュ済み投稿を表示する Android フィード。",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim が一人で制作・開発した個人の独立プロジェクトです。イズニク湖の周辺を舞台に、選択が二つの人生を結ぶ無料のインタラクティブストーリーです。アカウントは不要で、スマートフォンやパソコンのブラウザーからトルコ語または英語で遊べます。1回のプレイには34の選択があります。物語は選択で分岐し、思い出メニューから以前の選択に戻れます。進行状況はブラウザーに保存され、オフラインでも続きを遊べます。",
      demoPath: '',
      imageAlt: "月明かりに照らされた湖に紙の舟が浮かぶ、HATIRLAのタイトル画面。",
    },
    react: {
      title: "React サイト・個人開発",
      summary: "この React / TypeScript サイト。9 言語、テーマ切替、レスポンシブなナビゲーション。",
      demoPath: '',
      imageAlt: "このポートフォリオサイトのモバイル表示。",
    },
  },
  zh: {
    flutter: {
      title: "Flutter 跨平台应用",
      summary: "模块化 Flutter 应用，展示离线优先的数据同步、原生平台集成、可扩展的状态管理，以及跨移动与桌面平台的自动化测试。亮点包括离线社交信息流、身份验证与会话管理，以及响应式自适应界面。",
      demoPath: "在线演示中：Feature demos（指南针图标）→ Social feed demo。",
      imageAlt: "Flutter 应用的离线社交信息流界面。",
    },
    apple: {
      title: "Apple 平台作品集",
      summary: "iOS 和 iPadOS 的 SwiftUI / SwiftData 信息流，另含 macOS 演示与本地 watchOS / tvOS 配套演示。配套快照不与手机同步。",
      demoPath: '',
      imageAlt: "含书签操作的 iPhone 信息流。",
    },
    android: {
      title: "Android 作品集 · 个人项目",
      summary: "Kotlin / Compose 个人项目，含离线信息流、持久化 CRUD 和帖子深层链接。",
      demoPath: '',
      imageAlt: "展示缓存帖子的 Android 信息流。",
    },
    hatirla: {
      title: hatirlaTitle,
      summary: "İlker Sevim 是唯一的创作者和开发者。这是一个独立个人项目，一款免费的互动故事游戏。故事发生在伊兹尼克湖周边，玩家的选择将两段人生联系起来。无需注册，可在手机或电脑浏览器上用土耳其语或英语游玩。每次完整游玩包含 34 次选择。故事会随选择分支，你可以通过回忆菜单返回之前的选择。进度保存在浏览器中，支持离线继续。",
      demoPath: '',
      imageAlt: "HATIRLA 的标题画面，一只纸船漂浮在月光下的湖面上。",
    },
    react: {
      title: "React 网站 · 个人项目",
      summary: "本 React / TypeScript 网站：九种语言、主题切换与响应式导航。",
      demoPath: '',
      imageAlt: "本作品集网站的移动端视图。",
    },
  },
}
