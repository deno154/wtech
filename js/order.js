
'use strict';

// Ключ корзины в localStorage
const ORDER_STORAGE_KEY = 'lunchDaySelectedDishIds';

// Выбранные блюда по категориям
const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

window.selectedDishes = selectedDishes;

// Элементы панели заказа
const orderTotalElement = document.querySelector('#lunch-order-total');
const orderPanel = document.querySelector('#lunch-order-panel');
const checkoutLink = document.querySelector('#checkout-link');

// Допустимые комбинации ланча
const validCombinations = [
    ['soup', 'main', 'salad', 'drink'],
    ['soup', 'main', 'drink'],
    ['soup', 'salad', 'drink'],
    ['main', 'salad', 'drink'],
    ['main', 'drink']
];

// Получаем ID выбранных блюд
function getSelectedDishIds() {
    const ids = {};

    Object.keys(selectedDishes).forEach(category => {
        ids[category] = selectedDishes[category]
            ? Number(selectedDishes[category].id)
            : null;
    });

    return ids;
}

// Сохраняем ID в localStorage
function saveSelectedDishIds() {
    try {
        localStorage.setItem(
            ORDER_STORAGE_KEY,
            JSON.stringify(getSelectedDishIds())
        );
    } catch (error) {
        console.error('Ошибка сохранения заказа:', error);
    }
}

// Проверяем допустимость комбинации
function isCurrentOrderValid() {
    const categories = Object.keys(selectedDishes).filter(category => {
        return selectedDishes[category] !== null && category !== 'dessert';
    });

    return validCombinations.some(combination => {
        return combination.length === categories.length
            && combination.every(category => categories.includes(category));
    });
}

// Обновляем панель и карточки
function updateOrderPanel() {
    const selected = Object.values(selectedDishes).filter(Boolean);
    const hasSelection = selected.length > 0;

    if (orderPanel) {
        orderPanel.hidden = !hasSelection;
    }

    const total = selected.reduce((sum, dish) => {
        return sum + Number(dish.price || 0);
    }, 0);

    if (orderTotalElement) {
        orderTotalElement.textContent =
            `${total.toLocaleString('ru-RU')} ₽`;
    }

    if (checkoutLink) {
        const valid = isCurrentOrderValid();

        checkoutLink.classList.toggle('is-disabled', !valid);
        checkoutLink.setAttribute('aria-disabled', String(!valid));

        checkoutLink.title = valid
            ? 'Перейти к оформлению заказа'
            : 'Сначала соберите допустимую комбинацию ланча';
    }

    // Подсвечиваем выбранные карточки
    document.querySelectorAll('.dish-card').forEach(card => {
        const dish = window.dishes.find(item => {
            return item.keyword === card.dataset.dish;
        });

        if (!dish) return;

        const isSelected =
            selectedDishes[dish.category]?.id === dish.id;

        card.classList.toggle('is-selected', isSelected);

        const button = card.querySelector('.dish-add-button');

        if (button) {
            button.textContent = isSelected ? 'Выбрано' : 'Добавить';
            button.setAttribute('aria-pressed', String(isSelected));
        }
    });
}

// Добавляем блюдо в заказ
function selectDish(keyword) {
    const dish = window.dishes.find(item => {
        return item.keyword === keyword;
    });

    if (!dish) {
        console.error('Блюдо не найдено:', keyword);
        return;
    }

    selectedDishes[dish.category] = dish;

    saveSelectedDishIds();
    updateOrderPanel();

    console.log('Блюдо добавлено:', dish.name);
}

// Восстанавливаем заказ из localStorage
function restoreSelectedDishes() {
    let savedIds = {};

    try {
        savedIds = JSON.parse(
            localStorage.getItem(ORDER_STORAGE_KEY) || '{}'
        );
    } catch (error) {
        console.error('Ошибка чтения корзины:', error);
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

// Обрабатываем нажатия именно на кнопку «Добавить»
document.addEventListener('click', event => {
    const button = event.target.closest('.dish-add-button');

    if (!button) return;

    const card = button.closest('.dish-card');

    if (!card) return;

    const keyword = card.dataset.dish;

    if (!keyword) {
        console.error('У карточки отсутствует data-dish');
        return;
    }

    selectDish(keyword);
});

// Проверяем ссылку на оформление заказа
if (checkoutLink) {
    checkoutLink.addEventListener('click', event => {
        if (!isCurrentOrderValid()) {
            event.preventDefault();

            alert(
                'Соберите допустимый вариант ланча и добавьте напиток.'
            );
        }
    });
}

// Ждём загрузки блюд и восстанавливаем корзину
if (window.dishesReady) {
    window.dishesReady
        .then(() => {
            restoreSelectedDishes();
        })
        .catch(error => {
            console.error('Не удалось загрузить блюда:', error);
        });
} else {
    console.error(
        'Не найден window.dishesReady. Проверь подключение render-dishes.js.'
    );
}
