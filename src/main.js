// Подключаем CSS
import "./style.css";

// Получаем элементы DOM
const form = document.getElementById("rss-form");
const input = document.getElementById("rss-input");
const feedback = document.getElementById("feedback");
const feedsContainer = document.getElementById("feeds-container");

// Функция добавления RSS (пока только логируем URL)
form.addEventListener("submit", (event) => {
  event.preventDefault(); // чтобы страница не перезагружалась
  const url = input.value.trim();

  if (!url) {
    feedback.textContent = "Пожалуйста, введите URL";
    return;
  }

  feedback.textContent = ""; // убираем сообщение об ошибке
  console.log("Добавляем RSS:", url);

  // Здесь позже будет работа с промисами и fetch

  input.value = ""; // очищаем поле
});
