import type { ProjectId } from './projects'

export type ProjectDetails = {
  problem: string
  decision: string
  implementation: string
  regression: string
  verification: string
}

type Details = Partial<Record<ProjectId, ProjectDetails>>

/** English write-ups; locales without a translation fall back to these. */
export const detailsEn: Details = {
  flutter: {
    problem:
      'After a reconnect, a stale queued operation could override the user’s latest preference: a like toggled online while an older queued like was still being dispatched could end in the wrong state.',
    decision:
      'Keep pending local intent on top of remote state until it is acknowledged or rejected, serialize online and replayed writes per viewer, and re-read the queue at the decision point instead of trusting a stale snapshot.',
    implementation:
      'A local operation queue in the data layer applies writes in order per viewer, and the repository returns the exact remaining pending posts after each dispatch so the UI shows accurate sync status. The earlier offline counter remains in the repository as the minimal example of the same queue-replay pattern. I also integrated Hugging Face chat inference into this personal Flutter project through a Supabase Edge Function.',
    regression:
      'A delayed-response test queues a like while offline, reconnects, issues an unlike while the queued dispatch is in flight (simulated latency), and asserts that the user’s latest unlike wins.',
    verification:
      'The test is linked at a pinned commit. The repository’s Flutter test job passed on 2026-10-09 at a commit that contains this test (dated run linked below). Scope: a credential-free simulated feed, not a production backend.',
  },
  apple: {
    problem:
      'Removing a bookmark while a request is in flight can lose the user’s latest intent.',
    decision:
      'Save the optimistic change and the outbox entry atomically; when the earlier request completes, preserve and drain the successor operation.',
    implementation:
      'A SwiftData outbox persists pending bookmark changes, and a sync engine drains them in order under Swift Concurrency. SwiftUI, SwiftData and Swift Concurrency here are portfolio work; my professional Apple work is Swift, UIKit and Objective-C.',
    regression:
      'An in-memory SwiftData regression test checks set → clear within one flush.',
    verification:
      'The dated run records unit-test execution. macOS build evidence and the watchOS / tvOS companion scope (local snapshots, no phone sync) are documented separately in the repository.',
  },
  android: {
    problem:
      'A feed refresh can overwrite a bookmark that the user toggled while the network request was still waiting.',
    decision:
      'Read the latest bookmark state inside a Room transaction after the response arrives; keep bookmarks local and expose updates through Flow.',
    implementation:
      'Room persists the cached feed and bookmarks, a caching repository merges network results inside a transaction, Hilt provides dependencies, Retrofit handles networking and Compose renders the UI. I built this Kotlin and Jetpack Compose demo as a personal project. My professional Android work includes Java at AMVG, Java/JNI at Triodor and Kotlin integrations in Flutter.',
    regression:
      'Repository tests cover the race, instrumented tests cover the offline feed and deep links, and Room tests cover persistent CRUD.',
    verification:
      'Dated unit and emulator runs (2026-10-20) are linked below.',
  },
  react: {
    problem:
      'Browser zoom can leave the wrong navigation link active and hide keyboard focus behind the header.',
    decision:
      'Read current section positions on scroll and resize, and let the header scroll away in short viewports.',
    implementation:
      'Typed content per locale, CSS Modules, a ResizeObserver-driven header offset and an accessible mobile menu, with no UI framework beyond React.',
    regression:
      'Navigation and header regression tests cover active-section tracking and the dynamic header offset.',
    verification:
      'The dated browser report records native 200% / 400% zoom, keyboard focus and EN / TR / AR checks.',
  },
}

export const detailsTr: Details = {
  flutter: {
    problem:
      'Yeniden bağlanmanın ardından kuyruktaki eski bir işlem kullanıcının son tercihini ezebiliyordu: çevrimiçiyken değiştirilen bir beğeni, kuyruktaki daha eski bir beğeni gönderilirken yanlış duruma düşebiliyordu.',
    decision:
      'Bekleyen yerel niyeti, onaylanana veya reddedilene kadar uzak durumun üzerinde tut; çevrimiçi ve yeniden oynatılan yazmaları kullanıcı bazında sıraya al; karar anında eski bir anlık görüntüye güvenmek yerine kuyruğu yeniden oku.',
    implementation:
      'Veri katmanındaki yerel işlem kuyruğu yazmaları kullanıcı bazında sırayla uygular; repository her gönderimden sonra kalan bekleyen gönderileri tam olarak döndürür, böylece arayüz doğru senkronizasyon durumunu gösterir. Önceki çevrimdışı sayaç, aynı kuyruk yeniden oynatma deseninin en küçük örneği olarak depoda durur. Bu kişisel Flutter projesine ayrıca bir Supabase Edge Function üzerinden Hugging Face ile sohbet yanıtı üretimini entegre ettim.',
    regression:
      'Gecikmeli yanıt testi, çevrimdışıyken bir beğeniyi kuyruğa alır, yeniden bağlanır, kuyruktaki gönderim sürerken (simüle gecikme) beğeniyi geri alır ve kullanıcının son tercihinin kazandığını doğrular.',
    verification:
      'Test sabit bir commit’e bağlanmıştır. Deponun Flutter test işi, bu testi içeren bir commit’te 2026-10-09 tarihinde başarıyla çalıştı (tarihli kayıt aşağıda). Kapsam: kimlik bilgisi gerektirmeyen simüle akış; gerçek bir arka uç değildir.',
  },
  apple: {
    problem:
      'İstek sürerken bir yer imini kaldırmak, kullanıcının son niyetini kaybettirebilir.',
    decision:
      'İyimser değişikliği ve outbox kaydını atomik olarak sakla; önceki istek tamamlandığında sonraki işlemi koru ve sırayla gönder.',
    implementation:
      'SwiftData outbox’ı bekleyen yer imi değişikliklerini saklar; bir senkronizasyon motoru bunları Swift Concurrency altında sırayla boşaltır. Buradaki SwiftUI, SwiftData ve Swift Concurrency portfolyo çalışmasıdır; profesyonel Apple deneyimim Swift, UIKit ve Objective-C’dir.',
    regression:
      'Bellek içi SwiftData regresyon testi, tek flush içinde ayarla → temizle sırasını doğrular.',
    verification:
      'Tarihli çalışma kaydı birim testlerinin çalıştığını gösterir. macOS derleme kanıtı ile watchOS / tvOS companion kapsamı (yerel anlık görüntüler, telefon senkronizasyonu yok) depoda ayrıca belgelenmiştir.',
  },
  android: {
    problem:
      'Ağ isteği beklerken kullanıcının değiştirdiği bir yer imi, akış yenilemesi tarafından ezilebilir.',
    decision:
      'Yanıt geldikten sonra en güncel yer imi durumunu bir Room işleminin içinde oku; yer imlerini yerelde tut ve güncellemeleri Flow ile sun.',
    implementation:
      'Room önbelleğe alınmış akışı ve yer imlerini saklar, önbellekli repository ağ sonuçlarını bir işlem içinde birleştirir; bağımlılıkları Hilt, ağı Retrofit sağlar ve arayüzü Compose çizer. Bu demoyu kişisel bir proje olarak Kotlin ve Jetpack Compose ile geliştirdim. Profesyonel Android çalışmalarımda AMVG’de Java, Triodor’da Java/JNI ve Flutter entegrasyonlarında Kotlin kullandım.',
    regression:
      'Repository testleri eşzamanlılık sorununu, enstrümanlı testler çevrimdışı akışı ve deep link’leri, Room testleri kalıcı CRUD’u kapsar.',
    verification:
      'Tarihli birim ve emülatör çalışmaları (2026-10-20) aşağıda bağlıdır.',
  },
  react: {
    problem:
      'Tarayıcı yakınlaştırması yanlış gezinme bağlantısını aktif bırakabilir ve klavye odağını başlığın arkasına gizleyebilir.',
    decision:
      'Kaydırma ve yeniden boyutlandırmada güncel bölüm konumlarını oku; kısa görünümlerde başlığın kaybolmasına izin ver.',
    implementation:
      'Dil başına tipli içerik, CSS Modules, ResizeObserver ile dinamik başlık ofseti ve erişilebilir mobil menü; React dışında arayüz çatısı yok.',
    regression:
      'Gezinme ve başlık regresyon testleri aktif bölüm takibini ve dinamik başlık ofsetini kapsar.',
    verification:
      'Tarihli tarayıcı raporu yerel %200 / %400 yakınlaştırmayı, klavye odağını ve EN / TR / AR kontrollerini kaydeder.',
  },
}
