let movies = [
    {
        title: "Отель Руанда",
        poster: "images/MV5BY2FmMWRmZmQtN2IzMS00OGVmLWFmNjktMTM0YWQzODcwYTEwXkEyXkFqcGc@._V1_.jpg",
        imdb: "https://www.imdb.com/title/tt0395169/",
        ratings: []
    },
    {
        title: "Матрица",
        poster: "",
        imdb: "",
        ratings: []
    }
];

// Глобальные элементы страницы, которые существуют в единственном экземпляре
const moviesList = document.querySelector("#movies-list");
const userInput = document.querySelector("#user-select");

function renderMovies() {
    // Очищаем контейнер перед отрисовкой
    moviesList.innerHTML = "";

    // Перебираем каждый фильм в массиве
    movies.forEach(movie => {
        // 1. Создаем обертку карточки
        const card = document.createElement("div");
        card.classList.add("movie-card");

        // 2. Наполняем чистым HTML (без JS-кода внутри)
        card.innerHTML = `
            <img src="${movie.poster}" class="movie-card-img" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <a href="${movie.imdb}" target="_blank">
                Открыть на IMDb
            </a>
            <label>
                <select class="status-select">
                    <option>Просмотрено</option>
                    <option>Брошено</option>
                </select>
            </label>
            <input type="number" class="rating-input" min="1" max="10" step="0.5">
            <button class="save-rating-button">
                Сохранить
            </button>
            <ul class="ratings-display"></ul>
        `;

        // 3. Ищем элементы ВНУТРИ этой конкретной карточки
        const saveButton = card.querySelector(".save-rating-button");
        const ratingInput = card.querySelector(".rating-input");
        const ratingsDisplay = card.querySelector(".ratings-display");

        // 4. Вешаем обработчик клика на кнопку именно этой карточки
        saveButton.addEventListener("click", () => {
            if (!userInput.value || !ratingInput.value) {
                alert("Выберите имя и введите оценку");
                return;
            }

            const score = Number(ratingInput.value);
            if (score < 0 || score > 10) {
                alert('Оценка должна быть от 0 до 10');
                return;
            }

            const li = document.createElement("li");

            // Проверка и раскраска
            if (score < 5) {
                li.classList.add("rating-low");
            } else if (score < 7) {
                li.classList.add("rating-mid");
            } else {
                li.classList.add("rating-high");
            }

            // Добавляем текст и выводим в список конкретной карточки
            const userName = userInput.options[userInput.selectedIndex].text;
            li.textContent = `${userName}: ${ratingInput.value}`;
            ratingsDisplay.append(li);

            // Очищаем инпут
            ratingInput.value = "";
        });

        // 5. Отправляем готовую "заряженную" карточку на страницу
        moviesList.append(card);
    });
}

// Запускаем отрисовку при загрузке скрипта
renderMovies();