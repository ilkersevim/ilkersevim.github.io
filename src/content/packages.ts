import type { Locale } from '../i18n/locale'

export type PackageBase = {
  id: string
  name: string
  github: string
  pubDev: string
}

export type PackageEntry = PackageBase & { problem: string }

/** Verified on GitHub and pub.dev on 2026-12-14; no download counts or scores are shown. */
export const packageBase: PackageBase[] = [
  {
    id: "type_safe_bloc",
    name: "ilkersevim_type_safe_bloc",
    github: "https://github.com/redjadet/ilkersevim_type_safe_bloc",
    pubDev: "https://pub.dev/packages/ilkersevim_type_safe_bloc",
  },
  {
    id: "async_utils",
    name: "ilkersevim_async_utils",
    github: "https://github.com/redjadet/ilkersevim_async_utils",
    pubDev: "https://pub.dev/packages/ilkersevim_async_utils",
  },
  {
    id: "async_lifecycle",
    name: "ilkersevim_async_lifecycle",
    github: "https://github.com/redjadet/ilkersevim_async_lifecycle",
    pubDev: "https://pub.dev/packages/ilkersevim_async_lifecycle",
  },
  {
    id: "json_isolate",
    name: "ilkersevim_json_isolate",
    github: "https://github.com/redjadet/ilkersevim_json_isolate",
    pubDev: "https://pub.dev/packages/ilkersevim_json_isolate",
  },
  {
    id: "safe_parse",
    name: "ilkersevim_safe_parse",
    github: "https://github.com/redjadet/ilkersevim_safe_parse",
    pubDev: "https://pub.dev/packages/ilkersevim_safe_parse",
  },
  {
    id: "retry",
    name: "ilkersevim_retry",
    github: "https://github.com/redjadet/ilkersevim_retry",
    pubDev: "https://pub.dev/packages/ilkersevim_retry",
  },
  {
    id: "disposables",
    name: "ilkersevim_disposables",
    github: "https://github.com/redjadet/ilkersevim_disposables",
    pubDev: "https://pub.dev/packages/ilkersevim_disposables",
  },
  {
    id: "relative_time",
    name: "ilkersevim_relative_time",
    github: "https://github.com/redjadet/ilkersevim_relative_time",
    pubDev: "https://pub.dev/packages/ilkersevim_relative_time",
  },
]

const problems: Record<Locale, string[]> = {
  en: [
    "Cuts flutter_bloc boilerplate with compile-time-safe context access and typed selector, builder, listener and consumer widgets.",
    "Prevents duplicate async work and stale result updates with dependency-free coalescers and request guards.",
    "Avoids double completion and add-after-close errors on StreamControllers with reusable lifecycle helpers.",
    "Keeps Flutter UIs responsive by moving large JSON decoding off the main isolate while decoding small payloads inline.",
    "Converts dynamic, JSON-like values into typed Dart values with predictable null and fallback behavior.",
    "HTTP-client-neutral retries with backoff, jitter, cancellation and injectable delays for deterministic tests.",
    "Prevents leaked subscriptions, timers and controllers by disposing related resources together.",
    "Formats compact chat and feed timestamps such as 3d, 2h, 5m and now with a dependency-free formatter.",
  ],
  tr: [
    "Derleme zamanında güvenli bağlam erişimi ve tipli selector, builder, listener ve consumer widget’larıyla flutter_bloc şablon kodunu azaltır.",
    "Bağımlılıksız birleştiriciler ve istek korumalarıyla yinelenen asenkron işi ve bayat sonuç güncellemelerini önler.",
    "Yeniden kullanılabilir yaşam döngüsü yardımcılarıyla çift tamamlanmayı ve StreamController’da kapanıştan sonra ekleme hatalarını önler.",
    "Büyük JSON çözümlemesini ana isolate’ın dışına taşıyarak Flutter arayüzünü akıcı tutar; küçük yükleri doğrudan çözer.",
    "Dinamik ve JSON benzeri değerleri, öngörülebilir null ve yedek değer davranışıyla tipli Dart değerlerine dönüştürür.",
    "Geri çekilme, jitter, iptal ve deterministik testler için enjekte edilebilir gecikmelerle HTTP istemcisinden bağımsız yeniden denemeler.",
    "İlişkili kaynakları birlikte serbest bırakarak sızan abonelikleri, zamanlayıcıları ve controller’ları önler.",
    "3d, 2h, 5m ve now gibi kısa sohbet ve akış zaman damgalarını bağımlılıksız bir biçimlendiriciyle üretir.",
  ],
  fr: [
    "Réduit le code répétitif de flutter_bloc grâce à un accès au contexte sûr à la compilation et à des widgets selector, builder, listener et consumer typés.",
    "Évite le travail asynchrone en double et les mises à jour de résultats obsolètes avec des coalesceurs et des gardes de requête sans dépendance.",
    "Évite la double complétion et les erreurs d’ajout après fermeture d’un StreamController grâce à des utilitaires de cycle de vie réutilisables.",
    "Garde les interfaces Flutter réactives en déportant les gros décodages JSON hors de l’isolate principal, tout en décodant les petites charges sur place.",
    "Convertit des valeurs dynamiques de type JSON en valeurs Dart typées avec un comportement prévisible pour null et les valeurs par défaut.",
    "Réessais indépendants du client HTTP avec backoff, jitter, annulation et délais injectables pour des tests déterministes.",
    "Évite les abonnements, minuteurs et contrôleurs qui fuient en libérant ensemble les ressources liées.",
    "Formate des horodatages compacts de chat et de fil, comme 3d, 2h, 5m et now, avec un formateur sans dépendance.",
  ],
  es: [
    "Reduce el código repetitivo de flutter_bloc con acceso al contexto seguro en compilación y widgets selector, builder, listener y consumer tipados.",
    "Evita trabajo asíncrono duplicado y actualizaciones de resultados obsoletos con coalescers y guardas de solicitud sin dependencias.",
    "Evita la doble finalización y los errores al añadir a un StreamController cerrado con utilidades de ciclo de vida reutilizables.",
    "Mantiene fluida la UI de Flutter moviendo la decodificación JSON grande fuera del isolate principal y decodificando las cargas pequeñas en línea.",
    "Convierte valores dinámicos tipo JSON en valores Dart tipados con un comportamiento predecible para null y valores de respaldo.",
    "Reintentos independientes del cliente HTTP con backoff, jitter, cancelación y retardos inyectables para pruebas deterministas.",
    "Evita suscripciones, temporizadores y controladores filtrados liberando juntos los recursos relacionados.",
    "Formatea marcas de tiempo compactas de chat y feed, como 3d, 2h, 5m y now, con un formateador sin dependencias.",
  ],
  de: [
    "Reduziert flutter_bloc-Boilerplate durch zur Compile-Zeit sicheren Kontextzugriff und typisierte Selector-, Builder-, Listener- und Consumer-Widgets.",
    "Verhindert doppelte asynchrone Arbeit und veraltete Ergebnis-Updates mit abhängigkeitsfreien Coalescern und Request-Guards.",
    "Vermeidet doppeltes Abschließen und Add-after-close-Fehler bei StreamControllern mit wiederverwendbaren Lifecycle-Helfern.",
    "Hält Flutter-UIs reaktionsfähig, indem großes JSON-Decoding aus dem Haupt-Isolate ausgelagert wird; kleine Payloads werden direkt dekodiert.",
    "Wandelt dynamische, JSON-ähnliche Werte mit vorhersagbarem Null- und Fallback-Verhalten in typisierte Dart-Werte um.",
    "HTTP-client-neutrale Wiederholungen mit Backoff, Jitter, Abbruch und injizierbaren Verzögerungen für deterministische Tests.",
    "Verhindert undichte Subscriptions, Timer und Controller, indem zusammengehörige Ressourcen gemeinsam freigegeben werden.",
    "Formatiert kompakte Chat- und Feed-Zeitstempel wie 3d, 2h, 5m und now mit einem abhängigkeitsfreien Formatter.",
  ],
  it: [
    "Riduce il boilerplate di flutter_bloc con accesso al contesto sicuro in compilazione e widget selector, builder, listener e consumer tipizzati.",
    "Evita lavoro asincrono duplicato e aggiornamenti di risultati obsoleti con coalescer e guard di richiesta senza dipendenze.",
    "Evita il doppio completamento e gli errori di add dopo la chiusura di uno StreamController con helper di lifecycle riutilizzabili.",
    "Mantiene reattiva l’UI Flutter spostando la decodifica di JSON voluminosi fuori dall’isolate principale e decodificando i payload piccoli sul posto.",
    "Converte valori dinamici simili a JSON in valori Dart tipizzati con comportamento prevedibile per null e fallback.",
    "Retry indipendenti dal client HTTP con backoff, jitter, annullamento e ritardi iniettabili per test deterministici.",
    "Evita sottoscrizioni, timer e controller non rilasciati liberando insieme le risorse correlate.",
    "Formatta timestamp compatti per chat e feed, come 3d, 2h, 5m e now, con un formatter senza dipendenze.",
  ],
  ar: [
    "يقلل الشيفرة المتكررة في flutter_bloc عبر وصول آمن إلى السياق أثناء التجميع وودجات selector وbuilder وlistener وconsumer ذات الأنواع المحددة.",
    "يمنع العمل غير المتزامن المكرر وتحديثات النتائج القديمة عبر أدوات دمج وحراس طلبات بلا تبعيات.",
    "يتجنب الإكمال المزدوج وأخطاء الإضافة بعد إغلاق StreamController عبر أدوات مساعدة لدورة الحياة قابلة لإعادة الاستخدام.",
    "يحافظ على استجابة واجهات Flutter بنقل فك ترميز JSON الكبير خارج الـ isolate الرئيسي مع فك الحمولات الصغيرة مباشرة.",
    "يحوّل القيم الديناميكية الشبيهة بـ JSON إلى قيم Dart مكتوبة بسلوك متوقع للقيمة الفارغة والبدائل.",
    "إعادة محاولات محايدة لعميل HTTP مع تراجع أسي وتشويش وإلغاء وتأخيرات قابلة للحقن لاختبارات حتمية.",
    "يمنع تسرب الاشتراكات والمؤقتات والمتحكمات بالتخلص من الموارد المترابطة معًا.",
    "ينسّق الطوابع الزمنية المختصرة للمحادثات والخلاصات مثل 3d و2h و5m وnow بمنسّق بلا تبعيات.",
  ],
  ja: [
    "コンパイル時に安全なコンテキストアクセスと型付きの selector / builder / listener / consumer ウィジェットで、flutter_bloc の定型コードを減らします。",
    "依存なしのコアレサーとリクエストガードで、重複した非同期処理と古い結果による更新を防ぎます。",
    "再利用可能なライフサイクルヘルパーで、二重完了と StreamController のクローズ後 add エラーを防ぎます。",
    "大きな JSON のデコードをメイン isolate の外へ移し、小さなペイロードはその場でデコードして Flutter UI の応答性を保ちます。",
    "動的な JSON 風の値を、null とフォールバックの挙動が予測可能な型付き Dart 値へ変換します。",
    "HTTP クライアントに依存しないリトライ。バックオフ、ジッター、キャンセル、決定的テスト用の遅延注入に対応。",
    "関連リソースをまとめて破棄し、購読・タイマー・コントローラのリークを防ぎます。",
    "3d、2h、5m、now のようなチャット／フィード向けの短いタイムスタンプを、依存なしのフォーマッタで生成します。",
  ],
  zh: [
    "通过编译期安全的上下文访问和带类型的 selector、builder、listener、consumer 组件，减少 flutter_bloc 样板代码。",
    "使用无依赖的合并器和请求守卫，避免重复的异步工作和过期结果更新。",
    "通过可复用的生命周期辅助工具，避免重复完成和 StreamController 关闭后继续 add 的错误。",
    "将大型 JSON 解码移出主 isolate 以保持 Flutter 界面流畅，小型负载则就地解码。",
    "将动态的类 JSON 值转换为带类型的 Dart 值，null 与回退行为可预测。",
    "与 HTTP 客户端无关的重试，支持退避、抖动、取消和可注入延迟，便于确定性测试。",
    "统一释放相关资源，避免订阅、定时器和控制器泄漏。",
    "用无依赖的格式化器生成 3d、2h、5m、now 这类紧凑的聊天与信息流时间戳。",
  ],
}

export function buildPackages(locale: Locale): PackageEntry[] {
  return packageBase.map((base, index) => ({
    ...base,
    problem: problems[locale][index] ?? problems.en[index],
  }))
}
