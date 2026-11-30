
'use strict';

window.dishes = [

    // ==============================
    // СУПЫ
    // ==============================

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


    // ==============================
    // ГЛАВНЫЕ БЛЮДА
    // ==============================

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


    // ==============================
    // САЛАТЫ И СТАРТЕРЫ
    // ==============================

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


    // ==============================
    // НАПИТКИ
    // ==============================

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


    // ==============================
    // ДЕСЕРТЫ — 3 БЛЮДА
    // ==============================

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
