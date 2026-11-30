"use strict";

const figures = {
  rectangle: {
    dimension: "Ұзындығы (см)",
    perimeterLabel: "Периметрі",
    formula: "S = a × b · P = 2 × (a + b)",
    calculate: (length, width) => [length * width, 2 * (length + width)],
  },
  square: {
    dimension: "Қабырғасы (см)",
    perimeterLabel: "Периметрі",
    formula: "S = a² · P = 4 × a",
    calculate: (side) => [side * side, 4 * side],
  },
  circle: {
    dimension: "Радиусы (см)",
    perimeterLabel: "Шеңбер ұзындығы",
    formula: "S = π × r² · C = 2 × π × r",
    calculate: (radius) => [Math.PI * (radius * radius), 2 * Math.PI * radius],
  },
};

const form = document.querySelector("#geometry-form");
const inputs = [form.elements["dimension-one"], form.elements["dimension-two"]];
const widthField = document.querySelector("#width-field");
const dimensionLabel = document.querySelector("#dimension-label");
const diagram = document.querySelector("#geometry-diagram");
const formula = document.querySelector("#geometry-formula");
const perimeterLabel = document.querySelector("#geometry-perimeter-label");
const areaOutput = document.querySelector("#geometry-area");
const perimeterOutput = document.querySelector("#geometry-perimeter");
const error = document.querySelector("#geometry-error");

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumSignificantDigits: 10,
  useGrouping: false,
});
const scientificFormat = new Intl.NumberFormat("en-US", {
  maximumSignificantDigits: 10,
  notation: "scientific",
});
const decimal = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i;

function formatNumber(number) {
  const formatter = number < 0.0001 || number >= 1e10 ? scientificFormat : numberFormat;
  return formatter.format(number).replace(".", ",");
}

function parseLength(text) {
  const value = text.trim();
  if (!decimal.test(value)) {
    throw new Error("Сан енгізіңіз. Мысалы, 2,5.");
  }

  const number = Number(value.replace(",", "."));
  if (!Number.isFinite(number) || number <= 0) {
    throw new Error("Өлшем нөлден үлкен және шекті сан болуы керек.");
  }
  return number;
}

function clearResult() {
  areaOutput.textContent = "—";
  perimeterOutput.textContent = "—";
  error.textContent = "";
  for (const input of inputs) {
    input.removeAttribute("aria-invalid");
  }
}

function clearInputs() {
  for (const input of inputs) {
    input.value = "";
  }
  clearResult();
}

function updateFigure() {
  const selected = form.elements.figure.value;
  const figure = figures[selected];
  widthField.hidden = selected !== "rectangle";
  inputs[1].disabled = widthField.hidden;
  dimensionLabel.textContent = figure.dimension;
  diagram.dataset.figure = selected;
  formula.textContent = figure.formula;
  perimeterLabel.textContent = figure.perimeterLabel;
  clearInputs();
}

form.addEventListener("input", (event) => {
  if (inputs.includes(event.target)) {
    clearResult();
  }
});

form.addEventListener("change", (event) => {
  if (event.target.name === "figure") {
    updateFigure();
  }
});

form.addEventListener("reset", (event) => {
  event.preventDefault();
  clearInputs();
  inputs[0].focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearResult();

  const dimensions = [];
  for (const input of inputs.filter((field) => !field.disabled)) {
    try {
      dimensions.push(parseLength(input.value));
    } catch (invalidLength) {
      error.textContent = invalidLength.message;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
  }

  const [area, perimeter] = figures[form.elements.figure.value].calculate(...dimensions);
  if (!Number.isFinite(area) || !Number.isFinite(perimeter) || area <= 0) {
    error.textContent = "Нәтиже есептеуге тым үлкен немесе тым кіші.";
    return;
  }

  areaOutput.textContent = `${formatNumber(area)} см²`;
  perimeterOutput.textContent = `${formatNumber(perimeter)} см`;
});

updateFigure();
document.querySelector("#geometry-submit").disabled = false;
