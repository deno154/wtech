'use strict';

const ORDER_STORAGE_KEY = 'lunchDaySelectedDishIds';

const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

window.selectedDishes = selectedDishes;

const orderTotalElement = document.querySelector('#lunch-order-total');
const orderPanel = document.querySelector('#lunch-order-panel');
const checkoutLink = document.querySelector('#checkout-link');

const validCombinations = [
    ['soup', 'main', 'salad', 'drink'],
    ['soup', 'main', 'drink'],
    ['soup', 'salad', 'drink'],
    ['main', 'salad', 'drink'],
    ['main', 'drink']
];

function getSelectedDishIds() {
    const ids = {};
    Object.keys(selectedDishes).forEach(category => {
        ids[category] = selectedDishes[category]
            ? Number(selectedDishes[category].id)
            : null;
    });
    return ids;
}

// В localStorage хранятся только числовые ID блюд.
function saveSelectedDishIds() {
    try {
        localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(getSelectedDishIds()));
    } catch (error) {
        console.error('Не удалось сохранить заказ:', error);
    }
}

function isCurrentOrderValid() {
    const categories = Object.keys(selectedDishes).filter(category => {
        return selectedDishes[category] !== null && category !== 'dessert';
    });

    return validCombinations.some(combination => {
        return combination.length === categories.length
            && combination.every(category => categories.includes(category));
    });
}

function updateOrderPanel() {
    const selected = Object.values(selectedDishes).filter(Boolean);
    const hasSelection = selected.length > 0;

    if (orderPanel) orderPanel.hidden = !hasSelection;

    const total = selected.reduce((sum, dish) => sum + Number(dish.price || 0), 0);
    if (orderTotalElement) {
        orderTotalElement.textContent = `${total.toLocaleString('ru-RU')} ₽`;
    }

    if (checkoutLink) {
        const valid = isCurrentOrderValid();
        checkoutLink.classList.toggle('is-disabled', !valid);
        checkoutLink.setAttribute('aria-disabled', String(!valid));
        checkoutLink.title = valid
            ? 'Перейти к оформлению заказа'
            : 'Сначала соберите допустимую комбинацию ланча';
    }

    document.querySelectorAll('.dish-card').forEach(card => {
        const dish = window.dishes.find(item => item.keyword === card.dataset.dish);
        if (!dish) return;

        const isSelected = selectedDishes[dish.category]?.id === dish.id;
        card.classList.toggle('is-selected', isSelected);

        const button = card.querySelector('.dish-add-button');
        if (button) {
            button.textContent = isSelected ? 'Выбрано' : 'Добавить';
            button.setAttribute('aria-pressed', String(isSelected));
        }
    });
}

function selectDish(keyword) {
    const dish = window.dishes.find(item => item.keyword === keyword);
    if (!dish) return;

    selectedDishes[dish.category] = dish;
    saveSelectedDishIds();
    updateOrderPanel();
}

function restoreSelectedDishes() {
    let savedIds = {};

    try {
        savedIds = JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY) || '{}');
    } catch (error) {
        console.error('Не удалось прочитать сохранённый заказ:', error);
    }

    Object.keys(selectedDishes).forEach(category => {
        const savedId = savedIds[category];
        selectedDishes[category] = savedId == null
            ? null
            : window.dishes.find(dish => {
                return dish.category === category
                    && String(dish.id) === String(savedId);
            }) || null;
    });

    saveSelectedDishIds();
    updateOrderPanel();
}

document.querySelectorAll('.dish-grid').forEach(grid => {
    grid.addEventListener('click', event => {
        const card = event.target.closest('.dish-card');
        if (!card || !grid.contains(card)) return;
        selectDish(card.dataset.dish);
    });
});

if (checkoutLink) {
    checkoutLink.addEventListener('click', event => {
        if (!isCurrentOrderValid()) {
            event.preventDefault();
            if (typeof showNotification === 'function') {
                showNotification('Соберите допустимый вариант ланча и добавьте напиток.');
            } else {
                alert('Соберите допустимый вариант ланча и добавьте напиток.');
            }
        }
    });
}

if (window.dishesReady) {
    window.dishesReady.then(restoreSelectedDishes)
        .catch(error => console.error(error));
}