"use strict";

const form = document.querySelector("#order-form");
const dish = document.querySelector("#dish");
const quantity = document.querySelector("#quantity");
const result = document.querySelector("#order-result");

form.addEventListener("input", () => {
  result.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const row = document.getElementById(dish.value);
  const portions = quantity.valueAsNumber;
  const calories = Number(row.cells[2].textContent) * portions;
  const name = dish.selectedOptions[0].textContent;
  result.textContent = `Тапсырыс үлгісі расталды. ${name} — ${portions} порция (${calories} ккал).`;
});

form.querySelector("button").disabled = false;
