'use strict';

// Контейнеры пяти категорий
const categoryContainers = {
    soup: document.querySelector('#soups .dish-grid'),
    main: document.querySelector('#main-dishes .dish-grid'),
    salad: document.querySelector('#salads .dish-grid'),
    drink: document.querySelector('#drinks .dish-grid'),
    dessert: document.querySelector('#desserts .dish-grid')
};

// Прежние локальные изображения для блюд
const localImages = {
    'fish-soup': './images/soup-chicken.jpg',
    'salmon-soup': './images/soup-mushroom.jpg',
    'beef-borsch': './images/soup-tomato.jpg',
    'chicken-broth': './images/soup-chicken.jpg',
    'mushroom-soup': './images/soup-mushroom.jpg',
    'tomato-soup': './images/soup-tomato.jpg',

    'baked-salmon': './images/main-salmon.jpg',
    'fish-rice': './images/main-salmon.jpg',
    'chicken-main': './images/main-chicken.jpg',
    'carbonara': './images/main-carbonara.jpg',
    'vegetable-lasagna': './images/main-carbonara.jpg',
    'vegetable-rice': './images/main-chicken.jpg',

    'tuna-salad': './images/main-salmon.jpg',
    'chicken-salad': './images/main-chicken.jpg',
    'greek-salad': './images/soup-tomato.jpg',
    'vegetable-salad': './images/soup-mushroom.jpg',
    'beet-salad': './images/soup-tomato.jpg',
    'vegetable-starter': './images/main-chicken.jpg',

    'orange-juice': './images/drink-orange-juice.jpg',
    'berry-lemonade': './images/drink-orange-juice.jpg',
    'ice-tea': './images/drink-black-tea.jpg',
    'americano': './images/drink-cappuccino.jpg',
    'cappuccino': './images/drink-cappuccino.jpg',
    'black-tea': './images/drink-black-tea.jpg',

    'berry-yogurt': './images/dessert-yogurt.svg',
    'cheesecake': './images/dessert-cheesecake.svg',
    'fruit-sorbet': './images/dessert-sorbet.svg'
};

// Запасные изображения для неизвестных блюд
const categoryFallbackImages = {
    soup: './images/soup-tomato.jpg',
    main: './images/main-chicken.jpg',
    salad: './images/soup-mushroom.jpg',
    drink: './images/drink-black-tea.jpg',
    dessert: './images/dessert-cheesecake.svg'
};

// Получаем подходящее локальное изображение
function getDishImage(dish) {
    // Для прежних блюд используем проверенные изображения
    if (localImages[dish.keyword]) {
        return localImages[dish.keyword];
    }

    // Не используем неработающие пути изображений API
    return categoryFallbackImages[dish.category]
        || './images/main-chicken.jpg';
}

// Создаём карточку блюда
function createDishCard(dish) {
    const card = document.createElement('div');

    card.className = 'dish-card';
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;

    // Изображение
    const image = document.createElement('img');

    image.src = getDishImage(dish);
    image.alt = dish.name;
    image.width = 600;
    image.height = 400;
    image.loading = 'lazy';

    // Цена
    const price = document.createElement('p');

    price.className = 'dish-price';
    price.textContent = `${dish.price} ₽`;

    // Название
    const name = document.createElement('p');

    name.className = 'dish-name';
    name.textContent = dish.name;

    // Вес или объём
    const count = document.createElement('p');

    count.className = 'dish-weight';
    count.textContent = dish.count;

    // Кнопка выбора
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'dish-add-button';
    button.textContent = 'Добавить';
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', `Добавить: ${dish.name}`);

    card.append(image, price, name, count, button);

    return card;
}

// Отображаем блюда в соответствующих категориях
function renderDishes(dishes) {
    Object.entries(categoryContainers).forEach(
        ([category, container]) => {
            if (!container) {
                console.error(
                    `Не найден контейнер категории: ${category}`
                );
                return;
            }

            // Выбираем блюда нужной категории и сортируем по алфавиту
            const categoryDishes = dishes
                .filter(dish => dish.category === category)
                .sort((a, b) => a.name.localeCompare(b.name, 'ru'));

            const fragment = document.createDocumentFragment();

            categoryDishes.forEach(dish => {
                fragment.appendChild(createDishCard(dish));
            });

            // Заменяем содержимое контейнера карточками
            container.replaceChildren(fragment);
        }
    );
}

// Загружаем данные и создаём карточки
window.dishesReady = window.loadDishes()
    .then(dishes => {
        window.dishes = dishes;
        renderDishes(dishes);
        console.log('Карточки блюд отображены на странице.');
        return dishes;
    })
    .catch(error => {
        console.error('Ошибка отображения блюд:', error);
        throw error;
    });