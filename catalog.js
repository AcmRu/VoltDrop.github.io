
const filters = document.querySelectorAll('.filter');

const search = document.getElementById('search');
const sort = document.getElementById('sort');

const productList = document.getElementById('product-list');
const productCount = document.getElementById('product-count');
const emptyMessage = document.getElementById('empty-message');

let selectedCategory = 'all';

// Обновление каталога
function updateCatalog() {
    const products = [
        ...document.querySelectorAll('.product-card')
    ];

    const searchValue = search.value
        .trim()
        .toLowerCase();

    // Фильтрация
    let visibleProducts = products.filter(product => {
        const category = product.dataset.category;

        const name = product
            .querySelector('h3')
            .textContent
            .toLowerCase();

        const description = product
            .querySelector('.product-info > p')
            .textContent
            .toLowerCase();

        const matchesCategory =
            selectedCategory === 'all' ||
            category === selectedCategory;

        const matchesSearch =
            name.includes(searchValue) ||
            description.includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    // Сортировка
    if (sort.value === 'low') {
        visibleProducts.sort((a, b) =>
            Number(a.dataset.price) -
            Number(b.dataset.price)
        );
    }

    if (sort.value === 'high') {
        visibleProducts.sort((a, b) =>
            Number(b.dataset.price) -
            Number(a.dataset.price)
        );
    }

    if (sort.value === 'discount') {
        visibleProducts.sort((a, b) =>
            Number(b.dataset.discount) -
            Number(a.dataset.discount)
        );
    }

    // Скрываем все товары
    products.forEach(product => {
        product.style.display = 'none';
    });

    // Показываем подходящие товары
    visibleProducts.forEach(product => {
        product.style.display = '';
        productList.appendChild(product);
    });

    // Обновляем количество
    productCount.textContent =
        `${visibleProducts.length} товаров`;

    // Сообщение, если ничего не найдено
    emptyMessage.style.display =
        visibleProducts.length === 0 ? 'block' : 'none';
}

// Переключение категорий
filters.forEach(button => {
    button.addEventListener('click', () => {

        filters.forEach(filter => {
            filter.classList.remove('active');
        });

        button.classList.add('active');

        selectedCategory = button.dataset.category;

        updateCatalog();
    });
});

// Поиск
search.addEventListener('input', updateCatalog);

// Сортировка
sort.addEventListener('change', updateCatalog);

// Первоначальное отображение
updateCatalog();
