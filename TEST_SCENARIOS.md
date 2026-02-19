# Test Senaryoları (Basit Paylaşım)

Bu belge, proje yapısındaki mevcut test altyapısını takımla hızlıca paylaşmak için hazırlanmış basit bir test senaryoları dökümanıdır.

Amaç
- Projenin şu anki yapısı için temel test senaryolarını kısa ve anlaşılır şekilde listelemek.
- Kolayca paylaşılabilir ve hızlıca uygulanabilir olması hedeflenir.

Proje İlgili Dosyalar (örnek)
- src/tests/http-tests/flight-search.test.js — API search test example
- src/tests/hybrid-browser-tests/flight-hybrid.js — Hybrid (page + API) scenario example
- src/data/flight-routes.json — Route data
- src/data/payloads.js — İstek yükleri (payload) örnekleri

Nasıl Kullanılır (Basit)
- Lokal: İlgili test dosyasını çalıştırmak için projenizde kullanılan test aracıyla çalıştırın (ör. `k6`, `node` veya repo içindeki test scriptleri).
- Örnek: `k6 run src/tests/http-tests/flight-search.test.js` veya proje scriptlerine göre `npm run <script>`.

Temel Test Senaryoları

1) API: Flight Route Search
- Amaç: Belirli bir origin-destination için arama sonucu ve performansını doğrulamak.
- Adımlar:
  - Girdi: `src/data/flight-routes.json` içinden bir rota seçin.
  - İstek: `src/tests/http-tests/flight-search.test.js` içindeki payload ile API'ye istek gönderin.
  - Beklenen: 200 döner; sonuç listesi dolu olmalı ve cevap süresi kabul edilebilir sınırlar içinde olmalı.

2) Hybrid: Page + API Flow (User journey)
- Amaç: Kullanıcı arayüzü akışı sırasında backend isteklerinin doğru şekilde tetiklendiğini doğrulamak.
- Adımlar:
  - Adım 1: `src/tests/hybrid-browser-tests/flight-hybrid.js` çalıştırılarak sayfa akışı simüle edilir.
  - Adım 2: Arama yapılır, sonuç sayfası doğrulanır, gerekli API çağrıları kontrol edilir.
  - Beklenen: UI akışı tamamlanır, arama sonuçları görüntülenir, kritik istekler başarılıdır.

3) Olumsuz Senaryo: Geçersiz Veri
- Amaç: Hatalı/eksik veri ile API davranışını gözlemlemek.
- Adımlar:
  - Hatalı payload gönderin (eksik alanlar veya yanlış format).
  - Beklenen: API uygun hata kodu ve anlamlı hata mesajı döndürmeli.

Notlar
- Bu doküman ekip içi hızlı paylaşım içindir; her senaryo ayrıntılı test adımları, beklenen veri şeması ve eşik değerleri ile genişletilebilir.
- Paylaşım öncesi isterseniz ben belgeyi repo'ya commit edip PR hazırlayabilirim.

---
Üzerinde durulacak: Bu döküman başlangıç düzeyindedir; isterseniz ayrıntılı adımlar, test verileri ve run-komutlarını ekleyeyim.
