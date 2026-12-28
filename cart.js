
const CART_STORAGE_KEY = 'voltdrop_cart';

function getCart() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(CART_STORAGE_KEY) || '[]'
        );

        if (!Array.isArray(saved)) return [];

        return saved.filter(item =>
            item &&
            typeof item.id === 'string' &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );

    updateCartCount();
}

function formatCartPrice(price) {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
}

// Обновление количества товаров в шапке
function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.querySelectorAll('.cart-count').forEach(element => {
        element.textContent = count;
    });
}

// Добавление товара
function addToCart(productId, quantity = 1) {
    const product = VOLT_PRODUCTS.find(
        item => item.id === productId
    );

    if (!product) return;

    const cart = getCart();

    const existing = cart.find(
        item => item.id === productId
    );

    if (existing) {
        existing.quantity = Math.min(
            99,
            existing.quantity + quantity
        );
    } else {
        cart.push({
            id: productId,
            quantity: Math.min(99, quantity)
        });
    }

    saveCart(cart);

    alert(product.name + ' добавлен в корзину!');
}

// Изменение количества
function changeQuantity(productId, change) {
    const cart = getCart();

    const item = cart.find(
        item => item.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    item.quantity = Math.min(99, item.quantity);

    saveCart(cart);
    renderCart();
}

// Удаление товара
function removeFromCart(productId) {
    const cart = getCart().filter(
        item => item.id !== productId
    );

    saveCart(cart);
    renderCart();
}

// Очистка корзины
function clearCart() {
    saveCart([]);
    renderCart();
}

// Отображение корзины
function renderCart() {
    const container = document.getElementById('cart-items');

    if (!container) return;

    const cart = getCart();

    const empty = document.getElementById('empty-cart');
    const itemsCount = document.getElementById('cart-items-count');

    const subtotalElement = document.getElementById('subtotal');
    const discountElement = document.getElementById('total-discount');
    const totalElement = document.getElementById('total-price');
    const checkoutButton = document.getElementById('checkout-button');

    let subtotal = 0;
    let total = 0;
    let count = 0;

    container.innerHTML = '';

    cart.forEach(item => {
        const product = VOLT_PRODUCTS.find(
            product => product.id === item.id
        );

        if (!product) return;

        const pricing = voltPrice(product);

        subtotal += product.price * item.quantity;
        total += pricing.price * item.quantity;
        count += item.quantity;

        const article = document.createElement('article');
        article.className = 'cart-item';

        const imageBox = document.createElement('div');
        imageBox.className = 'cart-item-image';

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;

        imageBox.appendChild(img);

        const info = document.createElement('div');
        info.className = 'cart-item-info';

        const category = document.createElement('span');
        category.className = 'cart-item-category';
        category.textContent = product.category;

        const name = document.createElement('h3');
        name.textContent = product.name;

        const description = document.createElement('p');
        description.textContent =
            pricing.discount > 0
                ? `Скидка ${pricing.discount}%`
                : 'Без скидки';

        info.append(category, name, description);

        const priceBox = document.createElement('div');
        priceBox.className = 'cart-item-price';

        const price = document.createElement('strong');
        price.textContent = formatCartPrice(
            pricing.price * item.quantity
        );

        const oldPrice = document.createElement('del');
        oldPrice.textContent = formatCartPrice(
            product.price * item.quantity
        );

        if (pricing.discount > 0) {
            priceBox.append(price, oldPrice);
        } else {
            priceBox.append(price);
        }

        const actions = document.createElement('div');
        actions.className = 'cart-item-actions';

        const quantityBox = document.createElement('div');
        quantityBox.className = 'cart-quantity';

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.textContent = '−';
        minus.setAttribute('aria-label', 'Уменьшить количество');
        minus.addEventListener('click', () => {
            changeQuantity(item.id, -1);
        });

        const quantity = document.createElement('span');
        quantity.textContent = item.quantity;

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.textContent = '+';
        plus.setAttribute('aria-label', 'Увеличить количество');
        plus.addEventListener('click', () => {
            changeQuantity(item.id, 1);
        });

        quantityBox.append(minus, quantity, plus);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove-item';
        remove.textContent = 'Удалить';
        remove.addEventListener('click', () => {
            removeFromCart(item.id);
        });

        actions.append(quantityBox, remove);
        priceBox.append(actions);

        article.append(imageBox, info, priceBox);

        container.appendChild(article);
    });

    const discount = subtotal - total;

    empty.style.display = cart.length === 0 ? 'block' : 'none';
    container.style.display = cart.length === 0 ? 'none' : 'block';

    itemsCount.textContent = `${count} товаров`;

    subtotalElement.textContent = formatCartPrice(subtotal);
    discountElement.textContent = '−' + formatCartPrice(discount);
    totalElement.textContent = formatCartPrice(total);

    checkoutButton.disabled = cart.length === 0;
}

// Кнопки покупки в каталоге и на главной
document.addEventListener('click', event => {
    const buyButton = event.target.closest('.buy-button');

    if (buyButton) {
        const card = buyButton.closest('.product-card');

        if (card) {
            addToCart(card.dataset.productId, 1);
        }
    }

    const detailButton = event.target.closest('.details-button');

    if (detailButton) {
        // Переход на страницу товара выполняет ссылка.
        return;
    }

    const addButton = event.target.closest('#add-to-cart');

    if (addButton) {
        addToCart(
            addButton.dataset.productId,
            Number(addButton.dataset.quantity || 1)
        );
    }
});

// Добавление ссылок "Подробнее" к карточкам
function addDetailLinks() {
    document.querySelectorAll('.product-card').forEach(card => {
        const id = card.dataset.productId;
        const info = card.querySelector('.product-info');

        if (!id || !info || info.querySelector('.details-button')) {
            return;
        }

        const link = document.createElement('a');

        link.href = `product.html?id=${encodeURIComponent(id)}`;
        link.className = 'details-button';
        link.textContent = 'Подробнее о товаре →';

        const buyButton = info.querySelector('.buy-button');

        if (buyButton) {
            info.insertBefore(link, buyButton);
        } else {
            info.appendChild(link);
        }
    });
}

// Демонстрационное оформление заказа
function checkout() {
    const cart = getCart();

    if (cart.length === 0) return;

    alert(
        'Это демонстрационный сайт VoltDrop. ' +
        'Реальная оплата и отправка заказа пока не подключены.'
    );
}

document.addEventListener('DOMContentLoaded', () => {
    addDetailLinks();
    updateCartCount();
    renderCart();

    const checkoutButton = document.getElementById('checkout-button');

    if (checkoutButton) {
        checkoutButton.addEventListener('click', checkout);
    }
});
