
'use strict';

// Все выбранные блюда
const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

// Делаем объект доступным другим скриптам
window.selectedDishes = selectedDishes;


// Элементы заказа
const emptyOrder = document.querySelector('#empty-order');

const selectedOrderList = document.querySelector(
    '#selected-order-list'
);

const totalBlock = document.querySelector('#order-total-block');

const totalElement = document.querySelector('#order-total');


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


// Сообщения для незаполненных категорий
const placeholders = {
    soup: 'Блюдо не выбрано',
    main: 'Блюдо не выбрано',
    salad: 'Блюдо не выбрано',
    drink: 'Напиток не выбран',
    dessert: 'Десерт не выбран'
};


// Обновляем информацию о заказе
function updateOrderSummary() {

    // Проверяем, выбрано ли хотя бы одно блюдо
    const hasSelection = Object.values(selectedDishes).some(
        dish => dish !== null
    );

    // Показываем начальное сообщение
    emptyOrder.hidden = hasSelection;

    // Показываем список категорий
    selectedOrderList.hidden = !hasSelection;

    // Показываем итоговую стоимость
    totalBlock.hidden = !hasSelection;


    // Обновляем информацию по каждой категории
    Object.keys(selectedDishes).forEach(category => {

        const dish = selectedDishes[category];

        if (dish) {

            selectedElements[category].textContent =
                `${dish.name} — ${dish.price} ₽`;

            // Записываем название блюда для отправки на сервер
            hiddenInputs[category].value = dish.keyword;

        } else {

            selectedElements[category].textContent =
                placeholders[category];

            hiddenInputs[category].value = '';

        }

    });


    // Рассчитываем стоимость всех выбранных блюд
    const total = Object.values(selectedDishes).reduce(
        (sum, dish) => sum + (dish ? dish.price : 0),
        0
    );

    // Отображаем стоимость
    totalElement.textContent =
        `${total.toLocaleString('ru-RU')} ₽`;

    // Записываем сумму в скрытое поле формы
    totalInput.value = String(total);


    // Обновляем выбранные карточки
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

        if (button) {

            button.textContent = isSelected
                ? 'Выбрано'
                : 'Добавить';

            button.setAttribute(
                'aria-pressed',
                String(isSelected)
            );

        }

    });

}


// Выбор блюда
function selectDish(keyword) {

    // Ищем блюдо в массиве
    const dish = window.dishes.find(
        item => item.keyword === keyword
    );

    if (!dish) {
        return;
    }

    // Записываем блюдо в соответствующую категорию
    // Предыдущий выбор этой категории заменяется
    selectedDishes[dish.category] = dish;

    // Обновляем заказ
    updateOrderSummary();

}


// Обрабатываем клики по карточкам блюд
document.querySelectorAll('.dish-grid').forEach(grid => {

    grid.addEventListener('click', event => {

        const card = event.target.closest('.dish-card');

        if (!card || !grid.contains(card)) {
            return;
        }

        selectDish(card.dataset.dish);

    });

});


// Находим форму
const orderForm = document.querySelector('.order-form');


// Сбрасываем заказ
orderForm.addEventListener('reset', () => {

    // Очищаем все выбранные категории
    Object.keys(selectedDishes).forEach(category => {
        selectedDishes[category] = null;
    });

    // Обновляем отображение заказа
    updateOrderSummary();

});


// Начальное состояние заказа
updateOrderSummary();
