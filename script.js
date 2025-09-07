const list = document.querySelector("#list");
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const buttons = document.querySelectorAll(".delete");

function handleSubmit() {
  const value = input.value;

  const newLi = document.createElement("li");
  newLi.classList = "item";

  const newSpan = document.createElement("span");
  newSpan.innerHTML = value;
  newLi.appendChild(newSpan);

  const newButton = document.createElement("button");
  newButton.innerHTML = "sil";
  newButton.classList = "delete";
  newButton.onclick = handleDelete;
  newLi.appendChild(newButton);

  list.appendChild(newLi);

  input.value = "";
}

function handleDelete(event) {
  const parentElement = event.srcElement.parentNode;
  list.removeChild(parentElement);
}

form.addEventListener("submit", handleSubmit);
buttons.forEach((button) => button.addEventListener("click", handleDelete));
