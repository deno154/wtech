'use strict';

const CHECKOUT_STORAGE_KEY = 'lunchDaySelectedDishIds';
const ORDER_API_URL =
    `${API_BASE}/labs/api/orders?api_key=${encodeURIComponent(API_KEY)}`;

const checkoutForm = document.querySelector('#checkout-form');
const checkoutDishes = document.querySelector('#checkout-dishes');
const checkoutEmpty = document.querySelector('#checkout-empty');
const checkoutStatus = document.querySelector('#checkout-status');
const checkoutTotal = document.querySelector('#checkout-total');
const deliveryTimeInput = document.querySelector('#delivery-time');
const deliveryTimeField = document.querySelector('#delivery-time-field');

const checkoutCategories = ['soup', 'main', 'salad', 'drink', 'dessert'];

const checkoutImages = {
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

const checkoutFallbackImages = {
    soup: './images/soup-tomato.jpg',
    main: './images/main-chicken.jpg',
    salad: './images/soup-mushroom.jpg',
    drink: './images/drink-black-tea.jpg',
    dessert: './images/dessert-cheesecake.svg'
};

let selectedCheckoutDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

// Читаем из localStorage сохранённые ID.
function readSavedDishIds() {
    try {
        return JSON.parse(localStorage.getItem(CHECKOUT_STORAGE_KEY) || '{}');
    } catch (error) {
        console.error('Ошибка чтения выбранных блюд:', error);
        return {};
    }
}

// Сохраняем только ID, без названий и цен.
function saveCheckoutDishIds() {
    const ids = {};

    checkoutCategories.forEach(category => {
        ids[category] = selectedCheckoutDishes[category]
            ? Number(selectedCheckoutDishes[category].id)
            : null;
    });

    localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(ids));
}

// Восстанавливаем блюда по ID из данных, загруженных с сервера.
function restoreCheckoutDishes(dishes) {
    const savedIds = readSavedDishIds();

    checkoutCategories.forEach(category => {
        const savedId = savedIds[category];

        selectedCheckoutDishes[category] = savedId == null
            ? null
            : dishes.find(dish => {
                return dish.category === category
                    && String(dish.id) === String(savedId);
            }) || null;
    });

    // Удаляем из хранилища ID блюд, которых больше нет на сервере.
    saveCheckoutDishIds();
}

// Создаём карточку выбранного блюда.
function createCheckoutCard(dish) {
    const card = document.createElement('article');
    card.className = 'dish-card checkout-dish-card';

    const image = document.createElement('img');
    image.src = checkoutImages[dish.keyword]
        || checkoutFallbackImages[dish.category]
        || './images/main-chicken.jpg';
    image.alt = dish.name;
    image.loading = 'lazy';

    const price = document.createElement('p');
    price.className = 'dish-price';
    price.textContent = `${dish.price} ₽`;

    const name = document.createElement('p');
    name.className = 'dish-name';
    name.textContent = dish.name;

    const count = document.createElement('p');
    count.className = 'dish-weight';
    count.textContent = dish.count || '';

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'checkout-remove-button';
    removeButton.textContent = 'Удалить';
    removeButton.dataset.category = dish.category;
    removeButton.setAttribute('aria-label', `Удалить: ${dish.name}`);

    card.append(image, price, name, count, removeButton);
    return card;
}

// Перерисовываем состав, сводку и итоговую стоимость.
function updateCheckoutView() {
    const selected = checkoutCategories
        .map(category => selectedCheckoutDishes[category])
        .filter(Boolean);

    checkoutDishes.replaceChildren();
    selected.forEach(dish => checkoutDishes.append(createCheckoutCard(dish)));

    const isEmpty = selected.length === 0;
    checkoutEmpty.hidden = !isEmpty;

    const total = selected.reduce((sum, dish) => {
        return sum + Number(dish.price || 0);
    }, 0);

    checkoutTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;

    checkoutCategories.forEach(category => {
        const element = document.querySelector(`#summary-${category}`);
        const dish = selectedCheckoutDishes[category];

        if (dish) {
            element.textContent =
                `${dish.name} — ${Number(dish.price).toLocaleString('ru-RU')} ₽`;
        } else {
            element.textContent = category === 'main'
                ? 'Не выбрано'
                : 'Не выбран';
        }
    });

    document.querySelector('#submit-order').disabled = isEmpty;
}

// Допустимые комбинации из лабораторной работы 6.
function isCheckoutCombinationValid() {
    const categories = checkoutCategories.filter(category => {
        return selectedCheckoutDishes[category] && category !== 'dessert';
    });

    const combinations = [
        ['soup', 'main', 'salad', 'drink'],
        ['soup', 'main', 'drink'],
        ['soup', 'salad', 'drink'],
        ['main', 'salad', 'drink'],
        ['main', 'drink']
    ];

    return combinations.some(combination => {
        return combination.length === categories.length
            && combination.every(category => categories.includes(category));
    });
}

// Поле времени обязательно только для доставки к указанному времени.
function updateDeliveryTimeRequirement() {
    const byTime = document.querySelector('#delivery-by-time').checked;
    deliveryTimeInput.required = byTime;
    deliveryTimeField.classList.toggle('is-required', byTime);

    if (!byTime) deliveryTimeInput.setCustomValidity('');
}

document.querySelectorAll('input[name="delivery_type"]').forEach(radio => {
    radio.addEventListener('change', updateDeliveryTimeRequirement);
});

// Проверяем время: с 07:00 до 23:00, шаг 5 минут, не раньше текущего.
deliveryTimeInput.addEventListener('change', () => {
    const byTime = document.querySelector('#delivery-by-time').checked;

    if (!byTime || !deliveryTimeInput.value) {
        deliveryTimeInput.setCustomValidity('');
        return;
    }

    const [hours, minutes] = deliveryTimeInput.value.split(':').map(Number);
    const now = new Date();
    const selectedMinutes = hours * 60 + minutes;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (hours < 7 || hours > 23 || minutes % 5 !== 0) {
        deliveryTimeInput.setCustomValidity(
            'Выберите время с 07:00 до 23:00 с шагом 5 минут.'
        );
    } else if (selectedMinutes < currentMinutes) {
        deliveryTimeInput.setCustomValidity(
            'Время доставки не может быть раньше текущего времени.'
        );
    } else {
        deliveryTimeInput.setCustomValidity('');
    }
});

// Удаление блюда сразу обновляет localStorage и стоимость.
checkoutDishes.addEventListener('click', event => {
    const button = event.target.closest('.checkout-remove-button');
    if (!button) return;

    selectedCheckoutDishes[button.dataset.category] = null;
    saveCheckoutDishIds();
    updateCheckoutView();
});

// Отправка заказа на POST /labs/api/orders.
checkoutForm.addEventListener('submit', async event => {
    event.preventDefault();
    checkoutStatus.textContent = '';

    if (!isCheckoutCombinationValid()) {
        alert('Проверьте состав заказа. Выберите допустимую комбинацию блюд и напиток.');
        return;
    }

    updateDeliveryTimeRequirement();

    // Дополнительно проверяем время непосредственно перед отправкой.
    if (document.querySelector('#delivery-by-time').checked) {
        const value = deliveryTimeInput.value;
        const [hours, minutes] = value ? value.split(':').map(Number) : [0, 0];
        const now = new Date();
        const selectedMinutes = hours * 60 + minutes;
        const currentMinutes = now.getHours() * 60 + now.getMinutes();

        if (!value || hours < 7 || hours > 23 || minutes % 5 !== 0) {
            deliveryTimeInput.setCustomValidity(
                'Выберите время с 07:00 до 23:00 с шагом 5 минут.'
            );
        } else if (selectedMinutes < currentMinutes) {
            deliveryTimeInput.setCustomValidity(
                'Время доставки не может быть раньше текущего времени.'
            );
        } else {
            deliveryTimeInput.setCustomValidity('');
        }
    }

    if (!checkoutForm.reportValidity()) return;

    const payload = {
        full_name: checkoutForm.elements.full_name.value.trim(),
        email: checkoutForm.elements.email.value.trim(),
        subscribe: checkoutForm.elements.subscribe.checked ? 1 : 0,
        phone: checkoutForm.elements.phone.value.trim(),
        delivery_address: checkoutForm.elements.delivery_address.value.trim(),
        delivery_type: checkoutForm.elements.delivery_type.value,
        comment: checkoutForm.elements.comment.value.trim()
    };

    // Названия полей ID соответствуют спецификации API.
    const apiFields = {
        soup: 'soup_id',
        main: 'main_course_id',
        salad: 'salad_id',
        drink: 'drink_id',
        dessert: 'dessert_id'
    };

    checkoutCategories.forEach(category => {
        const dish = selectedCheckoutDishes[category];
        if (dish) payload[apiFields[category]] = Number(dish.id);
    });

    if (payload.delivery_type === 'by_time') {
        payload.delivery_time = deliveryTimeInput.value;
    }

    const submitButton = document.querySelector('#submit-order');
    submitButton.disabled = true;
    submitButton.textContent = 'Отправляем...';

    try {
        const response = await fetch(ORDER_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const responseText = await response.text();
        let responseData = null;

        try {
            responseData = responseText ? JSON.parse(responseText) : null;
        } catch (error) {
            responseData = responseText;
        }

        if (!response.ok || (responseData && responseData.error)) {
            const message = responseData && responseData.error
                ? responseData.error
                : `Сервер вернул ошибку ${response.status}.`;
            throw new Error(message);
        }

        // Очищаем выбор только после успешного ответа сервера.
        localStorage.removeItem(CHECKOUT_STORAGE_KEY);

        checkoutCategories.forEach(category => {
            selectedCheckoutDishes[category] = null;
        });

        updateCheckoutView();
        checkoutStatus.textContent = 'Заказ успешно отправлен!';
        alert('Заказ успешно отправлен!');

    } catch (error) {
        console.error('Не удалось отправить заказ:', error);
        checkoutStatus.textContent = `Не удалось отправить заказ: ${error.message}`;
        alert(`Не удалось отправить заказ. ${error.message}\nВаш выбор сохранён, попробуйте ещё раз.`);
    } finally {
        const hasDishes = checkoutCategories.some(category => {
            return selectedCheckoutDishes[category] !== null;
        });
        submitButton.disabled = !hasDishes;
        submitButton.textContent = 'Отправить заказ';
    }
});

// Загружаем данные блюд из API, затем восстанавливаем выбор по ID.
window.loadDishes()
    .then(dishes => {
        window.dishes = dishes;
        restoreCheckoutDishes(dishes);
        updateCheckoutView();
    })
    .catch(error => {
        console.error('Не удалось загрузить блюда для заказа:', error);
        checkoutEmpty.hidden = false;
        checkoutEmpty.textContent =
            'Не удалось загрузить состав заказа. Обновите страницу или попробуйте позже.';
        document.querySelector('#submit-order').disabled = true;
    });