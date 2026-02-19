# K6 Performans Test Eğitim Projesi

API ve browser performans testleri için k6 test suite.

## Özellikler

- ✅ **API Testleri**: Flight ve Bus arama endpoint testleri
- ✅ **Hybrid Testleri**: Browser + API kombinasyonu
- ✅ **Modüler Yapı**: Page objects, endpoint sabitleri, payload helpers
- ✅ **Environment Desteği**: Test ve Production ortamları arası kolayca geçiş
- ✅ **Session Yönetimi**: Otomatik session ID ve token üretimi

## Kurulum

```bash
# k6 kurulumu (macOS)
brew install k6

# Repo klonlama
git clone <repo-url>
cd K6-Performans-Travel-Edu

# Environment dosyası oluşturma
cp .env.example .env
# .env dosyasını düzenleyerek ortam ayarlarını yapın
```

## Environment Değişkenleri

`.env` dosyasında aşağıdaki değişkenler ayarlanabilir:

```bash
# API Ortamı (test veya prod)
K6_API_ENV=test       # test/prod domainleri src/config/environment.js üzerinden belirlenir

# Browser ayarları
K6_BROWSER_HEADLESS=true

# Test konfigürasyonu
K6_VUS=10
K6_DURATION=30s
K6_ITERATIONS=100
```

## Kullanım

### Environment Değişkenleri ile Test Çalıştırma

```bash
# API flight test
npm run test:api:flight

# Hybrid flight test
npm run test:hybrid:flight

# Smoke examples
npm run test:api:flight:smoke
npm run test:hybrid:flight:smoke
```

### Manuel Environment Belirtme

```bash
# Test ortamı
K6_API_ENV=test k6 run src/tests/http-tests/flight-search.test.js --vus 1 --iterations 1

# Production ortamı (default)
k6 run src/tests/http-tests/flight-search.test.js --vus 1 --iterations 1

# Browser görünür modda
K6_BROWSER_HEADLESS=false k6 run src/tests/hybrid-browser-tests/flight-hybrid.js
```

### Test Tipleri

#### 1. API Only Tests

```bash
# Flight search API testi
k6 run src/tests/http-tests/flight-search.test.js --vus 10 --duration 30s

# Additional API test example (same file with different options)
k6 run src/tests/http-tests/flight-search.test.js --vus 20 --duration 60s
```

#### 2. Hybrid Tests (Browser + API)

```bash
# Flight hybrid test - Browser açarak
K6_BROWSER_HEADLESS=false k6 run src/tests/hybrid-browser-tests/flight-hybrid.js

# Hybrid browser test
k6 run src/tests/hybrid-browser-tests/flight-hybrid.js
```

## Proje Yapısı

```
K6-Performans-Travel-Edu/
├── .env                      # Environment variables (git'te yok)
├── .env.example              # Environment template
├── reports/                  # Test raporları
├── src/
│   ├── api/
│   │   └── endpoints.js      # API endpoint sabitleri
│   ├── config/
│   │   └── options.js        # k6 test konfigürasyonu
│   ├── constants/
│   │   ├── headers.js        # HTTP header helpers
│   │   └── session.js        # Session yönetimi
│   ├── data/
│   │   └── flight-routes.json # Flight route data
│   │   └── payloads.js       # Request payload helpers
│   ├── pages/
│   │   ├── flight-search-page.js  # Flight page object
│   ├── tests/
│   │   ├── http-tests/
│   │   │   └── flight-search.test.js    # Flight API test
│   │   └── hybrid-browser-tests/
│   │       └── flight-hybrid.js         # Flight hybrid browser test
│   └── utils/
│       ├── date-helper.js    # Tarih yardımcıları
│       └── http-helper.js    # HTTP request helpers
```

## Test Senaryoları

Detaylı test senaryoları için [TEST_SCENARIOS.md](TEST_SCENARIOS.md) dosyasına bakın.

### Flight Search Flow
1. Homepage yükleme
2. Metadata yükleme (popular cities, holidays, airports)
3. Campaigns yükleme
4. Origin/Destination autocomplete
5. Search results sayfasına navigasyon
6. Flight search execution
7. Analytics (calendar, cheapest flights)
8. Price messages

### Bus Search Flow
1. Bus landing page yükleme
2. Popular cities yükleme
3. Origin/Destination autocomplete
4. Search results sayfasına navigasyon
5. Bus search execution

## Örnek Çıktılar

```
✓ GET https://example-web.test/ - status equals 200
✓ POST https://api.example.test/v1/meta/flighthome/PopularCities - status equals 200
✓ POST https://api.example.test/v2/flight/ticketing/Search - status equals 200

http_req_duration..............: avg=284.72ms p(95)=1.06s
http_req_failed................: 0.00%
http_reqs......................: 19
iterations.....................: 1
```

## Troubleshooting

### Rate Limiting (403 Errors)

Test ortamında rate limiting ile karşılaşırsanız:

```bash
# Test ortamını kullanın
K6_API_ENV=test k6 run <test-file>

# VU sayısını düşürün
k6 run <test-file> --vus 1 --iterations 1
```

### Browser Selector Timeout

Browser testlerinde selector timeout alırsanız:

```bash
# Görünür modda çalıştırıp debug edin
K6_BROWSER_HEADLESS=false k6 run <test-file>
```

## Katkıda Bulunma

1. Feature branch oluşturun
2. Değişikliklerinizi commit edin
3. Pull request açın

## Lisans

Educational use
