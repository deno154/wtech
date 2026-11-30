
'use strict';

// Выбранные блюда
const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};


// Элементы заказа
const emptyOrder = document.querySelector('#empty-order');

const selectedOrderList = document.querySelector(
    '#selected-order-list'
);

const totalBlock = document.querySelector('#order-total-block');

const totalElement = document.querySelector('#order-total');

const orderValidation = document.querySelector(
    '#order-validation'
);


// Элементы отображения блюд
const selectedElements = {
    soup: document.querySelector('#selected-soup'),
    main: document.querySelector('#selected-main'),
    salad: document.querySelector('#selected-salad'),
    drink: document.querySelector('#selected-drink'),
    dessert: document.querySelector('#selected-dessert')
};


// Скрытые поля формы
const hiddenInputs = {
    soup: document.querySelector('#selected-soup-value'),
    main: document.querySelector('#selected-main-value'),
    salad: document.querySelector('#selected-salad-value'),
    drink: document.querySelector('#selected-drink-value'),
    dessert: document.querySelector('#selected-dessert-value')
};

const totalInput = document.querySelector('#selected-total-value');


// Сообщения для пустых категорий
const placeholders = {
    soup: 'Блюдо не выбрано',
    main: 'Блюдо не выбрано',
    salad: 'Блюдо не выбрано',
    drink: 'Напиток не выбран',
    dessert: 'Десерт не выбран'
};


// Названия категорий для сообщений
const categoryNames = {
    soup: 'суп',
    main: 'главное блюдо',
    salad: 'салат или стартер',
    drink: 'напиток',
    dessert: 'десерт'
};


// Обновление отображения заказа
function updateOrderSummary() {

    // Проверяем, выбрано ли хоть одно блюдо
    const hasSelection = Object.values(selectedDishes).some(
        dish => dish !== null
    );

    // Отображаем начальное сообщение
    emptyOrder.hidden = hasSelection;

    // Показываем список категорий
    selectedOrderList.hidden = !hasSelection;

    // Показываем стоимость
    totalBlock.hidden = !hasSelection;


    // Обновляем каждую категорию
    Object.keys(selectedDishes).forEach(category => {

        const dish = selectedDishes[category];

        if (dish) {

            // Выбранное блюдо и его цена
            selectedElements[category].textContent =
                `${dish.name} — ${dish.price} ₽`;

            // Записываем keyword для отправки на сервер
            hiddenInputs[category].value = dish.keyword;

        } else {

            // Сообщение, если блюдо не выбрано
            selectedElements[category].textContent =
                placeholders[category];

            hiddenInputs[category].value = '';

        }

    });


    // Считаем итоговую стоимость всех блюд
    const total = Object.values(selectedDishes).reduce(
        (sum, dish) => sum + (dish ? dish.price : 0),
        0
    );

    totalElement.textContent =
        `${total.toLocaleString('ru-RU')} ₽`;

    // Передаём сумму в форму
    totalInput.value = String(total);


    // Обновляем внешний вид карточек
    document.querySelectorAll('.dish-card').forEach(card => {

        const dish = window.dishes.find(
            item => item.keyword === card.dataset.dish
        );

        if (!dish) {
            return;
        }

        const isSelected =
            selectedDishes[dish.category]?.keyword === dish.keyword;

        card.classList.toggle('is-selected', isSelected);

        const button = card.querySelector('.dish-add-button');

        button.textContent = isSelected ? 'Выбрано' : 'Добавить';

        button.setAttribute('aria-pressed', String(isSelected));

    });


    // Обновляем ошибку выбора, если она отображается
    if (!orderValidation.hidden) {

        const missing = getMissingCategories();

        orderValidation.hidden = missing.length === 0;

        if (missing.length > 0) {

            orderValidation.textContent =
                `Выберите: ${missing.join(', ')}.`;

        }

    }

}


// Добавление блюда в заказ
function selectDish(keyword) {

    // Ищем блюдо в массиве по keyword
    const dish = window.dishes.find(
        item => item.keyword === keyword
    );

    if (!dish) {
        return;
    }

    // Записываем блюдо в нужную категорию
    // Старое блюдо этой категории заменяется
    selectedDishes[dish.category] = dish;

    // Обновляем информацию
    updateOrderSummary();

}


// Проверка обязательных категорий
// Суп, главное блюдо и напиток обязательны по предыдущей лабораторной
function getMissingCategories() {

    const requiredCategories = ['soup', 'main', 'drink'];

    return requiredCategories
        .filter(category => !selectedDishes[category])
        .map(category => categoryNames[category]);

}


// Обработчик кликов на карточки
document.querySelectorAll('.dish-grid').forEach(grid => {

    grid.addEventListener('click', event => {

        const card = event.target.closest('.dish-card');

        if (!card || !grid.contains(card)) {
            return;
        }

        // Выбираем блюдо через data-dish
        selectDish(card.dataset.dish);

    });

});


// Находим форму
const orderForm = document.querySelector('.order-form');


// Проверка перед отправкой
orderForm.addEventListener('submit', event => {

    const missing = getMissingCategories();

    if (missing.length > 0) {

        // Отменяем отправку
        event.preventDefault();

        // Показываем ошибку
        orderValidation.hidden = false;

        orderValidation.textContent =
            `Сначала выберите: ${missing.join(', ')}.`;


        // Переходим к первой незаполненной категории
        const categoryIds = {
            'суп': 'soups',
            'главное блюдо': 'main-dishes',
            'напиток': 'drinks'
        };

        const firstMissing = missing[0];

        document.getElementById(categoryIds[firstMissing])
            .scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

    }

});


// Сброс заказа
orderForm.addEventListener('reset', () => {

    // Очищаем все выбранные категории
    Object.keys(selectedDishes).forEach(category => {

        selectedDishes[category] = null;

    });

    orderValidation.hidden = true;

    // Сбрасываем отображение заказа
    updateOrderSummary();

});
