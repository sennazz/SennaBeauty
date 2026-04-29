import products from './products.js';

// Sayfa durumu yönetimi için değişkenler
let currentPage = 'home'; // 'home' veya 'category'
let currentCategory = null;
let pageFirstLoad = true; // Sayfanın ilk yüklenip yüklenmediğini takip et
let isProcessing = false; // İşlem yapılıyor mu kontrol et (yeniden yüklemeyi önlemek için)

// Kullanıcı verileri
let userData = {
    categoryScores: {},
    preferences: {
        favoriteCategories: [],
        colorTone: 'neutral',
        makeupStyle: 'natural',
        skinType: 'normal',
        skinTone: 'medium',
        makeupFrequency: 'daily',
        productStyle: 'trending',
        notifications: [],
        productCount: 8
    },
    viewedProducts: [],
    purchasedProducts: []
};

// Örnek yorumlar (ürün ID'sine göre)
const productComments = {
    1: [
        {
            id: 1,
            author: "Ayşe Yılmaz",
            date: "2023-10-15",
            rating: 5,
            text: "Çok güzel bir ürün! Rengi tam istediğim gibi ve kalıcılığı harika. Kesinlikle tavsiye ederim.",
            likes: 12,
            liked: false
        },
        {
            id: 2, 
            author: "Zeynep Kaya",
            date: "2023-09-28",
            rating: 4,
            text: "Kaliteli bir ürün. Sadece biraz daha uzun süre kalıcı olmasını beklerdim.",
            likes: 5,
            liked: false
        }
    ],
    2: [
        {
            id: 3,
            author: "Elif Demir",
            date: "2023-10-10",
            rating: 5,
            text: "Rengine aşık oldum,istediğim gibi. Tekrar alacağım kesinlikle!",
            likes: 8,
            liked: false
        }
    ],
    3: [
        {
            id: 4,
            author: "Merve Ş.",
            date: "2023-10-05",
            rating: 3,
            text: "Ortalama bir ürün. Fiyatına göre idare eder ama daha iyileri var.",
            likes: 2,
            liked: false
        },
        {
            id: 5,
            author: "Büşra Yıldız",
            date: "2023-09-20",
            rating: 5, 
            text: "Favorim! Bu fiyata bu kalite inanılmaz. Herkese tavsiye ediyorum.",
            likes: 15,
            liked: false
        }
    ],
    4: [
        {
            id: 6,
            author: "Selin Öztürk",
            date: "2023-10-12",
            rating: 4,
            text: "Çok beğendim, kirpiklerimi güzelce uzatıyor ve hacim veriyor. Tek sıkıntı suya dayanıklı olmadığı için biraz dağılabiliyor.",
            likes: 7,
            liked: false
        }
    ],
    5: [
        {
            id: 7,
            author: "Deniz Acar",
            date: "2023-09-25",
            rating: 5,
            text: "İnanılmaz güzel renkler! Çok pigmentli ve karıştırması da çok kolay. Kesinlikle favorilerime girdi.",
            likes: 19,
            liked: false
        },
        {
            id: 8,
            author: "Gizem Çelik",
            date: "2023-10-05",
            rating: 4,
            text: "Renkleri çok canlı ve kalıcılığı da fena değil. Sadece bazı renkler bir miktar fallout yapabiliyor.",
            likes: 6,
            liked: false
        }
    ]
};

// Kategori ilişkilendirme (cross-selling için)
const relatedCategories = {
    "Fondöten": ["Kapatıcı", "Makyaj Bazı", "Aydınlatıcı"],
    "Ruj": ["Allık", "Aydınlatıcı", "Dudak Kalemi"],
    "Allık": ["Aydınlatıcı", "Far Paleti", "Fondöten"],
    "Maskara": ["Eyeliner", "Far Paleti", "Kaş Ürünü"],
    "Far Paleti": ["Eyeliner", "Maskara", "Allık"],
    "Kapatıcı": ["Fondöten", "Makyaj Bazı", "Aydınlatıcı"],
    "Kaş Ürünü": ["Maskara", "Eyeliner", "Far Paleti"],
    "Aydınlatıcı": ["Allık", "Fondöten", "Kapatıcı"],
    "Makyaj Bazı": ["Fondöten", "Kapatıcı", "Aydınlatıcı"]
};

// Global fonksiyon referanslarını sakla
const appFunctions = {};

// Kullanıcı dil tercihini sakla
let currentLanguage = localStorage.getItem('language') || 'tr';

// Sayfa yüklendiğinde çalışacak fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    // Kullanıcı verilerini localStorage'dan yükle
    loadUserData();
    
    // Kategorileri dinamik olarak oluştur
    setupCategories();
    
    // Modal event listener'ları ekle
    setupModalEvents();
    
    // Sepet sayısını güncelle
    updateCartCount();
    
    // Ana sayfayı göster (sayfa ilk açıldığında)
    renderCurrentPage();
    
    // Dil tercihini uygula (güvenli başlat)
    applyLanguage(currentLanguage);
    // Eğer applyLanguage bundan sonra dinamik eklenecek içerikte de gerekirse çağrılması için global erişim ata
    window.applyLanguage = applyLanguage;
    
    // Global erişim için fonksiyonları export et
    setupGlobalFunctions();
    
    // Sepet içeriğini yükle
    renderCart();

    // Sıkça Sorulan Sorular (FAQ) için accordion işlevselliği

    var faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var item = btn.parentElement;
        if(item.classList.contains('open')){
          item.classList.remove('open');
        } else {
          // Aynı anda yalnızca bir tane açık kalsın istiyorsan:
          document.querySelectorAll('.faq-item.open').forEach(function(openItem){
            openItem.classList.remove('open');
          });
          item.classList.add('open');
        }
      })
    });
});

// Global fonksiyon erişimini ayarla
function setupGlobalFunctions() {
    window.app = {
        showHome: function() {
            showHome();
        },
        selectCategory: function(category) {
            selectCategory(category);
        },
        addToCart: function(productId) {
            addToCart(productId);
        },
        closeProductModal: function() {
            closeProductModal();
        },
        showPreferenceModal: function() {
            showPreferenceModal();
        },
        closePreferenceModal: function() {
            closePreferenceModal();
        },
        savePreferences: function() {
            savePreferences();
        }
    };
    
    // Global fonksiyonları doğrudan window nesnesine ekle
    window.togglePreferencesPanel = togglePreferencesPanel;
    window.saveQuickPreferences = saveQuickPreferences;
    window.performSearch = performSearch;
    window.addComment = addComment;
    window.likeComment = likeComment;
    window.toggleLanguageDropdown = toggleLanguageDropdown;
    window.changeLanguage = changeLanguage;
    window.toggleCartPanel = toggleCartPanel;
    window.updateCartItemQuantity = updateCartItemQuantity;
    window.removeCartItem = removeCartItem;
}

// Ana işlemler

// Kullanıcı verilerini yükle
function loadUserData() {
    try {
        const savedData = localStorage.getItem('sennaBeautyUserData');
        if (savedData) {
            userData = JSON.parse(savedData);
        }
    } catch (error) {
        console.error("Kullanıcı verileri yüklenirken hata:", error);
        // Veri bozuksa sıfırla
        userData = {
            categoryScores: {},
            preferences: {
                favoriteCategories: [],
                colorTone: 'neutral',
                makeupStyle: 'natural',
                skinType: 'normal',
                skinTone: 'medium',
                makeupFrequency: 'daily',
                productStyle: 'trending',
                notifications: [],
                productCount: 8
            },
            viewedProducts: [],
            purchasedProducts: []
        };
    }
}

// Kullanıcı verilerini kaydet
function saveUserData() {
    try {
        localStorage.setItem('sennaBeautyUserData', JSON.stringify(userData));
    } catch (error) {
        console.error("Kullanıcı verileri kaydedilirken hata:", error);
    }
}

// Modal event'lerini ayarla
function setupModalEvents() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Kategorileri dinamik olarak oluştur
function setupCategories() {
    const categoriesContainer = document.getElementById('categories');
    if (!categoriesContainer) return;
    
    // Önce içeriği temizle
    categoriesContainer.innerHTML = '';
    
    // Ana sayfa linkini ekle
    const homeLink = document.createElement('li');
    homeLink.innerHTML = '<i class="fas fa-home"></i> Ana Sayfa';
    homeLink.addEventListener('click', showHome);
    categoriesContainer.appendChild(homeLink);
    
    // Kategorileri ekle
    Object.keys(products).forEach(category => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-tag"></i> ${category}`;
        li.addEventListener('click', function() {
            selectCategory(category);
        });
        categoriesContainer.appendChild(li);
    });
}

// Mevcut sayfayı renderla
function renderCurrentPage() {
    // İşlem devam ediyorsa çık
    if (isProcessing) return;
    
    isProcessing = true;
    
    const container = document.getElementById('product-list');
    const title = document.getElementById('main-title');
    const loading = document.getElementById('loading');
    
    if (!container || !title) {
        console.error('Gerekli DOM elementleri bulunamadı');
        isProcessing = false;
        return;
    }
    
    // Container içeriğini temizle
    container.innerHTML = '';
    
    // Yükleme göstergesi
    if (loading) {
        loading.style.display = 'flex';
        container.style.display = 'none';
    }
    
    try {
        if (currentPage === 'home') {
            // Ana sayfa için
            title.innerText = "Önerilen Ürünler";
            
            // Önerileri yükle
            setTimeout(() => {
                try {
                    let recommendedProducts = getRecommendedProducts();
                    
                    // HIZLI FİLTRE UYGULAMA - productStyle etiketiyle
                    const selectedStyle = userData.preferences.productStyle;
                    if (selectedStyle && selectedStyle !== 'trending') {
                        // Bütün ürünleri etiketlere göre filtrele
                        const filtered = recommendedProducts.filter(p => {
                             return p.tags && p.tags.map(tag => tag.toLowerCase()).includes(selectedStyle.toLowerCase());
                        });
                        if (filtered && filtered.length > 0) {
                            recommendedProducts = filtered;
                        }
                    }
                    // Kullanıcı tercihleri doğrultusunda ürün sayısını belirle
                    const productCount = userData.preferences.productCount || 8;
                    if (!recommendedProducts || recommendedProducts.length === 0) {
                        recommendedProducts = getPopularProducts(productCount);
                    }
                    
                    // Yükleme göstergesini kaldır
                    if (loading) {
                        loading.style.display = 'none';
                        container.style.display = 'grid';
                    }
                    
                    // Ürünleri görüntüle
                    recommendedProducts.forEach(product => {
                        if (product) createProductCard(product, container);
                    });
                } catch (error) {
                    console.error("Öneriler yüklenirken hata:", error);
                    container.innerHTML = '<p>Ürün önerileri yüklenirken bir sorun oluştu.</p>';
                }
                
                isProcessing = false;
            }, 10);
        }
        else if (currentPage === 'category' && currentCategory) {
            // Kategori sayfası için
            title.innerText = currentCategory;
            
            if (products[currentCategory] && products[currentCategory].length > 0) {
                // Kategori ürünlerini ekle
                products[currentCategory].forEach(product => {
                    if (product) createProductCard(product, container);
                });
                
                // Kategori skorunu artır (sadece kategori değiştiğinde)
                if (!userData.categoryScores[currentCategory]) {
                    userData.categoryScores[currentCategory] = 1;
                } else {
                    userData.categoryScores[currentCategory]++;
                }
                saveUserData();
            } else {
                container.innerHTML = '<p>Bu kategoride ürün bulunamadı.</p>';
            }
            
            // Yükleme göstergesini kaldır
            if (loading) {
                loading.style.display = 'none';
                container.style.display = 'grid';
            }
            
            isProcessing = false;
        }
    } catch (error) {
        console.error("Sayfa render edilirken hata:", error);
        
        // Hata durumunda UI'ı düzelt
        if (loading) {
            loading.style.display = 'none';
            container.style.display = 'grid';
        }
        
        container.innerHTML = '<p>Bir hata oluştu. Lütfen sayfayı yenileyin.</p>';
        isProcessing = false;
    }
}

// Ana sayfayı göster
function showHome() {
    // Zaten ana sayfadaysa ve aynı işlem çalışıyorsa çıkış yap
    if (currentPage === 'home' && isProcessing) return;
    
    currentPage = 'home';
    currentCategory = null;
    renderCurrentPage();
}

// Kategori seç
function selectCategory(category) {
    // Kategori geçerli değilse veya aynı kategorideyse ve işlem sürüyorsa işlemi iptal et
    if (!category || (currentPage === 'category' && currentCategory === category && isProcessing)) return;
    
    if (products[category]) {
        currentPage = 'category';
        currentCategory = category;
        renderCurrentPage();
    } else {
        console.error('Kategori bulunamadı:', category);
        showNotification('Kategori bulunamadı', 'error');
    }
}

// Ürün kartı oluştur
function createProductCard(product, container) {
    if (!product || !container) {
        console.error('Ürün kartı oluşturulamadı: Geçersiz ürün veya container');
        return;
    }

    const card = document.createElement('div');
    card.className = 'product-item';
    
    const category = getCategoryByProductId(product.id);
    const tag = product.tags && product.tags.length > 0 ? product.tags[0] : '';
    
    card.innerHTML = `
        ${tag ? `<div class="product-badge">${tag}</div>` : ''}
        <img src="${product.image}" alt="${product.name}" onerror="this.src='placeholder.jpg'">
        <div class="product-info">
            <h4 class="product-name">${product.name}</h4>
            ${category ? `<div class="product-category">${category}</div>` : ''}
            <div class="product-price">${product.price.toFixed(2)} TL</div>
            <div class="product-rating">${generateRatingStars(product.rating)}</div>
        </div>
    `;
    
    card.addEventListener('click', function() {
        showProductModal(product.id);
    });
    
    container.appendChild(card);
}

// Tercih modalını göster
function showPreferenceModal() {
    const modal = document.getElementById('preference-modal');
    const form = document.getElementById('preference-form');
    
    if (!modal || !form) return;
    
    // Kategori tercihlerini doldur
    form.querySelectorAll('input[name="pref-products"]').forEach(checkbox => {
        checkbox.checked = userData.preferences.favoriteCategories.includes(checkbox.value);
    });
    
    // Yeni tercihler: Cilt tipi, cilt tonu, makyaj sıklığı, ürün stili
    const skinTypeSelect = form.querySelector('select[name="skin-type"]');
    const skinToneSelect = form.querySelector('select[name="skin-tone"]');
    const makeupFrequencySelect = form.querySelector('select[name="makeup-frequency"]');
    const productStyleSelect = form.querySelector('select[name="product-style"]');
    
    if (skinTypeSelect) skinTypeSelect.value = userData.preferences.skinType || 'normal';
    if (skinToneSelect) skinToneSelect.value = userData.preferences.skinTone || 'medium';
    if (makeupFrequencySelect) makeupFrequencySelect.value = userData.preferences.makeupFrequency || 'daily';
    if (productStyleSelect) productStyleSelect.value = userData.preferences.productStyle || 'trending';
    
    // Renk tonu ve makyaj stili
    const colorToneSelect = form.querySelector('select[name="color-tone"]');
    const makeupStyleSelect = form.querySelector('select[name="makeup-style"]');
    
    if (colorToneSelect) colorToneSelect.value = userData.preferences.colorTone || 'neutral';
    if (makeupStyleSelect) makeupStyleSelect.value = userData.preferences.makeupStyle || 'natural';
    
    // Bildirim tercihleri
    form.querySelectorAll('input[name="pref-notifications"]').forEach(checkbox => {
        checkbox.checked = userData.preferences.notifications && 
                          userData.preferences.notifications.includes(checkbox.value);
    });
    
    // Ürün sayısı
    const productCountSelect = form.querySelector('select[name="product-count"]');
    if (productCountSelect && userData.preferences.productCount) {
        productCountSelect.value = userData.preferences.productCount.toString();
    }
    
    modal.style.display = 'block';
}

// Tercih modalını kapat
function closePreferenceModal() {
    const modal = document.getElementById('preference-modal');
    if (modal) modal.style.display = 'none';
}

// Tercihleri kaydet
function savePreferences() {
    const form = document.getElementById('preference-form');
    if (!form) return;
    
    // Favori kategoriler
    const categoryCheckboxes = form.querySelectorAll('input[name="pref-products"]:checked');
    userData.preferences.favoriteCategories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    // Yeni tercihler: Cilt tipi, cilt tonu, makyaj sıklığı, ürün stili
    const skinTypeSelect = form.querySelector('select[name="skin-type"]');
    const skinToneSelect = form.querySelector('select[name="skin-tone"]');
    const makeupFrequencySelect = form.querySelector('select[name="makeup-frequency"]');
    const productStyleSelect = form.querySelector('select[name="product-style"]');
    
    if (skinTypeSelect) userData.preferences.skinType = skinTypeSelect.value;
    if (skinToneSelect) userData.preferences.skinTone = skinToneSelect.value;
    if (makeupFrequencySelect) userData.preferences.makeupFrequency = makeupFrequencySelect.value;
    if (productStyleSelect) userData.preferences.productStyle = productStyleSelect.value;
    
    // Renk tonu ve makyaj stili
    const colorToneSelect = form.querySelector('select[name="color-tone"]');
    const makeupStyleSelect = form.querySelector('select[name="makeup-style"]');
    
    if (colorToneSelect) userData.preferences.colorTone = colorToneSelect.value;
    if (makeupStyleSelect) userData.preferences.makeupStyle = makeupStyleSelect.value;
    
    // Bildirim tercihleri
    const notificationCheckboxes = form.querySelectorAll('input[name="pref-notifications"]:checked');
    userData.preferences.notifications = Array.from(notificationCheckboxes).map(cb => cb.value);
    
    // Gösterilecek ürün sayısı
    const productCountSelect = form.querySelector('select[name="product-count"]');
    if (productCountSelect) {
        userData.preferences.productCount = parseInt(productCountSelect.value, 10);
    }
    
    saveUserData();
    closePreferenceModal();
    
    // Ana sayfadaysa önerileri güncelle
    if (currentPage === 'home') {
        renderCurrentPage();
    }
    
    // Kullanıcıya bildirim göster
    showNotification('Tercihleriniz başarıyla kaydedildi!');
}

// Ürün modalını göster
function showProductModal(productId) {
    if (!productId) return;
    
    const modal = document.getElementById('product-modal');
    const product = getProductById(productId);
    
    if (!product || !modal) return;
    
    try {
        // Ürün detaylarını oluştur
        const modalContent = document.getElementById('product-modal-content');
        if (!modalContent) return;
        
        modalContent.innerHTML = `
            <div class="product-modal-container">
                <div class="product-modal-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='placeholder.jpg'">
                </div>
                <div class="product-modal-details">
                    <h3>${product.name}</h3>
                    <div class="product-price">${product.price.toFixed(2)} TL</div>
                    <div class="product-rating">
                        ${generateRatingStars(product.rating)}
                        <span>${product.rating}/5</span>
                    </div>
                    <div class="product-colors">
                        <strong>Renk Seçenekleri:</strong> 
                        ${product.colors && product.colors.length > 0 ? product.colors.join(', ') : 'Belirtilmemiş'}
                    </div>
                    <div class="product-description">
                        <p>${product.description || 'Ürün açıklaması bulunmuyor.'}</p>
                    </div>
                    <div class="product-actions">
                        <button onclick="window.app.addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Sepete Ekle
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Yorumları göster
        displayComments(product.id);
        
        modal.style.display = 'block';
        
        // Ürün görüntüleme geçmişine ekle ve kategori puanını artır
        // Aynı ürüne tekrar baktığında bile listede en sona ekle
        userData.viewedProducts = userData.viewedProducts.filter(id => id !== product.id);
        userData.viewedProducts.push(product.id);
        
        // Gösterilen ürünlerin sayısını sınırla (en son 20 ürün)
        if (userData.viewedProducts.length > 20) {
            userData.viewedProducts = userData.viewedProducts.slice(-20);
        }
        
        // Görüntülenen ürünün kategorisini de puanla
        const category = getCategoryByProductId(product.id);
        if (category) {
            if (!userData.categoryScores[category]) {
                userData.categoryScores[category] = 1;
            } else {
                userData.categoryScores[category]++;
            }
        }
        
        // Verileri kaydet
        saveUserData();
        
    } catch (error) {
        console.error("Ürün modalı gösterilirken hata:", error);
        showNotification("Ürün detayları yüklenirken bir sorun oluştu.", "error");
    }
}

// Ürün modalını kapat
function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (modal) modal.style.display = 'none';
}

// ID'ye göre ürün bul
function getProductById(id) {
    if (!id) return null;
    
    for (const category in products) {
        const product = products[category].find(p => p.id === id);
        if (product) return product;
    }
    return null;
}

// Ürün ID'sine göre kategori bul
function getCategoryByProductId(id) {
    if (!id) return null;
    
    for (const category in products) {
        if (products[category].some(p => p.id === id)) {
            return category;
        }
    }
    return null;
}

// Rating yıldızları oluştur
function generateRatingStars(rating) {
    if (isNaN(rating)) rating = 0;
    
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Sepete ürün ekle
function addToCart(productId) {
    if (!productId) return;
    
    const product = getProductById(productId);
    if (!product) return;

    try {
        // Cart verilerini localStorage'dan al
        let cart = JSON.parse(localStorage.getItem('sennaBeautyCart')) || [];
        
        // Ürün zaten sepette var mı kontrol et
        const existingProduct = cart.find(item => item.id === productId);
        
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        // Sepeti güncelle
        localStorage.setItem('sennaBeautyCart', JSON.stringify(cart));
        
        // Kullanıcıya bildirim göster
        showNotification(`${product.name} sepete eklendi!`);
        
        // Sepet sayısını ve içeriğini güncelle
        updateCartCount();
        renderCart();
    } catch (error) {
        console.error("Sepete eklenirken hata:", error);
        showNotification("Ürün sepete eklenirken bir sorun oluştu.", "error");
    }
}

// Bildirim göster
function showNotification(message, type = 'success') {
    if (!message) return;
    
    try {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = message;
        
        // Notification container'ı kontrol et veya oluştur
        let container = document.querySelector('.notification-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
        
        // Bildirimi ekle
        container.appendChild(notification);
        
        // Animasyon ekle
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // 3 saniye sonra bildirimi kaldır
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    } catch (error) {
        console.error("Bildirim gösterilirken hata:", error);
    }
}

// Sepet sayısını güncelle
function updateCartCount() {
    try {
        const cart = JSON.parse(localStorage.getItem('sennaBeautyCart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
        
        // Sepet sayısı göstergesini güncelle
        const cartBadge = document.querySelector('.cart-badge');
        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
        }
    } catch (error) {
        console.error("Sepet sayısı güncellenirken hata:", error);
    }
}

// Makine öğrenmesi tabanlı öneri algoritması
function getRecommendedProducts() {
    try {
        // Kullanıcı tercih ettiği sayıda ürün gösterme
        const maxRecommendations = userData.preferences.productCount || 8;
        const scoredProducts = [];

        // Ağırlıklar
        const weights = {
            favoriteCategory: 3,
            viewedProduct: 7,
            viewedCategory: 5,
            purchasedCategory: 4, 
            relatedToViewed: 6,
            relatedToPurchased: 3,
            highRating: 1.5,
            userColorToneMatch: 2,
            userStyleMatch: 2
        };

        // Görüntülenen ürünlerin kategorilerini al
        const viewedCategories = (userData.viewedProducts || [])
            .map(id => getCategoryByProductId(id))
            .filter(cat => cat !== null);

        // Görüntülenen ürünlerle ilgili kategorileri al
        const relatedToViewedCategories = [];
        viewedCategories.forEach(cat => {
            if (relatedCategories[cat]) {
                relatedToViewedCategories.push(...relatedCategories[cat]);
            }
        });

        // Tekrarları kaldır
        const uniqueViewedCategories = [...new Set(viewedCategories)];
        const uniqueRelatedCategories = [...new Set(relatedToViewedCategories)];

        // Tüm ürünleri puanla
        for (const category in products) {
            if (!products[category] || !Array.isArray(products[category])) continue;
            
            products[category].forEach(product => {
                if (!product || typeof product !== 'object') return;
                
                let score = 0;

                // 1. Daha önce görüntülenen ürün
                if (userData.viewedProducts && userData.viewedProducts.includes(product.id)) {
                    score += weights.viewedProduct;
                }

                // 2. Favori Kategoriler
                if (userData.preferences && userData.preferences.favoriteCategories && 
                    userData.preferences.favoriteCategories.includes(category)) {
                    score += weights.favoriteCategory;
                }

                // 3. Görüntülenen Kategoriler
                if (uniqueViewedCategories.includes(category)) {
                    score += weights.viewedCategory;
                }

                // 4. Görüntülenen ürünlere benzer kategoriler
                if (uniqueRelatedCategories.includes(category)) {
                    score += weights.relatedToViewed;
                }

                // 5. Satın Alınan Kategoriler
                const purchasedCategories = (userData.purchasedProducts || [])
                    .map(id => getCategoryByProductId(id))
                    .filter(cat => cat !== null);
                    
                if (purchasedCategories.includes(category)) {
                    score += weights.purchasedCategory;
                }

                // 6. Satın Alınan Ürünlerle İlgili Kategoriler
                purchasedCategories.forEach(purchasedCat => {
                    if (relatedCategories[purchasedCat] && relatedCategories[purchasedCat].includes(category)) {
                        score += weights.relatedToPurchased;
                    }
                });
                
                // 7. Yüksek Ürün Puanı
                if (product.rating && product.rating >= 4.5) {
                    score += (product.rating - 4.0) * weights.highRating; 
                }

                // 8. Kullanıcı Renk Tonu Tercihi
                if (userData.preferences && userData.preferences.colorTone && 
                    product.tags && product.tags.includes(userData.preferences.colorTone)) { 
                    score += weights.userColorToneMatch;
                }
                
                // 9. Kullanıcı Makyaj Stili Tercihi
                if (userData.preferences && userData.preferences.makeupStyle && 
                    product.tags && product.tags.includes(userData.preferences.makeupStyle)) {
                    score += weights.userStyleMatch;
                }
                
                // 10. Kategoriye Özel Puan
                if (userData.categoryScores && userData.categoryScores[category]) {
                    score += userData.categoryScores[category] * 1.0;
                }

                // Puanı 0'dan büyükse listeye ekle
                if (score > 0) {
                    scoredProducts.push({ product, score, category });
                }
            });
        }

        // En son görüntülenen ürünle aynı kategoriden en az 1 ürün garantile
        if (userData.viewedProducts && userData.viewedProducts.length > 0) {
            const lastViewedProductId = userData.viewedProducts[userData.viewedProducts.length - 1];
            const lastViewedCategory = getCategoryByProductId(lastViewedProductId);
            
            if (lastViewedCategory && products[lastViewedCategory]) {
                // Son görüntülenen ürünü hariç tut
                const otherProductsInCategory = products[lastViewedCategory]
                    .filter(p => p && p.id !== lastViewedProductId)
                    .map(p => ({ 
                        product: p, 
                        score: 100, // Yüksek puan ver
                        category: lastViewedCategory 
                    }));
                    
                // En fazla 2 ürün ekle
                if (otherProductsInCategory.length > 0) {
                    scoredProducts.push(...otherProductsInCategory.slice(0, 2));
                }
            }
        }

        // Puanı en yüksek olanları sırala
        scoredProducts.sort((a, b) => b.score - a.score);

        const finalRecommendations = [];
        const recommendedIds = new Set();
        const recommendedCategories = new Set();

        // Her kategori için en az bir ürün eklemeye çalış
        for (const item of scoredProducts) {
            if (finalRecommendations.length >= maxRecommendations) break;
            
            // Henüz bu kategoriden bir ürün eklenmediyse ekle
            if (!recommendedCategories.has(item.category) && !recommendedIds.has(item.product.id)) {
                finalRecommendations.push(item.product);
                recommendedIds.add(item.product.id);
                recommendedCategories.add(item.category);
            }
        }
        
        // Kalan boşlukları en yüksek puanlı ürünlerle doldur
        for (const item of scoredProducts) {
            if (finalRecommendations.length >= maxRecommendations) break;
            
            // Önerilenler listesine eklemeden önce kontrol et
            if (!recommendedIds.has(item.product.id)) {
                finalRecommendations.push(item.product);
                recommendedIds.add(item.product.id);
            }
        }
        
        // Eğer yeterli kişisel öneri yoksa popüler ürünlerle doldur
        if (finalRecommendations.length < maxRecommendations) {
            const popularProducts = getPopularProducts(maxRecommendations);
            popularProducts.forEach(p => {
                if (finalRecommendations.length < maxRecommendations && p && !recommendedIds.has(p.id)) {
                    finalRecommendations.push(p);
                    recommendedIds.add(p.id);
                }
            });
        }

        return finalRecommendations;
    } catch (error) {
        console.error("Öneri algoritması hatası:", error);
        return [];
    }
}

// Popüler ürünleri getir
function getPopularProducts(limit = 4) {
    try {
        const allProducts = [];
        
        // Tüm ürünleri tek bir diziye topla
        for (const category in products) {
            if (products[category] && Array.isArray(products[category])) {
                products[category].forEach(product => {
                    if (product) {
                        allProducts.push({
                            ...product,
                            popularity: calculatePopularity(product)
                        });
                    }
                });
            }
        }
        
        // Popülerliğe göre sırala
        allProducts.sort((a, b) => b.popularity - a.popularity);
        
        // İstenilen sayıda ürün döndür
        return allProducts.slice(0, limit);
    } catch (error) {
        console.error("Popüler ürünler alınırken hata:", error);
        return [];
    }
}

// Popülerlik hesaplama
function calculatePopularity(product) {
    if (!product) return 0;
    
    let popularity = 0;
    
    // Ürün puanına göre popülerlik hesapla
    popularity += (product.rating || 0) * 2;
    
    // Görüntülenme sayısına göre popülerlik ekle
    if (userData.viewedProducts) {
        const viewCount = userData.viewedProducts.filter(id => id === product.id).length;
        popularity += viewCount * 0.5;
    }
    
    // Satın alınma durumuna göre popülerlik ekle
    if (userData.purchasedProducts) {
        const purchaseCount = userData.purchasedProducts.filter(id => id === product.id).length;
        popularity += purchaseCount * 3;
    }
    
    return popularity;
}

// Tercih panelini aç/kapat
function togglePreferencesPanel() {
    const panel = document.getElementById('preferences-panel');
    if (!panel) return;
    
    const isVisible = panel.style.display === 'block';
    
    if (!isVisible) {
        // Panel kapalıysa, kullanıcı verilerini yükle
        const form = document.getElementById('pref-quick-form');
        if (form) {
            // Cilt tipi, cilt tonu, makyaj sıklığı, ürün stili
            const skinTypeSelect = form.querySelector('select[name="skin-type"]');
            const skinToneSelect = form.querySelector('select[name="skin-tone"]');
            const makeupFrequencySelect = form.querySelector('select[name="makeup-frequency"]');
            const productStyleSelect = form.querySelector('select[name="product-style"]');
            
            if (skinTypeSelect) skinTypeSelect.value = userData.preferences.skinType || 'normal';
            if (skinToneSelect) skinToneSelect.value = userData.preferences.skinTone || 'medium';
            if (makeupFrequencySelect) makeupFrequencySelect.value = userData.preferences.makeupFrequency || 'daily';
            if (productStyleSelect) productStyleSelect.value = userData.preferences.productStyle || 'trending';
        }
        
        panel.style.display = 'block';
    } else {
        panel.style.display = 'none';
    }
}

// Hızlı tercih panelinden tercihleri kaydet
function saveQuickPreferences() {
    const form = document.getElementById('pref-quick-form');
    if (!form) return;
    
    // Yeni tercihler: Cilt tipi, cilt tonu, makyaj sıklığı, ürün stili
    const skinTypeSelect = form.querySelector('select[name="skin-type"]');
    const skinToneSelect = form.querySelector('select[name="skin-tone"]');
    const makeupFrequencySelect = form.querySelector('select[name="makeup-frequency"]');
    const productStyleSelect = form.querySelector('select[name="product-style"]');
    
    if (skinTypeSelect) userData.preferences.skinType = skinTypeSelect.value;
    if (skinToneSelect) userData.preferences.skinTone = skinToneSelect.value;
    if (makeupFrequencySelect) userData.preferences.makeupFrequency = makeupFrequencySelect.value;
    if (productStyleSelect) userData.preferences.productStyle = productStyleSelect.value;
    
    saveUserData();
    togglePreferencesPanel(); // Paneli kapat
    
    // Ana sayfadaysa önerileri güncelle
    if (currentPage === 'home') {
        renderCurrentPage();
    }
    
    // Kullanıcıya bildirim göster
    showNotification('Tercihleriniz başarıyla kaydedildi!');
}

// Arama işlemini gerçekleştir
function performSearch() {
    const searchTerm = document.getElementById('search-input').value.trim().toLowerCase();
    if (!searchTerm) return false;
    
    // Sayfayı arama sonuçları moduna getir
    currentPage = 'search';
    currentCategory = null;
    
    const container = document.getElementById('product-list');
    const title = document.getElementById('main-title');
    const loading = document.getElementById('loading');
    
    if (!container || !title) {
        console.error('Gerekli DOM elementleri bulunamadı');
        return false;
    }
    
    // Başlığı ve içeriği temizle
    title.innerText = `"${searchTerm}" için Arama Sonuçları`;
    container.innerHTML = '';
    
    // Yükleme göstergesi
    if (loading) {
        loading.style.display = 'flex';
        container.style.display = 'none';
    }
    
    try {
        // Arama sonuçlarını bul
        const searchResults = searchProducts(searchTerm);
        
        // Yükleme göstergesini kaldır
        if (loading) {
            loading.style.display = 'none';
            container.style.display = 'grid';
        }
        
        // Sonuçları göster
        if (searchResults.length > 0) {
            searchResults.forEach(product => {
                if (product) createProductCard(product, container);
            });
        } else {
            container.innerHTML = `
                <div class="search-results">
                    <p>Üzgünüz, "${searchTerm}" için sonuç bulunamadı.</p>
                    <p>Farklı anahtar kelimeler deneyebilir veya kategorilere göz atabilirsiniz.</p>
                </div>
            `;
        }
    } catch (error) {
        console.error("Arama yapılırken hata:", error);
        container.innerHTML = '<p>Arama sırasında bir sorun oluştu. Lütfen tekrar deneyin.</p>';
        
        if (loading) {
            loading.style.display = 'none';
            container.style.display = 'block';
        }
    }
    
    return false; // Formun normal submit işlemini engelle
}

// Ürünleri ara
function searchProducts(term) {
    if (!term) return [];
    
    const results = [];
    term = term.toLowerCase();
    
    // Tüm kategorilerdeki ürünleri kontrol et
    for (const category in products) {
        if (!products[category] || !Array.isArray(products[category])) continue;
        
        // Kategori adında arama
        const categoryMatches = category.toLowerCase().includes(term);
        
        products[category].forEach(product => {
            if (!product) return;
            
            // Ürün adı, açıklaması, etiketlerinde veya kategorisinde ara
            const nameMatch = product.name && product.name.toLowerCase().includes(term);
            const descMatch = product.description && product.description.toLowerCase().includes(term);
            
            // Ürün etiketlerinde ara
            let tagMatch = false;
            if (product.tags && Array.isArray(product.tags)) {
                tagMatch = product.tags.some(tag => tag.toLowerCase().includes(term));
            }
            
            // Ürün renklerinde ara
            let colorMatch = false;
            if (product.colors && Array.isArray(product.colors)) {
                colorMatch = product.colors.some(color => color.toLowerCase().includes(term));
            }
            
            // Herhangi bir eşleşme varsa sonuçlara ekle
            if (nameMatch || descMatch || tagMatch || colorMatch || categoryMatches) {
                results.push(product);
            }
        });
    }
    
    return results;
}

// Ürün bildirimleri için CSS eklemesi
const style = document.createElement('style');
style.textContent = `
.notification-container {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.notification {
    background: var(--primary-color, #ff6b6b);
    color: white;
    padding: 12px 24px;
    border-radius: 30px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s, transform 0.3s;
}

.notification.show {
    opacity: 1;
    transform: translateY(0);
}

.notification.success {
    background-color: #4CAF50;
}

.notification.error {
    background-color: #f44336;
}

.notification.warning {
    background-color: #ff9800;
}
`;
document.head.appendChild(style);

// Yorumları göster
function displayComments(productId) {
    const commentsContainer = document.getElementById('comments-container');
    if (!commentsContainer) return;
    
    commentsContainer.innerHTML = '';
    
    const comments = productComments[productId] || [];
    
    if (comments.length === 0) {
        commentsContainer.innerHTML = `
            <div class="no-comments">
                <p>Bu ürün için henüz yorum yapılmamış.</p>
                <p>İlk yorumu siz yapın!</p>
            </div>
        `;
        return;
    }
    
    comments.forEach(comment => {
        const commentElement = createCommentElement(comment, productId);
        commentsContainer.appendChild(commentElement);
    });
}

// Yorum elementi oluştur
function createCommentElement(comment, productId) {
    const commentDiv = document.createElement('div');
    commentDiv.className = 'comment';
    commentDiv.dataset.id = comment.id;
    
    const date = new Date(comment.date);
    const formattedDate = `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
    
    commentDiv.innerHTML = `
        <div class="comment-header">
            <div class="comment-author">${comment.author}</div>
            <div class="comment-date">${formattedDate}</div>
        </div>
        <div class="comment-rating">${generateRatingStars(comment.rating)}</div>
        <div class="comment-text">${comment.text}</div>
        <div class="comment-actions">
            <div class="comment-like ${comment.liked ? 'liked' : ''}" onclick="likeComment(${comment.id}, ${productId})">
                <i class="fas fa-thumbs-up"></i> <span>${comment.likes}</span>
            </div>
        </div>
    `;
    
    return commentDiv;
}

// Yorum ekle
function addComment() {
    const productModalContent = document.getElementById('product-modal-content');
    if (!productModalContent) return false;
    
    const productId = getDisplayedProductId();
    if (!productId) {
        showNotification("Yorum eklenirken bir sorun oluştu.", "error");
        return false;
    }
    
    const nameInput = document.getElementById('comment-name');
    const textInput = document.getElementById('comment-text');
    const ratingInput = document.querySelector('input[name="comment-rating"]:checked');
    
    if (!nameInput || !textInput) return false;
    
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    const rating = ratingInput ? parseInt(ratingInput.value) : 5; // Varsayılan olarak 5 yıldız
    
    if (!name || !text) {
        showNotification("Lütfen tüm alanları doldurun.", "warning");
        return false;
    }
    
    // Yeni yorum nesnesi oluştur
    const newComment = {
        id: Date.now(), // Benzersiz ID için timestamp kullan
        author: name,
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD formatında bugünün tarihi
        rating: rating,
        text: text,
        likes: 0,
        liked: false
    };
    
    // Yorumu kaydet
    if (!productComments[productId]) {
        productComments[productId] = [];
    }
    
    productComments[productId].unshift(newComment); // Yeni yorumu en üste ekle
    
    // Yorumları güncelle ve formu temizle
    displayComments(productId);
    nameInput.value = '';
    textInput.value = '';
    if (ratingInput) ratingInput.checked = false;
    
    showNotification("Yorumunuz eklendi. Teşekkür ederiz!", "success");
    
    return false; // Formun submit işlemini engelle
}

// Yorumu beğen
function likeComment(commentId, productId) {
    if (!productComments[productId]) return;
    
    const comment = productComments[productId].find(c => c.id === commentId);
    if (!comment) return;
    
    if (!comment.liked) {
        comment.likes++;
        comment.liked = true;
    } else {
        comment.likes--;
        comment.liked = false;
    }
    
    // Yorumları güncelle
    displayComments(productId);
}

// Şu anda gösterilen ürünün ID'sini al
function getDisplayedProductId() {
    try {
        const addToCartButton = document.querySelector('.product-actions button');
        if (!addToCartButton) return null;
        
        const onclickAttr = addToCartButton.getAttribute('onclick');
        if (!onclickAttr) return null;
        
        const match = onclickAttr.match(/addToCart\((\d+)\)/);
        return match ? parseInt(match[1]) : null;
    } catch (error) {
        console.error("Görüntülenen ürün ID'si alınırken hata:", error);
        return null;
    }
}

// Dil dropdown menüsünü aç/kapat
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('language-dropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Dil değiştir
function changeLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') return;
    
    currentLanguage = lang;
    
    // Dil tercihini localStorage'a kaydet
    localStorage.setItem('language', lang);
    
    // Dil değişimini uygula
    applyLanguage(lang);
    
    // Dropdown'ı kapat
    const dropdown = document.getElementById('language-dropdown');
    if (dropdown) {
        dropdown.classList.remove('show');
    }
    
    // Kullanıcıya bildirim göster
    const langName = lang === 'tr' ? 'Türkçe' : 'English';
    showNotification(`${langName} diline geçildi.`);
}

// Dil değişimini tüm sayfa içeriğine uygula
function applyLanguage(lang) {
    // Geçerli dil butonunu güncelle
    const currentLangElement = document.getElementById('current-lang');
    if (currentLangElement) {
        currentLangElement.textContent = lang.toUpperCase();
    }
    
    // Tüm çevirilebilir metinleri güncelle
    const langElements = document.querySelectorAll('.lang-text');
    langElements.forEach(el => {
        const trText = el.getAttribute('data-tr');
        const enText = el.getAttribute('data-en');
        
        if (lang === 'tr' && trText) {
            el.textContent = trText;
        } else if (lang === 'en' && enText) {
            el.textContent = enText;
        }
    });
    
    // Placeholder metinlerini güncelle
    const inputElements = document.querySelectorAll('input[data-tr-placeholder], textarea[data-tr-placeholder]');
    inputElements.forEach(el => {
        const trPlaceholder = el.getAttribute('data-tr-placeholder');
        const enPlaceholder = el.getAttribute('data-en-placeholder');
        
        if (lang === 'tr' && trPlaceholder) {
            el.placeholder = trPlaceholder;
        } else if (lang === 'en' && enPlaceholder) {
            el.placeholder = enPlaceholder;
        }
    });
    
    // Sayfa başlığını güncelle
    document.title = lang === 'tr' ? 
        'SennaBeauty - Kişiselleştirilmiş Makyaj Önerileri' : 
        'SennaBeauty - Personalized Makeup Recommendations';
}

// Sayfa tıklamaları için event listener (dropdown'ı kapatmak için)
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('language-dropdown');
    const langBtn = document.getElementById('lang-btn');
    
    if (dropdown && dropdown.classList.contains('show') && 
        !dropdown.contains(event.target) && 
        langBtn && !langBtn.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Sepet panel aç/kapat
function toggleCartPanel() {
    const panel = document.getElementById('cart-panel');
    if (!panel) return;
    
    const isVisible = panel.classList.contains('show');
    
    if (!isVisible) {
        // Tüm açık panelleri kapat
        const allPanels = document.querySelectorAll('.language-dropdown.show, .preferences-panel[style*="display: block"]');
        allPanels.forEach(p => {
            if (p.classList.contains('language-dropdown')) {
                p.classList.remove('show');
            } else {
                p.style.display = 'none';
            }
        });
        
        // Sepeti göster
        panel.classList.add('show');
        
        // Sepet içeriğini güncelle
        renderCart();
    } else {
        panel.classList.remove('show');
    }
}

// Sepet içeriğini güncelle
function renderCart() {
    try {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartEmptyContainer = document.getElementById('cart-empty');
        const cartTotalPrice = document.getElementById('cart-total-price');
        
        if (!cartItemsContainer || !cartEmptyContainer || !cartTotalPrice) return;
        
        // Sepet verilerini al
        const cart = JSON.parse(localStorage.getItem('sennaBeautyCart')) || [];
        
        // Sepet boşsa
        if (cart.length === 0) {
            cartItemsContainer.style.display = 'none';
            cartEmptyContainer.style.display = 'block';
            cartTotalPrice.textContent = '0.00 TL';
            return;
        }
        
        // Sepet dolu ise
        cartItemsContainer.style.display = 'block';
        cartEmptyContainer.style.display = 'none';
        
        // Sepet içeriğini temizle
        cartItemsContainer.innerHTML = '';
        
        // Toplam fiyat
        let totalPrice = 0;
        
        // Sepetteki her ürün için
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.setAttribute('data-id', item.id);
            
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='placeholder.jpg'">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)} TL</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" onclick="updateCartItemQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" onclick="updateCartItemQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeCartItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Toplam tutarı güncelle
        cartTotalPrice.textContent = totalPrice.toFixed(2) + ' TL';
        
    } catch (error) {
        console.error("Sepet içeriği güncellenirken hata:", error);
    }
}

// Ürün miktarını güncelle
function updateCartItemQuantity(productId, change) {
    try {
        // Sepet verilerini al
        let cart = JSON.parse(localStorage.getItem('sennaBeautyCart')) || [];
        
        // Ürünü bul
        const productIndex = cart.findIndex(item => item.id === productId);
        if (productIndex === -1) return;
        
        // Miktarı güncelle
        cart[productIndex].quantity += change;
        
        // Miktar 0 veya altındaysa ürünü sepetten kaldır
        if (cart[productIndex].quantity <= 0) {
            cart.splice(productIndex, 1);
        }
        
        // Sepeti güncelle
        localStorage.setItem('sennaBeautyCart', JSON.stringify(cart));
        
        // Sepet sayısını ve içeriğini güncelle
        updateCartCount();
        renderCart();
        
    } catch (error) {
        console.error("Sepet ürün miktarı güncellenirken hata:", error);
    }
}

// Ürünü sepetten kaldır
function removeCartItem(productId) {
    try {
        // Sepet verilerini al
        let cart = JSON.parse(localStorage.getItem('sennaBeautyCart')) || [];
        
        // Ürünü filtrele
        cart = cart.filter(item => item.id !== productId);
        
        // Sepeti güncelle
        localStorage.setItem('sennaBeautyCart', JSON.stringify(cart));
        
        // Sepet sayısını ve içeriğini güncelle
        updateCartCount();
        renderCart();
        
        // Kullanıcıya bildirim göster
        showNotification("Ürün sepetten kaldırıldı.");
        
    } catch (error) {
        console.error("Sepetten ürün kaldırılırken hata:", error);
    }
}

// Sayfa tıklamaları için event listener (dropdown'ı kapatmak için)
document.addEventListener('click', function(event) {
    // Dil değiştirici kontrolü
    const langDropdown = document.getElementById('language-dropdown');
    const langBtn = document.getElementById('lang-btn');
    
    if (langDropdown && langDropdown.classList.contains('show') && 
        !langDropdown.contains(event.target) && 
        langBtn && !langBtn.contains(event.target)) {
        langDropdown.classList.remove('show');
    }
    
    // Sepet paneli kontrolü
    const cartPanel = document.getElementById('cart-panel');
    const cartBtn = document.getElementById('cart-btn');
    
    if (cartPanel && cartPanel.classList.contains('show') && 
        !cartPanel.contains(event.target) && 
        cartBtn && !cartBtn.contains(event.target)) {
        cartPanel.classList.remove('show');
    }
});