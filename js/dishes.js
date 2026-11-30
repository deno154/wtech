'use strict';

// Адрес API и ключ доступа
const API_BASE = 'https://web-basics-api-gagashaggy.msk1.amvera.tech';
const API_KEY = '33b5e159-8c9a-3703-975c-ab0f61b72701';

const MY_DISHES_URL =
    `${API_BASE}/labs/api/dishes/my?api_key=${encodeURIComponent(API_KEY)}`;

// Прежний список блюд — состав и количество не меняем
const localDishes = [
    // Супы
    {
        keyword: 'fish-soup',
        name: 'Рыбный суп',
        price: 320,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-chicken.jpg',
        kind: 'fish'
    },
    {
        keyword: 'salmon-soup',
        name: 'Сливочный суп с лососем',
        price: 390,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-mushroom.jpg',
        kind: 'fish'
    },
    {
        keyword: 'beef-borsch',
        name: 'Борщ с говядиной',
        price: 310,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-tomato.jpg',
        kind: 'meat'
    },
    {
        keyword: 'chicken-broth',
        name: 'Куриный бульон',
        price: 270,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-chicken.jpg',
        kind: 'meat'
    },
    {
        keyword: 'mushroom-soup',
        name: 'Грибной крем-суп',
        price: 290,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-mushroom.jpg',
        kind: 'veg'
    },
    {
        keyword: 'tomato-soup',
        name: 'Томатный суп',
        price: 250,
        category: 'soup',
        count: '300 мл',
        image: './images/soup-tomato.jpg',
        kind: 'veg'
    },

    // Главные блюда
    {
        keyword: 'baked-salmon',
        name: 'Запечённый лосось',
        price: 520,
        category: 'main',
        count: '350 г',
        image: './images/main-salmon.jpg',
        kind: 'fish'
    },
    {
        keyword: 'fish-rice',
        name: 'Рыба с рисом',
        price: 460,
        category: 'main',
        count: '350 г',
        image: './images/main-salmon.jpg',
        kind: 'fish'
    },
    {
        keyword: 'chicken-main',
        name: 'Куриная грудка с овощами',
        price: 450,
        category: 'main',
        count: '350 г',
        image: './images/main-chicken.jpg',
        kind: 'meat'
    },
    {
        keyword: 'carbonara',
        name: 'Паста Карбонара',
        price: 420,
        category: 'main',
        count: '350 г',
        image: './images/main-carbonara.jpg',
        kind: 'meat'
    },
    {
        keyword: 'vegetable-lasagna',
        name: 'Овощная лазанья',
        price: 390,
        category: 'main',
        count: '350 г',
        image: './images/main-carbonara.jpg',
        kind: 'veg'
    },
    {
        keyword: 'vegetable-rice',
        name: 'Рис с овощами',
        price: 350,
        category: 'main',
        count: '350 г',
        image: './images/main-chicken.jpg',
        kind: 'veg'
    },

    // Салаты и стартеры
    {
        keyword: 'tuna-salad',
        name: 'Салат с тунцом',
        price: 360,
        category: 'salad',
        count: '200 г',
        image: './images/main-salmon.jpg',
        kind: 'fish'
    },
    {
        keyword: 'chicken-salad',
        name: 'Салат с курицей',
        price: 330,
        category: 'salad',
        count: '200 г',
        image: './images/main-chicken.jpg',
        kind: 'meat'
    },
    {
        keyword: 'greek-salad',
        name: 'Греческий салат',
        price: 280,
        category: 'salad',
        count: '200 г',
        image: './images/soup-tomato.jpg',
        kind: 'veg'
    },
    {
        keyword: 'vegetable-salad',
        name: 'Овощной салат',
        price: 220,
        category: 'salad',
        count: '200 г',
        image: './images/soup-mushroom.jpg',
        kind: 'veg'
    },
    {
        keyword: 'beet-salad',
        name: 'Салат из свёклы',
        price: 240,
        category: 'salad',
        count: '200 г',
        image: './images/soup-tomato.jpg',
        kind: 'veg'
    },
    {
        keyword: 'vegetable-starter',
        name: 'Свежие овощи',
        price: 200,
        category: 'salad',
        count: '180 г',
        image: './images/main-chicken.jpg',
        kind: 'veg'
    },

    // Напитки
    {
        keyword: 'orange-juice',
        name: 'Апельсиновый сок',
        price: 150,
        category: 'drink',
        count: '250 мл',
        image: './images/drink-orange-juice.jpg',
        kind: 'cold'
    },
    {
        keyword: 'berry-lemonade',
        name: 'Ягодный лимонад',
        price: 170,
        category: 'drink',
        count: '300 мл',
        image: './images/drink-orange-juice.jpg',
        kind: 'cold'
    },
    {
        keyword: 'ice-tea',
        name: 'Холодный чай',
        price: 140,
        category: 'drink',
        count: '300 мл',
        image: './images/drink-black-tea.jpg',
        kind: 'cold'
    },
    {
        keyword: 'americano',
        name: 'Американо',
        price: 160,
        category: 'drink',
        count: '200 мл',
        image: './images/drink-cappuccino.jpg',
        kind: 'hot'
    },
    {
        keyword: 'cappuccino',
        name: 'Капучино',
        price: 180,
        category: 'drink',
        count: '200 мл',
        image: './images/drink-cappuccino.jpg',
        kind: 'hot'
    },
    {
        keyword: 'black-tea',
        name: 'Чёрный чай',
        price: 120,
        category: 'drink',
        count: '200 мл',
        image: './images/drink-black-tea.jpg',
        kind: 'hot'
    },

    // Десерты
    {
        keyword: 'berry-yogurt',
        name: 'Ягодный йогурт',
        price: 190,
        category: 'dessert',
        count: '120 г',
        image: './images/dessert-yogurt.svg',
        kind: 'small'
    },
    {
        keyword: 'cheesecake',
        name: 'Чизкейк',
        price: 280,
        category: 'dessert',
        count: '180 г',
        image: './images/dessert-cheesecake.svg',
        kind: 'medium'
    },
    {
        keyword: 'fruit-sorbet',
        name: 'Фруктовый сорбет',
        price: 350,
        category: 'dessert',
        count: '300 г',
        image: './images/dessert-sorbet.svg',
        kind: 'large'
    }
];

// Преобразуем категорию проекта в формат API
function convertCategoryToApi(category) {
    return category === 'main' ? 'main-course' : category;
}

// Преобразуем категорию API в формат проекта
function convertCategoryFromApi(category) {
    return category === 'main-course' ? 'main' : category;
}

// Получаем массив блюд из ответа API
function extractDishes(data) {
    if (Array.isArray(data)) {
        return data;
    }

    if (data && Array.isArray(data.dishes)) {
        return data.dishes;
    }

    if (data && Array.isArray(data.data)) {
        return data.data;
    }

    return [];
}

// Читаем ответ сервера
async function readApiResponse(response) {
    const responseText = await response.text();

    let data = null;

    try {
        data = responseText ? JSON.parse(responseText) : null;
    } catch (error) {
        data = responseText;
    }

    if (!response.ok) {
        throw new Error(
            `Ошибка API: ${response.status}. ${responseText}`
        );
    }

    return data;
}

// Получаем пользовательский список блюд
async function getMyDishes() {
    const response = await fetch(MY_DISHES_URL);
    const data = await readApiResponse(response);

    return extractDishes(data);
}

// Отправляем прежний список блюд в пользовательский API
async function saveInitialDishes() {
    const dishesForApi = localDishes.map((dish, index) => ({
        id: index + 1,
        keyword: dish.keyword,
        name: dish.name,
        price: dish.price,
        category: convertCategoryToApi(dish.category),
        count: dish.count,
        image: dish.image,
        kind: dish.kind
    }));

    const response = await fetch(MY_DISHES_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dishesForApi)
    });

    await readApiResponse(response);
}

// Приводим полученные данные к формату проекта
function normalizeDish(dish) {
    return {
        id: dish.id,
        keyword: dish.keyword,
        name: dish.name,
        price: Number(dish.price),
        category: convertCategoryFromApi(dish.category),
        count: dish.count,
        image: dish.image,
        kind: dish.kind
    };
}

// Загружаем блюда через API
async function loadDishes() {
    try {
        // Сначала проверяем пользовательский список
        let apiDishes = await getMyDishes();

        // Если список пуст, сохраняем в API прежние 27 блюд
        if (apiDishes.length === 0) {
            await saveInitialDishes();
            apiDishes = await getMyDishes();
        }

        if (apiDishes.length === 0) {
            throw new Error('API вернул пустой список блюд.');
        }

        console.log('Блюда успешно загружены из API:', apiDishes.length);

        return apiDishes.map(normalizeDish);

    } catch (error) {
        console.error('Не удалось загрузить блюда из API:', error);

        // Резервный вариант сохраняет работоспособность сайта
        // при временной недоступности сервера
        console.warn('Используется прежний локальный список блюд.');

        return localDishes.map((dish, index) => ({
            ...dish,
            id: index + 1
        }));
    }
}

// Делаем функцию доступной другим скриптам
window.loadDishes = loadDishes;

// Начальное значение массива
window.dishes = [];