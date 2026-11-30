
'use strict';

// Контейнеры всех пяти категорий
const categoryContainers = {
    soup: document.querySelector('#soups .dish-grid'),
    main: document.querySelector('#main-dishes .dish-grid'),
    salad: document.querySelector('#salads .dish-grid'),
    drink: document.querySelector('#drinks .dish-grid'),
    dessert: document.querySelector('#desserts .dish-grid')
};


// Создание одной карточки блюда
function createDishCard(dish) {

    const card = document.createElement('div');

    card.className = 'dish-card';

    // Уникальное название блюда
    card.setAttribute('data-dish', dish.keyword);

    // Тип блюда для фильтрации
    card.setAttribute('data-kind', dish.kind);

    // Изображение
    const image = document.createElement('img');

    image.src = dish.image;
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

    // Кнопка
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'dish-add-button';
    button.textContent = 'Добавить';
    button.setAttribute('aria-pressed', 'false');

    // Собираем карточку
    card.append(image, price, name, count, button);

    return card;
}


// Проверяем наличие массива
if (!Array.isArray(window.dishes)) {

    console.error('Ошибка: массив window.dishes не найден.');

} else {

    // Заполняем каждую категорию
    Object.entries(categoryContainers).forEach(
        ([category, container]) => {

            if (!container) {

                console.error(
                    `Не найден контейнер категории: ${category}`
                );

                return;
            }

            // Отбираем блюда текущей категории
            const categoryDishes = window.dishes.filter(
                dish => dish.category === category
            );

            // Сортируем по алфавиту
            categoryDishes.sort(
                (a, b) => a.name.localeCompare(b.name, 'ru')
            );

            // Создаём и добавляем карточки
            categoryDishes.forEach(dish => {

                const card = createDishCard(dish);

                container.appendChild(card);

            });

        }
    );

}
