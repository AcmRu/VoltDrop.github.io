
const VOLT_PRODUCTS = [
    {
        id: 'smartphone-pro',
        name: 'Smartphone Pro',
        category: 'Смартфоны',
        categoryId: 'smartphones',
        description: 'Современный смартфон с ярким дисплеем, производительным процессором и качественной камерой. Отличный выбор для работы, общения и развлечений.',
        price: 59990,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900',
        specs: {
            'Память': '256 GB',
            'Цвет': 'Blue',
            'Экран': '6.7 дюйма',
            'Камера': '50 MP',
            'Связь': '5G',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'laptop-air',
        name: 'Laptop Air',
        category: 'Ноутбуки',
        categoryId: 'laptops',
        description: 'Лёгкий и универсальный ноутбук для учёбы, работы и повседневных задач. Компактный корпус и сбалансированная производительность.',
        price: 69990,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900',
        specs: {
            'Оперативная память': '16 GB',
            'Накопитель': '512 GB SSD',
            'Экран': '15.6 дюйма',
            'Процессор': '8 ядер',
            'Цвет': 'Silver',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'headphones-max',
        name: 'Headphones Max',
        category: 'Аудио',
        categoryId: 'audio',
        description: 'Беспроводные наушники с объёмным звуком, удобной посадкой и активным шумоподавлением для комфортного прослушивания музыки.',
        price: 7990,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',
        specs: {
            'Тип': 'Беспроводные',
            'Подключение': 'Bluetooth',
            'Шумоподавление': 'Есть',
            'Автономность': '30 часов',
            'Цвет': 'Black',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'smart-watch',
        name: 'Smart Watch',
        category: 'Умные часы',
        categoryId: 'watches',
        description: 'Умные часы для контроля активности, получения уведомлений и повседневного использования. Стильный аксессуар на каждый день.',
        price: 5990,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900',
        specs: {
            'Экран': 'AMOLED',
            'Подключение': 'Bluetooth',
            'Функции': 'Фитнес-трекер',
            'Влагозащита': 'IP68',
            'Цвет': 'Silver',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'smartphone-lite',
        name: 'Smartphone Lite',
        category: 'Смартфоны',
        categoryId: 'smartphones',
        description: 'Практичный смартфон для повседневных задач с удобным экраном и достаточным объёмом памяти.',
        price: 39990,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900',
        specs: {
            'Память': '128 GB',
            'Цвет': 'Black',
            'Экран': '6.5 дюйма',
            'Камера': '48 MP',
            'Связь': '5G',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'smartphone-ultra',
        name: 'Smartphone Ultra',
        category: 'Смартфоны',
        categoryId: 'smartphones',
        description: 'Флагманская модель с большим объёмом памяти и расширенными возможностями камеры.',
        price: 74990,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900',
        specs: {
            'Память': '512 GB',
            'Цвет': 'Silver',
            'Экран': '6.8 дюйма',
            'Камера': '200 MP',
            'Связь': '5G',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'laptop-pro',
        name: 'Laptop Pro',
        category: 'Ноутбуки',
        categoryId: 'laptops',
        description: 'Мощный ноутбук для многозадачности, работы с графикой и требовательных приложений.',
        price: 89990,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900',
        specs: {
            'Оперативная память': '32 GB',
            'Накопитель': '1 TB SSD',
            'Экран': '16 дюймов',
            'Процессор': '12 ядер',
            'Цвет': 'Space Gray',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'laptop-basic',
        name: 'Laptop Basic',
        category: 'Ноутбуки',
        categoryId: 'laptops',
        description: 'Доступный ноутбук для учёбы, документов, просмотра видео и повседневных задач.',
        price: 54990,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900',
        specs: {
            'Оперативная память': '8 GB',
            'Накопитель': '256 GB SSD',
            'Экран': '15.6 дюйма',
            'Процессор': '4 ядра',
            'Цвет': 'Silver',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'air-buds',
        name: 'Air Buds',
        category: 'Аудио',
        categoryId: 'audio',
        description: 'Компактные беспроводные наушники для музыки, звонков и повседневного использования.',
        price: 4990,
        image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900',
        specs: {
            'Тип': 'Внутриканальные',
            'Подключение': 'Bluetooth',
            'Автономность': '6 часов',
            'Кейс': 'Есть',
            'Цвет': 'White',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'watch-sport',
        name: 'Watch Sport',
        category: 'Умные часы',
        categoryId: 'watches',
        description: 'Спортивные часы с GPS и функциями отслеживания активности для тренировок и прогулок.',
        price: 8990,
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=900',
        specs: {
            'Экран': 'AMOLED',
            'GPS': 'Встроенный',
            'Функции': 'Спортивные режимы',
            'Влагозащита': '5 ATM',
            'Цвет': 'Black',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'wireless-charger',
        name: 'Wireless Charger',
        category: 'Аксессуары',
        categoryId: 'accessories',
        description: 'Беспроводное зарядное устройство для совместимых смартфонов и аксессуаров.',
        price: 2990,
        image: 'https://images.unsplash.com/photo-1609592806596-b43bada5e1a1?w=900',
        specs: {
            'Тип': 'Беспроводная зарядка',
            'Мощность': '15 W',
            'Разъём': 'USB-C',
            'Цвет': 'White',
            'Комплектация': 'Зарядное устройство',
            'Гарантия': '12 месяцев'
        }
    },
    {
        id: 'tech-case',
        name: 'Tech Case',
        category: 'Аксессуары',
        categoryId: 'accessories',
        description: 'Универсальный защитный чехол для хранения и переноски электронных аксессуаров.',
        price: 1990,
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900',
        specs: {
            'Материал': 'Текстиль',
            'Цвет': 'Blue',
            'Тип': 'Защитный чехол',
            'Назначение': 'Аксессуары',
            'Гарантия': '6 месяцев'
        }
    }
];

const VOLT_DAILY_PRODUCTS = [
    'smartphone-pro',
    'laptop-air',
    'headphones-max',
    'smart-watch'
];

function voltRandom(seed) {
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

function voltToday() {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');
}

function voltDiscount(productId) {
    const random = voltRandom(voltToday() + '-' + productId);

    if (VOLT_DAILY_PRODUCTS.includes(productId)) {
        return 15 + Math.floor(random * 36);
    }

    return Math.floor(random * 11);
}

function voltPrice(product) {
    const discount = voltDiscount(product.id);

    return {
        discount,
        oldPrice: product.price,
        price: Math.round(product.price * (100 - discount) / 100)
    };
}

function voltFormatPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// Страница отдельного товара
function renderProductPage() {
    const container = document.getElementById('product-detail');

    if (!container) return;

    const id = new URLSearchParams(location.search).get('id');
    const product = VOLT_PRODUCTS.find(item => item.id === id);

    if (!product) {
        container.innerHTML = '<div class="not-found"><h2>Товар не найден</h2><a href="catalog.html">Вернуться в каталог</a></div>';
        return;
    }

    const pricing = voltPrice(product);
    const isDaily = VOLT_DAILY_PRODUCTS.includes(product.id);

    document.title = product.name + ' — VoltDrop';

    document.getElementById('breadcrumb-name').textContent = product.name;
    document.getElementById('detail-category').textContent = product.category;
    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-description').textContent = product.description;
    document.getElementById('detail-img').src = product.image;
    document.getElementById('detail-img').alt = product.name;

    document.getElementById('detail-price').textContent =
        voltFormatPrice(pricing.price);

    document.getElementById('detail-old-price').textContent =
        voltFormatPrice(pricing.oldPrice);

    document.getElementById('detail-old-price').style.display =
        pricing.discount === 0 ? 'none' : 'inline';

    document.getElementById('detail-discount').textContent =
        pricing.discount > 0 ? '-' + pricing.discount + '%' : 'Без скидки';

    document.getElementById('detail-badge').textContent =
        isDaily ? 'ТОВАР ДНЯ' : 'VOLT DROP';

    if (!isDaily) {
        document.getElementById('detail-badge').style.background = '#8297a9';
    }

    const specList = document.getElementById('spec-list');

    specList.innerHTML = Object.entries(product.specs)
        .map(([key, value]) => `
            <div class="spec-row">
                <span>${key}</span>
                <span>${value}</span>
            </div>
        `).join('');

    let quantity = 1;

    const quantityElement = document.getElementById('quantity');

    document.getElementById('minus').addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        quantityElement.textContent = quantity;
    });

    document.getElementById('plus').addEventListener('click', () => {
        quantity = Math.min(99, quantity + 1);
        quantityElement.textContent = quantity;
    });

    const addButton = document.getElementById('add-to-cart');

    addButton.dataset.productId = product.id;
    addButton.dataset.quantity = quantity;

    document.getElementById('minus').addEventListener('click', () => {
        addButton.dataset.quantity = quantity;
    });

    document.getElementById('plus').addEventListener('click', () => {
        addButton.dataset.quantity = quantity;
    });
}

renderProductPage();
