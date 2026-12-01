
// История заказов: загрузка, просмотр, редактирование и удаление.
'use strict';

// API_BASE и API_KEY объявлены в dishes.js.
// Поэтому в orders.html сначала подключается dishes.js.

const ORDERS_URL = `${API_BASE}/labs/api/orders?api_key=${encodeURIComponent(API_KEY)}`;
const MY_DISHES_URL_ORDERS = `${API_BASE}/labs/api/dishes/my?api_key=${encodeURIComponent(API_KEY)}`;
const DEFAULT_DISHES_URL_ORDERS = `${API_BASE}/labs/api/dishes/default?api_key=${encodeURIComponent(API_KEY)}`;

const $ = selector => document.querySelector(selector);

const list = $('#orders-list');
const loading = $('#orders-loading');
const empty = $('#orders-empty');
const errorBox = $('#orders-error');
const detailsDialog = $('#details-dialog');
const editDialog = $('#edit-dialog');
const deleteDialog = $('#delete-dialog');
const editForm = $('#edit-order-form');

let orders = [];
let dishes = [];
let currentOrder = null;
let toastTimeout;

const dishFields = [
    ['soup_id', 'soup'],
    ['main_course_id', 'main'],
    ['salad_id', 'salad'],
    ['drink_id', 'drink'],
    ['dessert_id', 'dessert']
];

// Выполняем запрос к API
async function request(url, options = {}) {
    const response = await fetch(url, options);
    const raw = await response.text();

    let data;

    try {
        data = raw ? JSON.parse(raw) : null;
    } catch {
        data = raw;
    }

    if (!response.ok || (data && typeof data === 'object' && data.error)) {
        throw new Error(data?.error || `Ошибка сервера (${response.status}).`);
    }

    return data;
}

// Получаем массив из ответа API
function asArray(data, key) {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.[key])) return data[key];
    if (Array.isArray(data?.data)) return data.data;

    return [];
}

// Приводим данные блюда к единому виду
function normalizeDish(dish) {
    return {
        ...dish,
        id: String(dish.id),
        price: Number(dish.price),
        category: dish.category === 'main-course'
            ? 'main'
            : dish.category
    };
}

// Загружаем заказы и блюда
async function loadData() {
    const [ordersData, myData, defaultData] = await Promise.all([
        request(ORDERS_URL),

        request(MY_DISHES_URL_ORDERS).catch(error => {
            console.warn('Не загрузились пользовательские блюда:', error);
            return [];
        }),

        request(DEFAULT_DISHES_URL_ORDERS).catch(error => {
            console.warn('Не загрузились стандартные блюда:', error);
            return [];
        })
    ]);

    dishes = [
        ...asArray(myData, 'dishes'),
        ...asArray(defaultData, 'dishes')
    ].map(normalizeDish);

    orders = asArray(ordersData, 'orders').sort((a, b) => {
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

    renderOrders();
}

// Находим блюдо в заказе
function dishFor(order, field, category) {
    const id = order[field];

    if (id === null || id === undefined || id === '') {
        return null;
    }

    return dishes.find(d => {
        return d.category === category && d.id === String(id);
    }) || dishes.find(d => d.id === String(id)) || null;
}

// Получаем все блюда заказа
function selectedDishes(order) {
    return dishFields
        .map(([field, category]) => dishFor(order, field, category))
        .filter(Boolean);
}

// Форматируем цену
function price(value) {
    return `${Number(value || 0).toLocaleString('ru-RU')} ₽`;
}

// Форматируем дату
function date(value) {
    if (!value) return 'Дата не указана';

    const d = new Date(value);

    if (Number.isNaN(d.getTime())) {
        return String(value);
    }

    return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(d);
}

// Форматируем время доставки
function delivery(order) {
    return order.delivery_type === 'by_time' && order.delivery_time
        ? `К ${String(order.delivery_time).slice(0, 5)}`
        : 'Как можно скорее (с 7:00 до 23:00)';
}

// Получаем стоимость заказа
function total(order) {
    const amount =
        order.total_price ??
        order.total ??
        order.price ??
        order.cost;

    if (amount !== undefined && amount !== null && amount !== '') {
        return Number(amount);
    }

    return selectedDishes(order).reduce((sum, dish) => {
        return sum + dish.price;
    }, 0);
}

// Создаём HTML-элемент
function el(tag, className, text) {
    const node = document.createElement(tag);

    if (className) {
        node.className = className;
    }

    if (text !== undefined) {
        node.textContent = text;
    }

    return node;
}

// Добавляем строку с информацией
function addDetail(parent, label, value) {
    parent.append(
        el('dt', '', label),
        el('dd', '', value || 'Не указано')
    );
}

// Отображаем список заказов
function renderOrders() {
    list.replaceChildren();

    loading.hidden = true;
    errorBox.hidden = true;
    empty.hidden = orders.length > 0;

    orders.forEach((order, index) => {
        const card = el('article', 'order-card');
        const top = el('div', 'order-card-top');
        const title = el('div');

        title.append(
            el('h3', 'order-card-number', `Заказ №${index + 1}`),
            el('p', 'order-card-date', date(order.created_at))
        );

        top.append(title);

        const info = el('dl', 'order-card-info');

        const names = selectedDishes(order)
            .map(dish => dish.name)
            .join(', ') || 'Состав заказа не удалось определить';

        const dishRow = el('div', 'order-card-dishes');

        addDetail(dishRow, 'Состав заказа', names);
        info.append(dishRow);

        addDetail(info, 'Стоимость', price(total(order)));
        addDetail(info, 'Время доставки', delivery(order));

        const actions = el('div', 'order-card-actions');

        const buttons = [
            ['Подробнее', 'order-action-button', () => showDetails(order)],
            ['Редактирование', 'order-action-button', () => showEdit(order)],
            ['Удаление', 'order-action-button order-action-delete', () => showDelete(order)]
        ];

        buttons.forEach(([label, className, handler]) => {
            const button = el('button', className, label);

            button.type = 'button';
            button.addEventListener('click', handler);

            actions.append(button);
        });

        card.append(top, info, actions);
        list.append(card);
    });
}

// Загружаем полную информацию об одном заказе
async function fullOrder(order) {
    const url =
        `${API_BASE}/labs/api/orders/${encodeURIComponent(order.id)}` +
        `?api_key=${encodeURIComponent(API_KEY)}`;

    const data = await request(url);

    return data?.order || data?.data || data;
}

// Создаём содержимое окна с подробностями
function detailsMarkup(order) {
    const grid = el('dl', 'details-grid');

    [
        ['Номер заказа', order.id],
        ['Дата оформления', date(order.created_at)],
        ['ФИО', order.full_name],
        ['Электронная почта', order.email],
        ['Телефон', order.phone],
        ['Адрес доставки', order.delivery_address],
        ['Время доставки', delivery(order)],
        ['Комментарий', order.comment || 'Нет комментария']
    ].forEach(([label, value]) => {
        addDetail(grid, label, String(value ?? 'Не указано'));
    });

    const items = selectedDishes(order)
        .map(dish => `${dish.name} — ${price(dish.price)}`)
        .join('; ');

    addDetail(
        grid,
        'Состав заказа',
        items || 'Не удалось определить блюда'
    );

    addDetail(grid, 'Стоимость', price(total(order)));

    return grid;
}

// Открываем подробности заказа
async function showDetails(order) {
    currentOrder = order;

    $('#details-content').replaceChildren(detailsMarkup(order));
    detailsDialog.showModal();

    try {
        const data = await fullOrder(order);

        if (
            detailsDialog.open &&
            String(currentOrder?.id) === String(order.id)
        ) {
            currentOrder = data;

            $('#details-content').replaceChildren(
                detailsMarkup(data)
            );
        }
    } catch (error) {
        console.warn('Подробности заказа:', error);
    }
}

// Открываем форму редактирования
async function showEdit(order) {
    try {
        currentOrder = await fullOrder(order);

        const fields = [
            'full_name',
            'email',
            'phone',
            'delivery_address',
            'delivery_type',
            'comment'
        ];

        fields.forEach(name => {
            editForm.elements[name].value =
                currentOrder[name] || '';
        });

        editForm.elements.delivery_type.value =
            currentOrder.delivery_type || 'now';

        editForm.elements.delivery_time.value =
            currentOrder.delivery_time
                ? String(currentOrder.delivery_time).slice(0, 5)
                : '';

        updateTimeField();

        editDialog.showModal();
    } catch (error) {
        notify(
            `Не удалось открыть заказ: ${error.message}`,
            true
        );
    }
}

// Показываем или скрываем поле времени доставки
function updateTimeField() {
    const required =
        editForm.elements.delivery_type.value === 'by_time';

    editForm.elements.delivery_time.required = required;
    $('#edit-time-field').hidden = !required;

    if (!required) {
        editForm.elements.delivery_time.setCustomValidity('');
    }
}

// Проверяем время доставки
function checkTime() {
    const input = editForm.elements.delivery_time;

    if (editForm.elements.delivery_type.value !== 'by_time') {
        input.setCustomValidity('');
        return true;
    }

    // Не блокируем изменение других полей,
    // если прежнее время доставки уже прошло.
    if (
        currentOrder &&
        input.value === String(currentOrder.delivery_time || '').slice(0, 5)
    ) {
        input.setCustomValidity('');
        return true;
    }

    if (!input.value) {
        input.setCustomValidity('Укажите время доставки.');
        return false;
    }

    const [h, m] = input.value.split(':').map(Number);
    const now = new Date();

    if (h < 7 || h > 23 || m % 5 !== 0) {
        input.setCustomValidity(
            'Время должно быть с 07:00 до 23:00 с шагом 5 минут.'
        );

        return false;
    }

    if (h * 60 + m < now.getHours() * 60 + now.getMinutes()) {
        input.setCustomValidity(
            'Время доставки не может быть раньше текущего времени.'
        );

        return false;
    }

    input.setCustomValidity('');

    return true;
}

// Открываем подтверждение удаления
function showDelete(order) {
    currentOrder = order;

    $('#delete-message').textContent =
        `Вы действительно хотите удалить заказ №${order.id}?`;

    deleteDialog.showModal();
}

// Показываем уведомление
function notify(message, isError = false) {
    const box = $('#orders-toast');

    clearTimeout(toastTimeout);

    box.textContent = message;
    box.classList.toggle('is-error', isError);
    box.classList.add('is-visible');

    toastTimeout = setTimeout(() => {
        box.classList.remove('is-visible');
    }, 3500);
}

// Обновляем историю заказов
async function refresh(showLoading = true) {
    if (showLoading) {
        loading.hidden = false;
        empty.hidden = true;
        errorBox.hidden = true;
        list.replaceChildren();
    }

    try {
        await loadData();
    } catch (error) {
        loading.hidden = true;
        empty.hidden = true;
        errorBox.hidden = false;

        errorBox.textContent =
            `Не удалось загрузить заказы: ${error.message}`;

        console.error('Ошибка загрузки заказов:', error);
    }
}

// Обработчик изменения типа доставки
editForm.elements.delivery_type.addEventListener(
    'change',
    updateTimeField
);

// Обработчик изменения времени доставки
editForm.elements.delivery_time.addEventListener(
    'change',
    checkTime
);

// Закрытие модальных окон
document.querySelectorAll('[data-close-dialog]').forEach(button => {
    button.addEventListener('click', () => {
        button.closest('dialog').close();
    });
});

// Закрытие окна нажатием вне его содержимого
[detailsDialog, editDialog, deleteDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});

// Сохранение изменений заказа
editForm.addEventListener('submit', async event => {
    event.preventDefault();

    if (!currentOrder) return;

    updateTimeField();

    if (!editForm.reportValidity() || !checkTime()) {
        editForm.elements.delivery_time.reportValidity();
        return;
    }

    const names = [
        'full_name',
        'email',
        'phone',
        'delivery_address',
        'delivery_type',
        'comment'
    ];

    const payload = {};

    names.forEach(name => {
        const value = editForm.elements[name].value.trim();

        if (value !== String(currentOrder[name] ?? '')) {
            payload[name] = value;
        }
    });

    if (editForm.elements.delivery_type.value === 'by_time') {
        const time = editForm.elements.delivery_time.value;

        if (
            time !==
            String(currentOrder.delivery_time || '').slice(0, 5)
        ) {
            payload.delivery_time = time;
        }
    }

    if (!Object.keys(payload).length) {
        editDialog.close();
        notify('Изменений нет.');
        return;
    }

    const button = $('#save-order-button');

    button.disabled = true;
    button.textContent = 'Сохраняем...';

    try {
        const url =
            `${API_BASE}/labs/api/orders/${encodeURIComponent(currentOrder.id)}` +
            `?api_key=${encodeURIComponent(API_KEY)}`;

        await request(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        editDialog.close();

        notify('Заказ успешно изменён.');

        await refresh(false);
    } catch (error) {
        notify(
            `Не удалось изменить заказ: ${error.message}`,
            true
        );
    } finally {
        button.disabled = false;
        button.textContent = 'Сохранить';
    }
});

// Удаление заказа
$('#confirm-delete-button').addEventListener('click', async () => {
    if (!currentOrder) return;

    const button = $('#confirm-delete-button');

    button.disabled = true;
    button.textContent = 'Удаляем...';

    try {
        const url =
            `${API_BASE}/labs/api/orders/${encodeURIComponent(currentOrder.id)}` +
            `?api_key=${encodeURIComponent(API_KEY)}`;

        await request(url, {
            method: 'DELETE'
        });

        deleteDialog.close();

        notify('Заказ успешно удалён.');

        await refresh(false);
    } catch (error) {
        notify(
            `Не удалось удалить заказ: ${error.message}`,
            true
        );
    } finally {
        button.disabled = false;
        button.textContent = 'Да';
    }
});

// Кнопка обновления истории
$('#refresh-orders').addEventListener('click', () => {
    refresh();
});

// Первоначальная загрузка
refresh();
