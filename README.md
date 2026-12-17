# Sıradaki — YouTube Niyet Kilidi

**Proje sahibi: Ceyda Yılmaz**

**Öğrenci numarası: 261582099**

**Canlı ürün:** https://siradaki-youtube-niyet-kilidi.onrender.com

**Kaynak kod:** https://github.com/ceyylmz/siradaki-youtube-niyet-kilidi

![Sıradaki canlı ürün ekran görüntüsü](docs/assets/demo-masaustu.png)

### Karar sonrası oynatıcı

![Seçilen videonun oynatıldığı ekran](docs/assets/demo-oynatici.png)

Sıradaki, YouTube benzeri video akışlarında kullanıcının anlık niyetini koruyan ince bir karar katmanıdır. Serbest içerik üretmez; sabit 20 video adayının her birine, kullanıcının davranışından kendiliğinden algılanan sinyallere göre bir olasılık atar ve en olası videoyu milisaniyeler içinde seçer. Çıkış niyeti veya duraksama algılandığında tek bir öneriyi refleks olarak ekrana getirir.

Seçilen gerçek YouTube videosu aynı sayfadaki gömülü oynatıcıda açılır; olasılığı en yüksek diğer adaylar oynatma kuyruğuna eklenir ve kullanıcı videoyu doğrudan YouTube'da da açabilir.

## Çalıştırma

`dist/index.html` dosyasını doğrudan açın veya klasörü basit bir statik sunucuyla yayınlayın.

Örnek:

```bash
npx serve dist
```

Proje yalnızca HTML, CSS ve JavaScript kullanır; API anahtarı, sunucu veya kurulum bağımlılığı yoktur. Kaydedilenler, izleme geçmişi ve ilgi bilgisi yalnızca kullanıcının tarayıcısında (localStorage) tutulur.

## Yayın (Render)

Site Render üzerinde statik site olarak yayınlanır; ayarlar `render.yaml` dosyasındadır.

1. Render'da **New → Blueprint** seçin ve bu GitHub deposunu bağlayın.
2. Render `render.yaml` dosyasını okuyup `dist/` klasörünü yayınlar.
3. `main` dalına yapılan her push siteyi otomatik günceller.

## Algılanan sinyaller

Kullanıcı yalnızca niyetini (öğrenmek / kısa mola / keşfetmek) ve ayırdığı süreyi seçer. Diğer sinyalleri sayfa kendisi algılar:

| Sinyal | Nasıl algılanır | Karara etkisi |
|---|---|---|
| Çıkış niyeti | Fare pencerenin üst kenarından çıkar | Kayıtlı ve süreye sığan "güvenli" videolar öne çıkar; "Gitmeden önce" önerisi açılır |
| Duraksama | Karar alanındayken 7 sn hareketsizlik | "Karar veremedin mi?" önerisi açılır |
| Odak | Sekme 30 sn kesintisiz açık | Derin içerik öne çıkar, çok kısa videolar geri düşer |
| Dağınık dikkat | Son 3 dakikada 2+ sekme değişimi | Kısa videolar öne çıkar, uzunlar geri düşer |
| İlgi | Bir adayın üzerinde 1,2 sn bekleme | O kategorinin puanı artar |
| Atlama | Oynatılan video 20 sn dolmadan değiştirilir | O kategorinin puanı düşer |
| İzleme geçmişi | Oynatılan videolar kaydedilir | İzlenen video ve son izlenen konular tekrar önerilmez |
| Kaydedilenler | ☆ düğmesi | Kayıtlı videolar öne çıkar |

Algılanan her olay sol paneldeki "Son algılananlar" listesinde zaman damgasıyla görünür.

## Karar modeli

Her aday için deterministik puan:

`niyet uyumu × 40 + süre uyumu × 25 + davranış sinyalleri × 25 + yenilik × 10`

Puanlar softmax ile olasılığa çevrilir (sıcaklık T = 6), böylece her adayın seçilme olasılığı görünür ve toplamları %100 olur:

`P(aday) = e^(skor/6) / Σ e^(skor/6)`

En yüksek olasılıklı aday seçilir; eşitlikte daha kısa video kazanır. Aday havuzu dışına çıkılmaz ve üretken model çağrısı yapılmaz.

## Deneyime katkısı ne?

1. **Sürtünme ve problem:** Sonsuz akışta kullanıcı, asıl niyetini kaybedip küçük resimler arasında karar yorgunluğu yaşar.
2. **Aday havuzu ve refleks:** Model yalnızca ekrandaki 20 sabit video (6 kategori, 3–39 dakika) arasından seçim yapar ve her birine bir seçilme olasılığı atar. Karar; kullanıcının seçtiği niyet ve süreyle, sayfanın kendiliğinden algıladığı davranış sinyalleriyle tetiklenir: çıkış niyeti (fare üst kenardan çıkar), duraksama (7 sn hareketsizlik), odak, sekme değiştirme, fareyle gösterilen ilgi, hızlı geçilen videolar ve izleme geçmişi. Çıkış niyeti ve duraksamada sistem tek bir hazır öneriyi anında ekrana getirir.
3. **V1 → V2:** Klasik akışta çok sayıda örtük öneri vardır ve kullanıcı karar veremeyip ya akışta kaybolur ya da sayfayı terk eder. Sıradaki tam bu anları (duraksama, çıkış) yakalayıp tek ve açıklanabilir bir öneri sunar; hangi sinyalin kararı nasıl değiştirdiği her an görünür. Bilişsel yük düşer, karar süresi kısalır ve kullanıcı sayfadan ayrılmadan önce son bir isabetli öneriyle karşılaşır.
4. **Yapay zekâ ve kaynak beyanı:** Bu projede ürün sahibi ve test sorumlusu olarak çalıştım. Kodlamayı yapay zekâ araçlarıyla yaptım. Ürünün yönünü, kapsamını ve kabul kriterlerini ben belirledim, her sürümü test ederek araçlara düzeltme yaptırdım.

   **Kullanılan araçlar:**
   - **ChatGPT (Codex):** Arayüzün ve puanlama motorunun kodlanması, dokümanların ilk taslakları.
   - **Claude:** Projenin ödev yönergesine göre denetlenmesi ve düzeltmelerin uygulanması.

   **Kendi mühendislik yargımla yaptığım değişiklikler:**
   - **Kararın sonucunu uygulama:** İlk sürüm bir video seçiyor ama oynatmıyordu. Test sırasında bu açığı fark ettim ve ürünün gerçek bir aksiyon tetiklemesi için gömülü oynatıcıyı ve oynatma kuyruğunu ekledim. Bu, projeyi bir öneri ekranından çalışan bir karar katmanına dönüştürdü.
   - **Yönergeye göre denetim:** Projeyi ödev kriterleriyle madde madde karşılaştırdım. İlk sürümde davranış sinyallerinin kullanıcı tarafından onay kutularıyla elle işaretlendiğini tespit ettim; ödevin "refleks" şartını karşılamak için bunların sayfa tarafından kendiliğinden algılanmasını (çıkış niyeti, duraksama, odak, ilgi vb.) istedim. Ücretli bir model API'si (Jev) kullanmak yerine deterministik formülde kalma kararını, maliyet ve yayın sadeliği nedeniyle verdim.
   - **Aday havuzu:** Havuzu 6'dan 20 videoya çıkardım. Videoları tek tek kontrol ettirip yanlış yazılmış kanal adlarını düzelttim ve siyasi bir kişinin kanalındaki videoyu havuzdan çıkardım.
   - **Ürünleştirme:** Yayın platformu olarak Render'ı seçtim. Repoyu yalnızca ürüne ait dosyalar kalacak şekilde sadeleştirdim ve teslim metnini düzenledim.

## Test adımları

1. **Niyet ve süre:** "Kahve molası", "Derin odak" ve "Merak gecesi" senaryolarına tıklayın; kazanan video ve olasılıklar anında değişir.
2. **İlgi:** Aday listesinde aynı kategoriden iki videonun üzerinde birer saniye bekleyin; o kategori öne çıkar.
3. **Çıkış niyeti:** Fareyi tarayıcının sekme çubuğuna doğru sayfadan çıkarın; "Gitmeden önce" önerisi açılır.
4. **Duraksama:** Karar alanındayken 7 saniye fareye dokunmayın; "Karar veremedin mi?" önerisi açılır.
5. **İzleme ve atlama:** "Sıraya al ve oynat"a basın, 20 saniye dolmadan kuyruktan başka videoya geçin; izlenen video ve geçilen kategori geri plana düşer.
6. **Sıfırla:** Sol üstteki "Sıfırla" tüm hafızayı temizler.

## Dosyalar

- `dist/`: Uygulamanın kendisi (HTML, CSS, JavaScript).
- `render.yaml`: Render yayın ayarı.
- `docs/TESLIM-METNI.md`: Google Classroom teslim metni.
- `docs/DEMO-SENARYOSU.md`: 30–60 saniyelik demo videosu planı.
- `docs/assets/`: Ürün ve oynatıcı ekran görüntüleri.
