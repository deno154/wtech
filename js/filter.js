
'use strict';

// Находим все секции меню
const menuSections = document.querySelectorAll('.menu-section');


// Подключаем фильтры каждой категории
menuSections.forEach(section => {

    const filterButtons = section.querySelectorAll('.filter-button');

    const dishGrid = section.querySelector('.dish-grid');


    // Проверяем наличие необходимых элементов
    if (!dishGrid || filterButtons.length === 0) {
        return;
    }


    // Обрабатываем каждую кнопку фильтра
    filterButtons.forEach(button => {

        button.addEventListener('click', function () {

            // Получаем тип блюда из кнопки
            const selectedKind = this.getAttribute('data-kind');

            // Проверяем, был ли фильтр уже выбран
            const isActive = this.classList.contains('active');


            // Снимаем активность со всех кнопок этой секции
            filterButtons.forEach(filterButton => {

                filterButton.classList.remove('active');

                filterButton.setAttribute('aria-pressed', 'false');

            });


            // Получаем карточки только текущей категории
            const cards = dishGrid.querySelectorAll('.dish-card');


            // Если повторно нажали на активный фильтр,
            // показываем все карточки
            if (isActive) {

                cards.forEach(card => {

                    card.style.display = 'flex';

                });

                return;
            }


            // Активируем выбранный фильтр
            this.classList.add('active');

            this.setAttribute('aria-pressed', 'true');


            // Показываем только подходящие блюда
            cards.forEach(card => {

                const cardKind = card.getAttribute('data-kind');

                if (cardKind === selectedKind) {

                    card.style.display = 'flex';

                } else {

                    card.style.display = 'none';

                }

            });

        });

    });

});
