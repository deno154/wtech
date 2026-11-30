
'use strict';

// Объект выбранных блюд
const selectedDishes = {
    soup: null,
    main: null,
    drink: null
};


// Находим элементы блока заказа
const emptyOrder = document.querySelector('#empty-order');

const selectedOrderList = document.querySelector(
    '#selected-order-list'
);

const totalBlock = document.querySelector('#order-total-block');

const totalElement = document.querySelector('#order-total');

const orderValidation = document.querySelector(
    '#order-validation'
);


// Элементы отображения выбранных блюд
const selectedElements = {
    soup: document.querySelector('#selected-soup'),
    main: document.querySelector('#selected-main'),
    drink: document.querySelector('#selected-drink')
};


// Скрытые поля формы для отправки на сервер
const hiddenInputs = {
    soup: document.querySelector('#selected-soup-value'),
    main: document.querySelector('#selected-main-value'),
    drink: document.querySelector('#selected-drink-value')
};

const totalInput = document.querySelector('#selected-total-value');


// Сообщения для пустых категорий
const placeholders = {
    soup: 'Блюдо не выбрано',
    main: 'Блюдо не выбрано',
    drink: 'Напиток не выбран'
};


// Обновление информации о заказе
function updateOrderSummary() {

    // Проверяем, выбрано ли хоть одно блюдо
    const hasSelection = Object.values(selectedDishes).some(
        dish => dish !== null
    );

    // Показываем или скрываем начальное сообщение
    emptyOrder.hidden = hasSelection;

    // Показываем категории, если есть выбор
    selectedOrderList.hidden = !hasSelection;

    // Показываем итоговую стоимость
    totalBlock.hidden = !hasSelection;


    // Перебираем категории
    Object.keys(selectedDishes).forEach(category => {

        const dish = selectedDishes[category];

        // Обновляем информацию о выбранном блюде
        if (dish) {

            selectedElements[category].textContent =
                `${dish.name} — ${dish.price} ₽`;

            // Записываем keyword в скрытое поле формы
            hiddenInputs[category].value = dish.keyword;

        } else {

            // Показываем сообщение для пустой категории
            selectedElements[category].textContent =
                placeholders[category];

            hiddenInputs[category].value = '';

        }

    });


    // Рассчитываем общую стоимость
    const total = Object.values(selectedDishes).reduce(
        (sum, dish) => sum + (dish ? dish.price : 0),
        0
    );

    // Выводим стоимость
    totalElement.textContent =
        `${total.toLocaleString('ru-RU')} ₽`;

    // Передаём сумму в форму
    totalInput.value = String(total);


    // Обновляем состояние карточек
    document.querySelectorAll('.dish-card').forEach(card => {

        const dish = window.dishes.find(
            item => item.keyword === card.dataset.dish
        );

        if (!dish) {
            return;
        }

        // Проверяем, выбрано ли это блюдо
        const isSelected =
            selectedDishes[dish.category]?.keyword === dish.keyword;

        card.classList.toggle('is-selected', isSelected);

        const button = card.querySelector('.dish-add-button');

        button.textContent = isSelected ? 'Выбрано' : 'Добавить';

        button.setAttribute('aria-pressed', String(isSelected));

    });


    // Обновляем сообщение об ошибке, если оно уже показано
    if (!orderValidation.hidden) {

        const missing = getMissingCategories();

        orderValidation.hidden = missing.length === 0;

        if (missing.length > 0) {

            orderValidation.textContent =
                `Выберите блюда: ${missing.join(', ')}.`;

        }

    }

}


// Выбор блюда по его уникальному keyword
function selectDish(keyword) {

    // Ищем блюдо в массиве
    const dish = window.dishes.find(
        item => item.keyword === keyword
    );

    // Если блюдо не найдено, ничего не делаем
    if (!dish) {
        return;
    }

    // Записываем блюдо в соответствующую категорию
    // Если там уже было блюдо, оно заменяется
    selectedDishes[dish.category] = dish;

    // Обновляем заказ
    updateOrderSummary();

}


// Получение списка незаполненных категорий
function getMissingCategories() {

    const missing = [];

    if (!selectedDishes.soup) {
        missing.push('суп');
    }

    if (!selectedDishes.main) {
        missing.push('главное блюдо');
    }

    if (!selectedDishes.drink) {
        missing.push('напиток');
    }

    return missing;

}


// Обрабатываем клики по карточкам
document.querySelectorAll('.dish-grid').forEach(grid => {

    grid.addEventListener('click', event => {

        // Находим карточку, по которой кликнули
        const card = event.target.closest('.dish-card');

        if (!card || !grid.contains(card)) {
            return;
        }

        // Получаем keyword из data-dish
        const keyword = card.dataset.dish;

        // Добавляем выбранное блюдо в заказ
        selectDish(keyword);

    });

});


// Находим форму
const orderForm = document.querySelector('.order-form');


// Проверка заказа перед отправкой
orderForm.addEventListener('submit', event => {

    const missing = getMissingCategories();

    // Если не выбраны блюда из всех категорий
    if (missing.length > 0) {

        // Отменяем отправку формы
        event.preventDefault();

        // Показываем сообщение
        orderValidation.hidden = false;

        orderValidation.textContent =
            `Выберите блюда: ${missing.join(', ')}.`;

        // Прокручиваем страницу к первой незаполненной категории
        const categoryIds = {
            soup: 'soups',
            main: 'main-dishes',
            drink: 'drinks'
        };

        const firstMissing = !selectedDishes.soup
            ? 'soup'
            : !selectedDishes.main
                ? 'main'
                : 'drink';

        document.getElementById(categoryIds[firstMissing])
            .scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

    }

});


// Сброс выбранных блюд при нажатии кнопки "Сбросить"
orderForm.addEventListener('reset', () => {

    // Очищаем все категории
    Object.keys(selectedDishes).forEach(category => {
        selectedDishes[category] = null;
    });

    // Скрываем сообщение об ошибке
    orderValidation.hidden = true;

    // Обновляем интерфейс
    updateOrderSummary();

});
