// Ürün verileri
const products = {
    "Ruj": [
        { 
            id: 1,
            name: "Kırmızı Ruj", 
            image: "data:image/jpeg;base64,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",
            price: 89.99,
            rating: 4.7,
            description: "Uzun süre kalıcı, yoğun pigmentli kırmızı ruj. Dudaklara dolgunluk hissi verir.",
            colors: ["Kırmızı", "Bordo"],
            tags: ["Popüler", "Yeni","Profesyonel"]
        },
        { 
            id: 2,
            name: "Nude Ruj", 
            image: "https://media.sephora.eu/content/dam/digital/pim/published/N/NATASHA%20DENONA/487064/139083-media_swatch.jpg?scaleWidth=585&scaleHeight=585&scaleMode=fit",
            price: 79.99,
            rating: 4.2,
            description: "Doğal görünüm sağlayan nude tonunda ruj. Tüm ten tonlarına uyum sağlar.",
            colors: ["Bej", "Şeftali", "Pembe"],
            tags: ["Nude","Gündelik"]
        },
        { 
            id: 3, 
            name: "Likit Ruj", 
            image: "https://cdn.cimri.io/image/860x860/maybelline-super-stay-matte-65-ink-likit-ruj-_354935699.jpg", 
            price: 95.50, 
            rating: 4.6, 
            description: "Yoğun renk veren, dudaklarda mat bir bitiş sağlayan ve uzun süre kalıcılığını koruyan likit ruj.", 
            colors: ["Gül Kurusu", "Mor", "Kahve"], 
            tags: ["Likit", "Uzun Süre Kalıcı"] 
        }
    ],
    "Fondöten": [
        { 
            id: 4,
            name: "Krem Fondöten", 
            image: "https://cdn.dsmcdn.com/mnresize/500/-/ty1353/product/media/images/prod/QC/20240605/16/bed27256-ee83-3751-b049-4c302e35ee37/1_org.jpg", 
            price: 129.99,
            rating: 4.7,
            description: "Hafif dokulu, orta kapatıcılığa sahip fondöten. Ciltte doğal bir görünüm sağlar.",
            colors: ["Açık", "Orta", "Koyu"],
            tags: ["Krem", "Nemlendirici","Gündelik"]
        },
        { 
            id: 5,
            name: "Yoğun Kapatıcı Fondöten",
            image: "https://static.ticimax.cloud/cdn-cgi/image/width=540,quality=85/33322/uploads/urunresimleri/buyuk/11446dbd-77bc-4aa3-a109-4873045b950a--4701-.jpg",
            price: 149.99,
            rating: 4.8,
            description: "Yoğun kapatıcılık sağlayan fondöten. Lekeleri ve kusurları mükemmel şekilde kapatır.",
            colors: ["Açık", "Orta", "Koyu"],
            tags: ["Yoğun", "Uzun Süre Kalıcı","Profesyonel"]
        },
        { 
            id: 6, 
            name: "Mineral Fondöten", 
            image: "https://i.elle.com.tr/dbimage/627d3769-4fd7-4a5f-9f56-576a11efcf5f-1.jpg", 
            price: 135.00, 
            rating: 4.4, 
            description: "Hassas ciltler için uygun, mineral içerikli hafif fondöten.", 
            colors: ["Çok Açık", "Açık", "Orta"], 
            tags: ["Mineral", "Hassas Cilt","Vegan"] 
        }
    ],
    "Allık": [
        { 
            id: 7,
            name: "Pembe Allık", 
            image: "https://afb801.a-cdn.akinoncloud.com/products/2023/05/12/6500/c1417358-58bd-4c41-9bd7-4295eb61ee79_size960x1440_cropCenter.jpg", 
            price: 69.99,
            rating: 4.3,
            description: "Doğal bir pembe tonuyla yanaklara sağlıklı bir görünüm kazandırır.",
            colors: ["Pembe", "Şeftali"],
            tags: ["Barbie","Doğal","Gündelik"]
        },
        { 
            id: 8,
            name: "Şeftali Allık", 
            image: "https://cdn.cimri.io/image/1200x1200/loreal-paris-1-adet-lifes-a-peach-seftali-allik_255970853.jpg", 
            price: 75.99,
            rating: 4.4,
            description: "Sıcak tonlarda yanaklara ışıltı kazandıran allık.",
            colors: ["Şeftali", "Altın"],
            tags: ["Işıltılı","Gündelik"]
        },
        { 
            id: 9,
            name: "Krem Allık", 
            image: "https://witcdn.kozmela.com/pastel-profashion-blush-krem-allik-no-41-158046-17-B.jpg", 
            price: 65.99,
            rating: 4.8,
            description: "Kremsi yapıda yanaklara doğal ışıltı kazandıran allık.",
            colors: ["Şeftali", "Pembe"],
            tags: ["Krem","Işıltılı"]
        },
        
    ],
    "Maskara": [
        { 
            id: 10,
            name: "Hacim veren Maskara", 
            image: "https://sachane.com/_next/image?url=https%3A%2F%2Fsch.sachane.com%2Fimages%2Fdetailed%2F64%2Floreal-paris-panorama-hacim-veren-maskara-koyu-kahverengi.jpg%3Fbid%3D4&w=3840&q=100", 
            price: 89.99,
            rating: 4.6,
            description: "Kirpiklere hacim kazandıran, yoğun formüllü maskara.",
            colors: ["Siyah", "Kahverengi"],
            tags: ["Hacim veren","yoğun"]
        },
        { 
            id: 11,
            name: "Suya Dayanıklı Maskara", 
            image: "https://kozmetik.avon.com.tr/assets/tr-tr/images/product/prod_1227270_1_613x613.jpg", 
            price: 99.99,
            rating: 4.5,
            description: "Suya, neme ve gözyaşına dayanıklı formülü ile gün boyu kalıcı maskara.",
            colors: ["Siyah"],
            tags: ["Dayanıklı","Kalıcı"]
        },
        { 
            id: 12,
            name: "Kıvırıcı Maskara", 
            image: "https://m.media-amazon.com/images/I/51tY-nVAevL.jpg", 
            price: 109.99,
            rating: 4.9,
            description: "Daha uzun kirpikler için gün boyu kalıcı maskara.",
            colors: ["Siyah"],
            tags: ["Kıvırıcı","Kalıcı","Trend Ürünler"]
        },
    ],
    "Far Paleti": [
        { 
            id: 13,
            name: "Doğal Ton Far Paleti", 
            image: "https://i.elle.com.tr/dbimage/cdfb8797-5246-4526-8c2a-46f7a1bea63b-2a2b24b1-5686-42d4-9c16-5c3b1c1253ae", 
            price: 159.99,
            rating: 4.7,
            description: "Günlük kullanım için ideal doğal tonlarda 12 renk far paleti.",
            colors: ["Nötr", "Sıcak"],
            tags: ["Günlük","Çok Renkli","Gündelik"]
        },
        { 
            id: 14,
            name: "Renkli Far Paleti", 
            image: "https://cdn03.ciceksepeti.com/images/product/kc8554742/ea8262c7-8a03-4cb1-ba0b-6093a8f5a185.jpg", 
            price: 179.99,
            rating: 4.8,
            description: "Yaratıcı makyajlar için 16 canlı renk içeren far paleti.",
            colors: ["Parlak", "Pastel"],
            tags: ["Renkli","Yaratıcı","Profesyonel"]
        },
        { 
            id: 15,
            name: "Simli Far Paleti", 
            image: "https://www.watsons.com.tr/medias/sys_master/prd-images/h32/h83/11475834634270/prd-front-1421518_365x385/prd-front-1421518-365x385.jpg", 
            price: 199.99,
            rating: 4.5,
            description: "Parlamaktan korkmayanlara.",
            colors: ["Parlak", "Pastel"],
            tags: ["Simli","Yaratıcı","Özel Günler"]
        }
    ],
    "Eyeliner": [
        {
            id: 16,
            name: "Siyah Likit Eyeliner",
            image: "https://cdn.dsmcdn.com/ty1541/prod/QC/20240912/21/7b79eb74-5f5d-357b-baee-7451f4c909a6/1_org_zoom.jpg",
            price: 75.00,
            rating: 4.5,
            description: "Keskin ve belirgin çizgiler için ince uçlu, suya dayanıklı likit eyeliner.",
            colors: ["Siyah"],
            tags: ["Likit", "Suya Dayanıklı"]
        },
        {
            id: 17,
            name: "Kahverengi Kalem Eyeliner",
            image: "https://afb801.a-cdn.akinoncloud.com/products/2023/05/08/5158/124b5e27-8b72-4d99-950d-f3491c67d3fa.jpg",
            price: 55.00,
            rating: 4.2,
            description: "Yumuşak dokulu, kolay sürülen ve dağıtılabilen kahverengi göz kalemi.",
            colors: ["Kahverengi", "Gri"],
            tags: ["Kalem", "Doğal"]
        }
    ],
    "Kapatıcı": [
        {
            id: 18,
            name: "Likit Kapatıcı",
            image: "https://medias.yvesrocher.com.tr/medias/?context=bWFzdGVyfGltYWdlc3wyNTI2MTB8aW1hZ2UvcG5nfHN5c19tYXN0ZXIvaW1hZ2VzL2hlNy9oOTQvOTgwNTA2NTI1Njk5MHwzMGNmOTBkYjNjYTg0ZDk3ODE5ODEyNjI2OWNiNDU5ZjgwNjRkMjBhMjU5MTJmY2ZhMTBjZmIyOTIwYjY5ZTkw&twic=v1/resize=490/background=white",
            price: 95.00,
            rating: 4.6,
            description: "Göz altı morlukları ve cilt lekeleri için yüksek kapatıcılık sağlayan likit formül.",
            colors: ["Açık", "Orta", "Koyu"],
            tags: ["Likit", "Yüksek Kapatıcılık"]
        },
        {
            id: 19,
            name: "Krem Kapatıcı",
            image: "https://images-cdn.ubuy.qa/65a121c6ce8f597e70081baa-cream-concealer-full-coverage-palette-3.jpg",
            price: 120.00,
            rating: 4.4,
            description: "Farklı cilt tonları ve sorunları için renk düzenleyici ve kapatıcı tonlar içeren palet.",
            colors: ["Renk Düzenleyici", "Nötr"],
            tags: ["Krem", "Kapatıcı"]
        },
        {
            id: 20,
            name: "Yoğun Kapatıcı",
            image: "https://iavogue.tmgrup.com.tr/original/17-12/07/tarte-double-duty-beauty-shape-tape-contour-concealer.jpg",
            price: 156.00,
            rating: 4.3,
            description: "Yoğun yapıda kusurları gizlemeye yardımcı kapatıcı.",
            colors: ["Renk Düzenleyici", "Nötr"],
            tags: ["Yoğun", "Kapatıcı"]
        }
    ],
    "Aydınlatıcı": [
         {
            id: 21,
            name: "Toz Aydınlatıcı",
            image: "https://img.joomcdn.net/9dd2344edb39c4329f69e6878802dd54e2397ffd_original.jpeg",
            price: 110.00,
            rating: 4.7,
            description: "Elmacık kemikleri ve yüzün yüksek noktalarına ışıltı katmak için toz aydınlatıcı.",
            colors: ["Şampanya", "Altın", "Gümüş"],
            tags: ["Toz", "Işıltılı"]
        },
        {
            id: 22,
            name: "Likit Aydınlatıcı",
            image: "https://www.sephora.com.tr/dw/image/v2/BCZG_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dw7d1c24b7/images/hi-res/SKU/SKU_2383/528086_swatch.jpg?sw=585&sh=585&sm=fit",
            price: 120.00,
            rating: 4.6,
            description: "Daha doğal bi ışıltı için kremsi yapıda aydınlatıcı.",
            colors: ["Şampanya", "Altın", "Gümüş"],
            tags: ["Likit", "Işıltılı"]
        },
        {
            id: 23,
            name: "Stick Aydınlatıcı",
            image: "https://witcdn.kaganparfumeri.com/clinique-chubby-stick-sekillendirici-aydinlatici-aydinlatici-clinique-51585-19-B.jpg",
            price: 140.00,
            rating: 4.8,
            description: "Günlük kullanıma uygun aydınlatıcı.",
            colors: ["Şampanya", "Altın", "Gümüş"],
            tags: ["Stick", "Işıltılı"]
        }

    ],
    "Kaş Ürünü": [
         {
            id: 24,
            name: "Kaş Jeli",
            image: "https://productimages.hepsiburada.net/s/129/375-375/110000079642580.jpg",
            price: 65.00,
            rating: 4.3,
            description: "Kaşları sabitlemek ve şekillendirmek için şeffaf veya renkli kaş jeli.",
            colors: ["Şeffaf", "Açık Kahve", "Koyu Kahve"],
            tags: ["Jel", "Sabitleyici"]
        },
        {
            id: 25,
            name: "Kaş Maskarası",
            image: "https://medias.yvesrocher.com.tr/medias/?context=bWFzdGVyfGltYWdlc3wzODQ2MDl8aW1hZ2UvcG5nfHN5c19tYXN0ZXIvaW1hZ2VzL2g0MC9oMmEvMTAwMjkyNzg1OTMwNTR8OGFhMmUxMzEwMDUwNjlhNWU4ZmE5MDc1NjkwMTViNDgxNDY0NTRkYzJjYTJmODk2NGI3NTljZmI3MDk2NDIzMw&twic=v1/resize=490/background=white",
            price: 79.90,
            rating: 4.4,
            description: "Kaşlarınız olduğundan daha çekici gözüksün.",
            colors: ["Siyah", "Açık Kahve", "Koyu Kahve"],
            tags: ["Maskara", "Kaş"]
        },
        {
            id: 26,
            name: "Kaş Kalemi",
            image: "https://cdn.akakce.com/z/tikatti/tikatti-fircali.jpg",
            price: 50.00,
            rating: 4.1,
            description: "Doğal görünümlü, belirgin kaşlar için tasarlanmış kaş kalemi.",
            colors: ["Siyah", "Açık Kahve", "Koyu Kahve"],
            tags: ["Doğal görünüm", "Kaş",]
        }
    ],
    "Makyaj Bazı": [
         {
            id: 27,
            name: "Gözenek Küçültücü Makyaj Bazı",
            image: "https://img.gratis.com/mnpadding/800/800/ffffff/h40/h8a/9303440621598/10186028_01.jpg",
            price: 150.00,
            rating: 4.5,
            description: "Gözenek görünümünü azaltan ve makyajın kalıcılığını artıran baz.",
            colors: ["Şeffaf"],
            tags: ["Gözenek Küçültücü", "Matlaştırıcı"]
        },
        {
            id: 28,
            name: "Nemlendirici Makyaj Bazı",
            image: "https://media.sephora.eu/content/dam/digital/pim/published/F/FENTY%20BEAUTY%20BY%20RIHANNA/517538/222999-media_swatch.jpg?scaleWidth=585&scaleHeight=585&scaleMode=fit",
            price: 140.00,
            rating: 4.7,
            description: "Kuru ciltler için makyaj öncesi nemlendirici baz.",
            colors: ["Şeffaf"],
            tags: ["Nemli","Vegan"]
        },
        {
            id: 29,
            name: "Işıltılı Makyaj Bazı",
            image: "https://img01.ztat.net/article/spp-media-p1/b1118ed0929c4a149a9348df2ec7907e/dfce452d31bd4890be5a5ab175366237.jpg?imwidth=1800&filter=packshot",
            price: 135.00,
            rating: 4.6,
            description: "Işıltı veren günlük makyaj bazı.",
            colors: ["Şeffaf"],
            tags: ["Işıltılı","Profesyonel"]
        }
        
    ]
};

// Ürün verilerini dışa aktar
export default products; 