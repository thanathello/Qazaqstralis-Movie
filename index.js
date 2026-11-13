const userInput = document.querySelector("#user-select");
const saveButton = document.querySelector(".save-rating-button");
const ratingInput = document.querySelector(".rating-input");
const ratingsDisplay = document.querySelector(".ratings-display");

saveButton.addEventListener("click", () => {
        if (!userInput.value || !ratingInput.value) {
            alert("Выберите имя и введите команду");
            return;
        }

        const score = Number(ratingInput.value);
        if (score < 0 || score > 10) {
            alert('Оценка должна быть от 0 до 10');
            return;
        }

        const li = document.createElement("li");

        if (score < 5) {
            li.classList.add("rating-low");
        } else if (score < 7) {
            li.classList.add("rating-mid");
        } else {
            li.classList.add("rating-high");
        }

        const userName = userInput.options[userInput.selectedIndex].text
        li.textContent = `${userName}: ${ratingInput.value}`;
        ratingsDisplay.append(li);
        ratingInput.value = "";

});