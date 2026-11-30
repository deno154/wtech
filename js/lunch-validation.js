
'use strict';

// Допустимые комбинации ланча
const lunchCombinations = [
    ['soup', 'main', 'salad', 'drink'],
    ['soup', 'main', 'drink'],
    ['soup', 'salad', 'drink'],
    ['main', 'salad', 'drink'],
    ['main', 'drink']
];


// Определяем состав заказа
function getSelectedCategories() {

    return Object.keys(window.selectedDishes).filter(category => {
        return window.selectedDishes[category] !== null;
    });

}


// Проверяем, соответствует ли заказ одному из вариантов ланча
function isValidLunch(selectedCategories) {

    // Десерт можно добавлять к любому варианту
    const mainCategories = selectedCategories.filter(
        category => category !== 'dessert'
    );

    return lunchCombinations.some(combination => {

        // Количество категорий должно совпадать
        if (combination.length !== mainCategories.length) {
            return false;
        }

        // Проверяем наличие всех категорий комбинации
        return combination.every(category => {
            return mainCategories.includes(category);
        });

    });

}


// Определяем текст уведомления
function getNotificationMessage() {

    const selected = getSelectedCategories();

    const hasSoup = selected.includes('soup');
    const hasMain = selected.includes('main');
    const hasSalad = selected.includes('salad');
    const hasDrink = selected.includes('drink');
    const hasDessert = selected.includes('dessert');


    // Ничего не выбрано
    if (selected.length === 0) {
        return 'Ничего не выбрано. Выберите блюда для заказа';
    }


    // Проверяем допустимые комбинации
    if (isValidLunch(selected)) {
        return null;
    }


    // Выбран салат, но нет супа и главного блюда
    if (hasSalad && !hasSoup && !hasMain) {
        return 'Выберите суп или главное блюдо';
    }


    // Выбран суп, но нет главного блюда и салата
    if (hasSoup && !hasMain && !hasSalad) {
        return 'Выберите главное блюдо/салат/стартер';
    }


    // Выбран напиток или десерт, но нет основной части заказа
    if (!hasMain && !hasSoup && !hasSalad && (hasDrink || hasDessert)) {
        return 'Выберите главное блюдо';
    }


    // Есть основная часть заказа, но отсутствует напиток
    if (!hasDrink && (hasSoup || hasMain || hasSalad)) {
        return 'Выберите напиток';
    }


    // Дополнительная проверка
    if (!hasMain && (hasDrink || hasDessert)) {
        return 'Выберите главное блюдо';
    }

    return 'Выберите главное блюдо';
}


// Создаём модальное уведомление
function showNotification(message) {

    // Удаляем предыдущее уведомление, если оно осталось
    const previousNotification = document.querySelector(
        '.notification-overlay'
    );

    if (previousNotification) {
        previousNotification.remove();
    }


    // Затемняющий фон
    const overlay = document.createElement('div');

    overlay.className = 'notification-overlay';


    // Окно уведомления
    const dialog = document.createElement('div');

    dialog.className = 'notification-dialog';

    dialog.setAttribute('role', 'alertdialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-label', 'Уведомление о составе заказа');


    // Текст уведомления
    const text = document.createElement('p');

    text.className = 'notification-text';
    text.textContent = message;


    // Кнопка закрытия
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'notification-button';
    button.textContent = 'Окей';


    // Удаляем уведомление при нажатии
    button.addEventListener('click', () => {
        overlay.remove();
    });


    // Собираем окно
    dialog.append(text, button);

    overlay.append(dialog);

    // Показываем уведомление поверх страницы
    document.body.append(overlay);

    // Переводим фокус на кнопку
    button.focus();

}


// Проверка при отправке формы
const orderFormForValidation = document.querySelector('.order-form');

orderFormForValidation.addEventListener('submit', event => {

    // Получаем сообщение об ошибке
    const message = getNotificationMessage();

    // Если заказ неправильный, запрещаем отправку
    if (message !== null) {

        event.preventDefault();

        // Показываем уведомление
        showNotification(message);

    }

});
