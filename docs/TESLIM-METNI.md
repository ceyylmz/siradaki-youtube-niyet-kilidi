# Google Classroom Teslim Metni

## Proje

**Sıradaki — YouTube Niyet Kilidi**  
**Öğrenci:** Ceyda Yılmaz  
**Öğrenci numarası:** 261582099

Sıradaki, YouTube akışında karar yorgunluğunu azaltan bir System One karar katmanıdır. Serbest metin veya yeni içerik üretmez. Kullanıcının seçtiği niyet ve süreyle, sayfanın kendiliğinden algıladığı davranış sinyallerine (çıkış niyeti, duraksama, odak, ilgi, izleme geçmişi) göre yalnızca ekrandaki 20 sabit aday videoya deterministik olarak olasılık atar ve en olası videoyu seçer.

## Bağlantılar

- **Canlı ürün:** https://siradaki-youtube-niyet-kilidi.onrender.com
- **GitHub deposu:** https://github.com/ceyylmz/siradaki-youtube-niyet-kilidi

## Test adımları

1. Canlı bağlantıyı açın ve “Kahve molası”, “Derin odak”, “Merak gecesi” senaryolarını deneyin.
2. Aday listesinde aynı kategoriden iki videonun üzerinde birer saniye bekleyin; o kategori öne çıkar.
3. Fareyi sekme çubuğuna doğru sayfadan çıkarın; “Gitmeden önce” önerisi açılır.
4. Karar alanındayken 7 saniye fareye dokunmayın; “Karar veremedin mi?” önerisi açılır.
5. “Sıraya al ve oynat” ile seçilen gerçek YouTube videosunu sayfa içinde oynatın.
6. Sol paneldeki “Son algılananlar” listesinden her sinyalin ne zaman algılandığını izleyin.

## Kısa değerlendirme

- **Problem:** Sonsuz akış içinde karar yorgunluğu ve kullanıcının başlangıç niyetini kaybetmesi.
- **Aday havuzu:** Ekranda tanımlı 20 sabit video; sistem bu havuzun dışına çıkamaz.
- **Tetikleyiciler:** Kullanıcının seçtiği niyet ve süre; sayfanın algıladığı çıkış niyeti, duraksama, odak, sekme değiştirme, fareyle ilgi, hızlı geçilen videolar ve izleme geçmişi.
- **Katkı:** Çok sayıda örtük öneri yerine tek, açıklanabilir ve kullanıcı tarafından değiştirilebilir karar.
- **AI beyanı:** Ürün sahibi ve test sorumlusu olarak çalıştım; kodlamayı ChatGPT (Codex) ile yaptım, projeyi Claude ile ödev yönergesine göre denetleyip düzelttim. Test sırasında seçilen videonun oynatılmadığını fark edip gömülü oynatıcı ve kuyruğu ekledim; elle işaretlenen sinyallerin yerine otomatik davranış algılamayı getirdim, havuzu 20 doğrulanmış videoya çıkardım ve yayını Render'a taşıdım. Ayrıntılar README'nin 4. maddesinde.
