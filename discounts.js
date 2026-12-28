
const DAILY_PRODUCTS = [
    'smartphone-pro',
    'laptop-air',
    'headphones-max',
    'smart-watch'
];

// Получаем сегодняшнюю дату по местному времени
function getToday() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Генерация стабильного случайного числа
function seededRandom(seed) {
    let value = 0;

    for (let i = 0; i < seed.length; i++) {
        value = (Math.imul(value, 31) + seed.charCodeAt(i)) | 0;
    }

    let state = value >>> 0;

    state = (state + 0x6D2B79F5) | 0;

    let t = state;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Получение скидки товара
function getDiscount(productId, date) {
    const seed = date + '-' + productId;
    const random = seededRandom(seed);

    const isDaily = DAILY_PRODUCTS.includes(productId);

    if (isDaily) {
        return 15 + Math.floor(random * 36);
    }

    return Math.floor(random * 11);
}

// Форматирование цены
function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// Применение скидок
function applyDiscounts() {
    const today = getToday();

    const products = document.querySelectorAll(
        '.product-card[data-product-id]'
    );

    products.forEach(product => {
        const id = product.dataset.productId;
        const basePrice = Number(product.dataset.basePrice);

        if (!id || !Number.isFinite(basePrice) || basePrice <= 0) {
            return;
        }

        const isDaily = DAILY_PRODUCTS.includes(id);
        const discount = getDiscount(id, today);

        // Расчёт итоговой цены
        const finalPrice = Math.round(
            basePrice * (100 - discount) / 100
        );

        // Сохраняем данные для сортировки
        product.dataset.discount = discount;
        product.dataset.price = finalPrice;

        // Находим элементы карточки
        const currentPrice = product.querySelector('.price strong');
        const oldPrice = product.querySelector('.price del');
        const discountLabel = product.querySelector('.discount-tag');
        const dailyLabel = product.querySelector('.daily-label');

        if (currentPrice) {
            currentPrice.textContent = formatPrice(finalPrice);
        }

        if (oldPrice) {
            oldPrice.textContent = formatPrice(basePrice);

            // Скрываем старую цену при нулевой скидке
            oldPrice.style.display =
                discount === 0 ? 'none' : 'inline';
        }

        if (discountLabel) {
            discountLabel.textContent = `-${discount}%`;

            discountLabel.style.display =
                discount === 0 ? 'none' : 'block';
        }

        if (dailyLabel) {
            dailyLabel.style.display =
                isDaily ? 'block' : 'none';
        }

        product.classList.toggle('is-daily', isDaily);
    });
}

// Запуск системы
applyDiscounts();
