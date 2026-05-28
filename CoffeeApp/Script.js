// --- 1. MENÜ VERİLERİ (Görselsiz, Temiz Liste) ---
const menuRawData = {
    "Sıcak Kahveler": [
        { name: "Espresso (Single)", price: 135 }, { name: "Espresso (Duble)", price: 175 }, { name: "Espresso Con Panna", price: 165 }, { name: "Americano", price: 180 }, { name: "Latte", price: 210 }, { name: "Cappucino", price: 210 }, { name: "Flat White", price: 210 }, { name: "Cortado", price: 210 }, { name: "Vanilya Latte", price: 220 }, { name: "Toffee Nut Latte", price: 220 }, { name: "Raspberry Mocha", price: 220 }, { name: "Mocha", price: 220 }, { name: "White Mocha", price: 220 }, { name: "Karamel Machiato", price: 220 }, { name: "Black & White Mocha", price: 220 }, { name: "Filtre Kahve", price: 175 }, { name: "Sütlü Filtre Kahve", price: 185 }, { name: "Chai Tea Latte", price: 190 }
    ],
    "Türk Kahvesi": [
        { name: "Türk Kahvesi", price: 150 }, { name: "Duble Türk Kahvesi", price: 200 }, { name: "Sütlü Türk Kahvesi", price: 190 }
    ],
    "Third Wave Coffee": [
        { name: "Chemex (Tek)", price: 220 }, { name: "Chemex (Çift)", price: 400 }, { name: "V60 (Tek)", price: 220 }, { name: "V60 (Çift)", price: 400 }, { name: "Japanese Drip (Tek)", price: 230 }, { name: "Japanese Drip (Çift)", price: 420 }
    ],
    "Sıcak İçecekler": [
        { name: "Çay", price: 50 }, { name: "Duble Çay", price: 80 }, { name: "Ballı Süt", price: 150 }, { name: "Salep", price: 180 }, { name: "Sıcak Çikolata", price: 180 }, { name: "Sıcak Çikolata Marshmallow", price: 220 }
    ],
    "Bitki Çayları": [
        { name: "Ihlamur", price: 180 }, { name: "Ada Çayı", price: 180 }, { name: "Kış Çayı", price: 200 }, { name: "Yeşil Çay", price: 190 }, { name: "Kırmızı Orman Bitki Çayı", price: 200 }, { name: "Papatya Bitki Çayı", price: 180 }, { name: "Mandala Bitki Çayı", price: 200 }
    ],
    "Matcha Bar": [
        { name: "Matcha", price: 250 }, { name: "Matcha Latte", price: 280 }, { name: "Matcha Vanilya", price: 300 }, { name: "Matcha Raspberry", price: 300 }, { name: "Matcha Strawberry", price: 300 }, { name: "Coconut Matcha", price: 300 }
    ],
    "Soğuk Kahveler": [
        { name: "Ice Americano", price: 195 }, { name: "Ice Latte", price: 225 }, { name: "Ice Frappe", price: 225 }, { name: "Ice Toffee Nut Latte", price: 235 }, { name: "Ice Black & White Mocha", price: 235 }, { name: "Ice Raspberry Mocha", price: 235 }, { name: "Ice Mocha", price: 235 }, { name: "Ice White Chocolate", price: 235 }, { name: "Ice Caramel Latte", price: 235 }, { name: "Ice Vanilla Latte", price: 235 }, { name: "Ice Filtre Kahve", price: 185 }, { name: "Ice Sütlü Filtre Kahve", price: 200 }, { name: "Ice Chai Tea Latte", price: 205 }, { name: "Ice Matcha Latte", price: 295 }
    ],
    "Soğuk İçecekler": [
        { name: "Su", price: 40 }, { name: "Redbull", price: 160 }, { name: "Maden Suyu", price: 80 }, { name: "Premium Maden Suyu", price: 110 }, { name: "Churchill", price: 160 }, { name: "Ballı Muzlu Süt", price: 200 }, { name: "Çilekli Limonata", price: 250 }, { name: "Hibiscus", price: 250 }, { name: "Kuzukulağı", price: 325 }, { name: "Cool Lime", price: 250 }
    ],
    "Sandviç & Atıştırmalık": [
        { name: "Pesto Soslu Sandviç", price: 320 }, { name: "Kuru Domates Sandviç", price: 325 }, { name: "Avakado Kruvasan Sandviç", price: 325 }
    ],
    "Ekmek Üstü Lezzetler": [
        { name: "Avokado Soslu Ekmek Üstü", price: 400 }, { name: "Biberli Ekmek Üstü", price: 400 }, { name: "Kuru Domatesli Ekmek Üstü", price: 400 }, { name: "Mantarlı Ekmek Üstü", price: 400 }, { name: "Kruvasan", price: 420 }
    ],
    "Bowl & Omlet": [
        { name: "Silky Bowl", price: 380 }, { name: "Scarlet Bowl", price: 380 }, { name: "Sunshine Bowl", price: 380 }, { name: "Sade Omlet Tabağı", price: 340 }, { name: "Mantarlı Omlet Tabağı", price: 380 }, { name: "Peynirli Omlet Tabağı", price: 380 }
    ],
    "Milkshake & Dondurmalı Kahveler": [
        { name: "Oreo Milkshake", price: 240 }, { name: "Nutella Milkshake", price: 220 }, { name: "Cicibebe Milkshake", price: 220 }, { name: "Karamel Milkshake", price: 220 }, { name: "Original Coconut Affogato", price: 350 }, { name: "Klasik Affogato", price: 300 }, { name: "Mocha Affogato", price: 300 }, { name: "Karamel Affogato", price: 300 }, { name: "Badem Affogato", price: 300 }
    ],
    "Ekstralar": [
        { name: "Espresso Shot", price: 80 }, { name: "Bitkisel Süt", price: 70 }, { name: "Çikolata", price: 80 }, { name: "Ekstra Aroma", price: 40 }
    ]
};

// --- 2. GÜN SONU HAFIZA SİSTEMİ (LOCAL STORAGE) ---
function getTodayDateString() {
    const today = new Date();
    return today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
}

function loadDailyStats() {
    const todayStr = getTodayDateString();
    let stats = JSON.parse(localStorage.getItem('coffeeDailyStats'));

    if (!stats || stats.date !== todayStr) {
        stats = { date: todayStr, totalSales: 0, totalCash: 0, totalCard: 0 };
        saveDailyStats(stats);
    }
    return stats;
}

function saveDailyStats(stats) {
    localStorage.setItem('coffeeDailyStats', JSON.stringify(stats));
}

// --- 3. MENÜYÜ EKRANA YAZDIRMA ---
const menuMain = document.getElementById('menu-main');

Object.keys(menuRawData).forEach(categoryName => {
    const wrapper = document.createElement('div');
    wrapper.classList.add('category-wrapper');

    const header = document.createElement('div');
    header.classList.add('accordion-header');
    header.innerHTML = `<h2>${categoryName}</h2><span class="icon">+</span>`;

    const content = document.createElement('div');
    content.classList.add('accordion-content');

    const grid = document.createElement('div');
    grid.classList.add('menu-grid');

    menuRawData[categoryName].forEach(product => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${product.name}</h3>
            <div class="card-footer">
                <span>${product.price}₺</span>
                <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}">Ekle</button>
            </div>
        `;
        grid.appendChild(card);
    });

    content.appendChild(grid);
    wrapper.appendChild(header);
    wrapper.appendChild(content);
    menuMain.appendChild(wrapper);

    header.addEventListener('click', () => {
        const isActive = content.classList.contains('active');
        document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.accordion-header .icon').forEach(i => i.innerText = '+');

        if (!isActive) {
            content.classList.add('active');
            header.querySelector('.icon').innerText = '−';
        }
    });
});

// --- 4. SEPET VE ÖDEME MANTIĞI ---
let cart = [];
const cartCountElement = document.getElementById('cartCount');
const cartItemsContainer = document.getElementById('cartItems');
const totalPriceElement = document.getElementById('totalPrice');
const originalPriceElement = document.getElementById('originalPrice');
const discountInput = document.getElementById('discountRate');

const paymentRadios = document.querySelectorAll('input[name="paymentType"]');
const splitPaymentArea = document.getElementById('splitPaymentArea');
const splitCashInput = document.getElementById('splitCashAmount');
const splitCardDisplay = document.getElementById('splitCardAmount');

let currentFinalPrice = 0;

// Sepete Ekleme
document.addEventListener('click', function(e) {
    if(e.target && e.target.classList.contains('add-to-cart')) {
        const btn = e.target;
        const name = btn.getAttribute('data-name');
        const price = parseFloat(btn.getAttribute('data-price'));

        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: name, price: price, quantity: 1 });
        }

        updateCart();

        const originalText = btn.innerText;
        btn.innerText = "Eklendi ✓";
        btn.style.background = "#8b5a2b";
        btn.style.color = "#ffffff";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "transparent";
            btn.style.color = "#8b5a2b";
        }, 800);
    }
});

// Sepet Güncelleme
discountInput.addEventListener('input', updateCart);

function updateCart() {
    cartItemsContainer.innerHTML = '';
    let totalItems = 0;
    let baseTotalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Sepetiniz şu an boş.</p>';
    } else {
        cart.forEach(item => {
            totalItems += item.quantity;
            baseTotalPrice += item.price * item.quantity;
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            itemElement.innerHTML = `<span>${item.name} (x${item.quantity})</span><span>${item.price * item.quantity}₺</span>`;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartCountElement.innerText = totalItems;

    let discountRate = parseInt(discountInput.value) || 0;
    if (discountRate < 0) discountRate = 0;
    if (discountRate > 100) discountRate = 100;

    if (discountRate > 0 && baseTotalPrice > 0) {
        const discountAmount = (baseTotalPrice * discountRate) / 100;
        currentFinalPrice = baseTotalPrice - discountAmount;

        originalPriceElement.innerText = baseTotalPrice + "₺";
        originalPriceElement.style.display = "inline";
        totalPriceElement.innerText = currentFinalPrice.toFixed(2);
    } else {
        originalPriceElement.style.display = "none";
        currentFinalPrice = baseTotalPrice;
        totalPriceElement.innerText = currentFinalPrice;
    }

    calculateSplitPayment();
}

// Parçalı Ödeme Hesaplama
paymentRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'parcali') {
            splitPaymentArea.style.display = 'flex';
        } else {
            splitPaymentArea.style.display = 'none';
        }
    });
});

splitCashInput.addEventListener('input', calculateSplitPayment);

function calculateSplitPayment() {
    let cashGiven = parseFloat(splitCashInput.value) || 0;
    if (cashGiven > currentFinalPrice) {
        cashGiven = currentFinalPrice;
        splitCashInput.value = cashGiven;
    }
    let cardRemaining = currentFinalPrice - cashGiven;
    splitCardDisplay.innerText = cardRemaining.toFixed(2);
}

// --- 5. SİPARİŞİ TAMAMLAMA VE KASAYA YAZMA ---
const checkoutBtn = document.getElementById('checkoutBtn');

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Sepetiniz boş!");
        return;
    }

    const selectedPayment = document.querySelector('input[name="paymentType"]:checked').value;
    let paymentCash = 0;
    let paymentCard = 0;

    if (selectedPayment === 'nakit') {
        paymentCash = currentFinalPrice;
    } else if (selectedPayment === 'kart') {
        paymentCard = currentFinalPrice;
    } else if (selectedPayment === 'parcali') {
        paymentCash = parseFloat(splitCashInput.value) || 0;
        paymentCard = currentFinalPrice - paymentCash;

        if (paymentCash === 0 && paymentCard > 0) {
            alert("Lütfen alınan nakit miktarını giriniz!");
            return;
        }
    }

    let dailyStats = loadDailyStats();
    dailyStats.totalSales += currentFinalPrice;
    dailyStats.totalCash += paymentCash;
    dailyStats.totalCard += paymentCard;
    saveDailyStats(dailyStats);

    alert(`Sipariş başarıyla tamamlandı!\nÖdenen: ${currentFinalPrice.toFixed(2)}₺`);

    cart = [];
    discountInput.value = 0;
    splitCashInput.value = '';
    document.querySelector('input[value="nakit"]').checked = true;
    splitPaymentArea.style.display = 'none';
    updateCart();
    document.getElementById('cartModal').style.display = 'none';
});

// --- 6. MODAL (PENCERE) KONTROLLERİ ---
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');

const dailyReportBtn = document.getElementById('dailyReportBtn');
const reportModal = document.getElementById('reportModal');
const closeReportBtn = document.getElementById('closeReportBtn');

cartBtn.addEventListener('click', () => cartModal.style.display = 'block');
closeCartBtn.addEventListener('click', () => cartModal.style.display = 'none');

dailyReportBtn.addEventListener('click', () => {
    const stats = loadDailyStats();

    document.getElementById('reportDateTxt').innerText = stats.date;
    document.getElementById('reportTotal').innerText = stats.totalSales.toFixed(2);
    document.getElementById('reportCash').innerText = stats.totalCash.toFixed(2);
    document.getElementById('reportCard').innerText = stats.totalCard.toFixed(2);

    reportModal.style.display = 'block';
});
closeReportBtn.addEventListener('click', () => reportModal.style.display = 'none');

window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.style.display = 'none';
    if (e.target === reportModal) reportModal.style.display = 'none';
});