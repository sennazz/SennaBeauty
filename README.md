# SennaBeauty

SennaBeauty, modern ve kişiselleştirilmiş bir kozmetik ürün öneri platformudur.

## Teknik Özellikler ve Öneri Sistemi

### Öneri Algoritması
Bu projede, kullanıcılara ana sayfada ilgi çekici ürünler önermek için **içerik tabanlı filtreleme (content-based filtering)** ve temel düzeyde **işbirlikçi filtreleme (collaborative filtering)** yaklaşımları bir arada kullanılmıştır:

- **Content-Based Filtering:**
  - Kullanıcının geçmişte görüntülediği, tercih ettiği veya satın aldığı ürünlerin içerik özellikleri (kategori, renk, etiket, açıklama vb.) analiz edilir.
  - Kullanıcı profili, bu içerik özelliklerine göre oluşturulur ve benzer özelliklere sahip ürünler önerilir.
  - Örneğin: Kullanıcı "Krem Fondöten" ile ilgilendiyse, benzer içeriklere sahip fondötenler ve ilgili kategorilerden ürünler ana sayfada önerilir.

- **Collaborative Filtering (Temel):**
  - Kullanıcıların ürünlerle olan etkileşimleri (görüntüleme, sepet, satın alma) puanlanır ve bu puanlar topluluk eğilimleriyle birleştirilir.
  - Popüler ürünler ve topluluk tarafından sık tercih edilen ürünler, kişisel öneriler yetersizse öneri listesine eklenir.

### Kısaca Nasıl Çalışır?
1. Kullanıcı bir ürünle etkileşime girdiğinde, sistem bu ürüne benzer içeriklere sahip ürünleri ve toplulukta popüler olanları puanlar.
2. En yüksek puanlı ürünler ana sayfada öneri olarak gösterilir.
3. Kullanıcı tercihlerine ve topluluk eğilimlerine göre öneri listesi dinamik olarak güncellenir.

---
SennaBeauty ile kişiselleştirilmiş ve akıllı bir güzellik deneyimi yaşayın!