import type { Locale } from '../i18n/locale'

export type SkillGroup = { id: string; title: string; note: string; items: string[] }

const shared = {
  flutter: ["BLoC", "Cubit", "Riverpod", "Platform Channels"],
  apple: ["Swift", "UIKit", "Objective-C", "Objective-C++", "SwiftUI", "SwiftData"],
  cross: ["Qt", "QML", "Flutter", "Java / JNI", "Swift / Kotlin integration"],
  data: ["WebRTC", "REST", "GraphQL", "SQLite", "Realm", "Firebase", "Supabase", "PostgreSQL"],
  additional: ["C++", "C#", "React", "TypeScript", "Kotlin", "Jetpack Compose"],
}

type Copy = { titles: string[]; notes: [string, string, string, string]; architecture: string[]; quality: string[]; ai: string[] }

const copy: Record<Locale, Copy> = {
  en: {
    titles: ["Flutter & Dart", "Native Apple", "Cross-Platform", "Architecture", "Communication & Data", "Quality & Delivery", "Additional", "AI-Assisted Development"],
    notes: ["Professional work: Swift, UIKit, Objective-C and Objective-C++. SwiftUI, SwiftData and Swift Concurrency come from portfolio projects.", "Firebase: client integrations in Flutter apps. The TypeScript Cloud Functions backend is a personal project, not commercial backend experience.", "I used Kotlin to integrate Android features into Flutter apps through platform channels. My Kotlin and Jetpack Compose demo and my React and TypeScript work are personal projects. I also have foundational knowledge of C++ and C#.", "I configured OpenClaw agents to route analysis and diagnostics tasks in my own development workflow."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency injection", "Modularization"],
    quality: ["Unit tests", "Widget tests", "UI tests", "Integration tests", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code review", "Test generation and verification"],
  },
  tr: {
    titles: ["Flutter ve Dart", "Native Apple", "Çapraz Platform", "Mimari", "İletişim ve Veri", "Kalite ve Teslimat", "Ek Yetkinlikler", "Yapay Zekâ Destekli Geliştirme"],
    notes: ["Profesyonel iş: Swift, UIKit, Objective-C ve Objective-C++. SwiftUI, SwiftData ve Swift Concurrency portfolyo projelerinden gelir.", "Firebase: Flutter uygulamalarındaki istemci entegrasyonları. TypeScript Cloud Functions arka ucu kişisel bir projedir, ticari arka uç deneyimi değildir.", "Flutter uygulamalarında Android özelliklerine platform kanalları üzerinden erişmek için Kotlin kullandım. Kişisel projelerim arasında Kotlin ve Jetpack Compose ile geliştirdiğim Android demosu ve React ile TypeScript kullandığım web uygulamaları var. C++ ve C# konusunda temel bilgiye sahibim.", "Kendi geliştirme iş akışımda analiz ve sorun teşhisi görevlerini yönlendirmek için OpenClaw ajanlarını yapılandırdım."],
    architecture: ["OOP", "SOLID", "MVVM", "Bağımlılık enjeksiyonu", "Modülerleştirme"],
    quality: ["Birim testleri", "Widget testleri", "UI testleri", "Entegrasyon testleri", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Kod incelemesi", "Test üretimi ve doğrulama"],
  },
  fr: {
    titles: ["Flutter et Dart", "Apple natif", "Multiplateforme", "Architecture", "Communication et données", "Qualité et livraison", "Compétences complémentaires", "Développement assisté par l’IA"],
    notes: ["Travail professionnel : Swift, UIKit, Objective-C et Objective-C++. SwiftUI, SwiftData et Swift Concurrency proviennent de projets de portfolio.", "Firebase : intégrations côté client dans des apps Flutter. Le backend Cloud Functions en TypeScript est un projet personnel, pas une expérience backend commerciale.", "J’ai utilisé Kotlin et les canaux de plateforme Flutter pour intégrer des fonctionnalités Android. Mon application de démonstration en Kotlin et Jetpack Compose et mes travaux en React et TypeScript sont des projets personnels. J’ai également des bases en C++ et en C#.", "Dans mon propre processus de développement, j’ai configuré des agents OpenClaw pour orienter les tâches d’analyse et de diagnostic."],
    architecture: ["POO", "SOLID", "MVVM", "Injection de dépendances", "Modularisation"],
    quality: ["Tests unitaires", "Tests de widgets", "Tests d’interface", "Tests d’intégration", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Revue de code", "Génération et vérification de tests"],
  },
  es: {
    titles: ["Flutter y Dart", "Apple nativo", "Multiplataforma", "Arquitectura", "Comunicación y datos", "Calidad y entrega", "Adicionales", "Desarrollo asistido por IA"],
    notes: ["Trabajo profesional: Swift, UIKit, Objective-C y Objective-C++. SwiftUI, SwiftData y Swift Concurrency proceden de proyectos de portafolio.", "Firebase: integraciones de cliente en apps Flutter. El backend de Cloud Functions en TypeScript es un proyecto personal, no experiencia comercial de backend.", "Usé Kotlin para integrar funciones de Android mediante los canales de plataforma de Flutter. Mi demo en Kotlin y Jetpack Compose y mis trabajos en React y TypeScript son proyectos personales. También tengo conocimientos básicos de C++ y C#.", "Configuré agentes de OpenClaw para dirigir tareas de análisis y diagnóstico en mi propio flujo de desarrollo."],
    architecture: ["POO", "SOLID", "MVVM", "Inyección de dependencias", "Modularización"],
    quality: ["Pruebas unitarias", "Pruebas de widgets", "Pruebas de UI", "Pruebas de integración", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Revisión de código", "Generación y verificación de pruebas"],
  },
  de: {
    titles: ["Flutter & Dart", "Natives Apple", "Plattformübergreifend", "Architektur", "Kommunikation & Daten", "Qualität & Delivery", "Zusätzlich", "KI-gestützte Entwicklung"],
    notes: ["Berufliche Arbeit: Swift, UIKit, Objective-C und Objective-C++. SwiftUI, SwiftData und Swift Concurrency stammen aus Portfolio-Projekten.", "Firebase: Client-Integrationen in Flutter-Apps. Das TypeScript-Cloud-Functions-Backend ist ein persönliches Projekt, keine kommerzielle Backend-Erfahrung.", "Mit Kotlin habe ich Android-Funktionen über Flutter Platform Channels eingebunden. Meine Demo mit Kotlin und Jetpack Compose sowie meine Arbeiten mit React und TypeScript sind persönliche Projekte. In C++ und C# habe ich Grundkenntnisse.", "In meinem eigenen Entwicklungsworkflow habe ich OpenClaw-Agenten so konfiguriert, dass sie Analyse- und Diagnoseaufgaben weiterleiten."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency Injection", "Modularisierung"],
    quality: ["Unit-Tests", "Widget-Tests", "UI-Tests", "Integrationstests", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code-Review", "Testgenerierung und -verifikation"],
  },
  it: {
    titles: ["Flutter e Dart", "Apple nativo", "Multipiattaforma", "Architettura", "Comunicazione e dati", "Qualità e delivery", "Aggiuntive", "Sviluppo assistito da IA"],
    notes: ["Lavoro professionale: Swift, UIKit, Objective-C e Objective-C++. SwiftUI, SwiftData e Swift Concurrency provengono da progetti di portfolio.", "Firebase: integrazioni lato client in app Flutter. Il backend Cloud Functions in TypeScript è un progetto personale, non esperienza backend commerciale.", "Ho usato Kotlin per integrare funzionalità Android tramite i canali di piattaforma di Flutter. La demo in Kotlin e Jetpack Compose e i lavori in React e TypeScript sono progetti personali. Ho anche conoscenze di base di C++ e C#.", "Ho configurato gli agenti OpenClaw per instradare le attività di analisi e diagnostica nel mio flusso di sviluppo."],
    architecture: ["OOP", "SOLID", "MVVM", "Dependency injection", "Modularizzazione"],
    quality: ["Test unitari", "Test di widget", "Test UI", "Test di integrazione", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "Code review", "Generazione e verifica dei test"],
  },
  ar: {
    titles: ["Flutter وDart", "Apple الأصلي", "متعدد المنصات", "البنية المعمارية", "الاتصال والبيانات", "الجودة والتسليم", "مهارات إضافية", "التطوير بمساعدة الذكاء الاصطناعي"],
    notes: ["العمل المهني: Swift وUIKit وObjective-C وObjective-C++. أما SwiftUI وSwiftData وSwift Concurrency فمن مشاريع الملف الشخصي.", "Firebase: تكاملات جهة العميل في تطبيقات Flutter. أما خلفية Cloud Functions بـ TypeScript فمشروع شخصي وليست خبرة خلفية تجارية.", "استخدمت Kotlin لدمج ميزات Android في تطبيقات Flutter عبر قنوات المنصة. التطبيق التجريبي الذي طوّرته باستخدام Kotlin وJetpack Compose وأعمال React وTypeScript من مشاريعي الشخصية. لديّ أيضًا معرفة أساسية بلغتي C++ وC#.", "أعددت وكلاء OpenClaw لتوجيه مهام التحليل والتشخيص ضمن سير عملي الخاص في التطوير."],
    architecture: ["OOP", "SOLID", "MVVM", "حقن التبعيات", "التقسيم إلى وحدات"],
    quality: ["اختبارات الوحدة", "اختبارات الودجت", "اختبارات الواجهة", "اختبارات التكامل", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "مراجعة الكود", "توليد الاختبارات والتحقق منها"],
  },
  ja: {
    titles: ["Flutter / Dart", "ネイティブ Apple", "クロスプラットフォーム", "アーキテクチャ", "通信とデータ", "品質とデリバリー", "その他", "AI 支援開発"],
    notes: ["実務：Swift、UIKit、Objective-C、Objective-C++。SwiftUI、SwiftData、Swift Concurrency はポートフォリオ作品によるものです。", "Firebase：Flutter アプリでのクライアント連携。TypeScript の Cloud Functions バックエンドは個人プロジェクトであり、商用のバックエンド経験ではありません。", "Flutter のプラットフォームチャネルを通じて Android の機能を組み込むために Kotlin を使いました。Kotlin と Jetpack Compose によるデモアプリ、React と TypeScript による開発は個人プロジェクトです。C++ と C# の基礎知識もあります。", "自身の開発ワークフローで分析や診断のタスクを振り分けるために、OpenClaw エージェントを設定しました。"],
    architecture: ["OOP", "SOLID", "MVVM", "依存性注入", "モジュール化"],
    quality: ["ユニットテスト", "ウィジェットテスト", "UI テスト", "統合テスト", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "コードレビュー", "テスト生成と検証"],
  },
  zh: {
    titles: ["Flutter 与 Dart", "原生 Apple", "跨平台", "架构", "通信与数据", "质量与交付", "其他", "AI 辅助开发"],
    notes: ["职业工作：Swift、UIKit、Objective-C 与 Objective-C++。SwiftUI、SwiftData 和 Swift Concurrency 来自作品集项目。", "Firebase：Flutter 应用中的客户端集成。TypeScript Cloud Functions 后端为个人项目，并非商业后端经验。", "我使用 Kotlin，通过 Flutter 平台通道集成 Android 原生功能。使用 Kotlin 和 Jetpack Compose 开发的演示应用以及 React 和 TypeScript 项目均为个人作品。我也掌握 C++ 和 C# 的基础知识。", "我在自己的开发工作流中配置了 OpenClaw 智能体，用于分派分析和诊断任务。"],
    architecture: ["OOP", "SOLID", "MVVM", "依赖注入", "模块化"],
    quality: ["单元测试", "Widget 测试", "UI 测试", "集成测试", "Fastlane", "Jenkins", "CI/CD"],
    ai: ["Cursor", "Codex", "代码评审", "测试生成与验证"],
  },
}

const order = ['flutter', 'apple', 'cross', 'architecture', 'data', 'quality', 'additional', 'ai'] as const

export function buildSkillGroups(locale: Locale): SkillGroup[] {
  const { titles, notes, architecture, quality, ai } = copy[locale]
  const items: Record<(typeof order)[number], string[]> = {
    flutter: shared.flutter,
    apple: shared.apple,
    cross: shared.cross,
    architecture: ["Clean Architecture", ...architecture],
    data: shared.data,
    quality,
    additional: shared.additional,
    ai,
  }
  const notesById: Partial<Record<(typeof order)[number], string>> = {
    apple: notes[0],
    data: notes[1],
    additional: notes[2],
    ai: notes[3],
  }
  return order.map((id, index) => ({
    id,
    title: titles[index],
    note: notesById[id] ?? '',
    items: items[id],
  }))
}
