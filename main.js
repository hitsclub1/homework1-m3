// === 1) Изменяем текст и картинку ===
document.getElementById("title").textContent = "Новый заголовок";
document.getElementById("text").textContent = "Это новый текст параграфа!";
document.getElementById("image").src = "https://picsum.photos/200/150";

// === 2) Создаём список и удаляем последний элемент ===
const ul = document.createElement("ul");

for (let i = 1; i <= 5; i++) {
  const li = document.createElement("li");
  li.textContent = "Элемент " + i;
  ul.appendChild(li);
}

document.getElementById("list-container").appendChild(ul);

// Удаляем последний элемент списка
ul.lastElementChild.remove();
