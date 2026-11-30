
'use strict';

// Находим контейнеры для каждой категории
const categoryContainers = {
    soup: document.querySelector('#soups .dish-grid'),
    main: document.querySelector('#main-dishes .dish-grid'),
    drink: document.querySelector('#drinks .dish-grid')
};


// Создание одной карточки блюда
function createDishCard(dish) {

    // Создаём главный блок карточки
    const card = document.createElement('div');

    card.className = 'dish-card';

    // Записываем уникальный идентификатор блюда
    card.dataset.dish = dish.keyword;


    // Создаём изображение
    const image = document.createElement('img');

    image.src = dish.image;
    image.alt = dish.name;
    image.width = 600;
    image.height = 400;
    image.loading = 'lazy';


    // Создаём цену
    const price = document.createElement('p');

    price.className = 'dish-price';
    price.textContent = `${dish.price} ₽`;


    // Создаём название
    const name = document.createElement('p');

    name.className = 'dish-name';
    name.textContent = dish.name;


    // Создаём вес или объём
    const count = document.createElement('p');

    count.className = 'dish-weight';
    count.textContent = dish.count;


    // Создаём кнопку добавления
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'dish-add-button';
    button.textContent = 'Добавить';
    button.setAttribute('aria-pressed', 'false');


    // Добавляем все элементы в карточку
    card.append(
        image,
        price,
        name,
        count,
        button
    );

    return card;
}


// Перебираем категории
Object.entries(categoryContainers).forEach(
    ([category, container]) => {

        // Проверяем наличие контейнера
        if (!container) {
            return;
        }

        // Получаем блюда только текущей категории
        const categoryDishes = window.dishes.filter(
            dish => dish.category === category
        );

        // Сортируем блюда по алфавиту
        categoryDishes.sort(
            (a, b) => a.name.localeCompare(b.name, 'ru')
        );

        // Создаём и добавляем карточки
        categoryDishes.forEach(dish => {

            const card = createDishCard(dish);

            container.append(card);

        });

    }
);
