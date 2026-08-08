const contentForm = document.querySelector('.content-form');

// FORM dentro do content-form

const form = document.createElement("div");
form.classList.add("form");

const form1 = document.createElement("div");
form1.classList.add("form-1");

const title = document.createElement("p");
title.classList.add("label-large");
title.textContent = "quero sortear:";

const description = document.createElement("p");
description.classList.add("paragraph-large");
description.textContent =
  'defina o intervalo e a quantidade de números, clique em "Sortear" e veja os resultados na tela. É rápido e fácil!';

form1.append(title, description);

const form2 = document.createElement("div");
form2.classList.add("form-2");

const numbersChoice = document.createElement("div");
numbersChoice.classList.add("numbers-choice");

const fields = [
  { className: "numbers-choice-1", text: "números" },
  { className: "numbers-choice-2", text: "de" },
  { className: "numbers-choice-3", text: "de" }
];

fields.forEach(({ className, text }) => {
  const feature = document.createElement("div");
  feature.classList.add(className, "numbers-choice-features");

  const label = document.createElement("label");
  label.classList.add("number-of", "label-small");
  label.textContent = text;

  const inputContainer = document.createElement("div");
  inputContainer.classList.add("input-container");

  const input = document.createElement("input");
  input.type = "number";
  input.classList.add("input-number");
  input.placeholder = "0";

  inputContainer.appendChild(input);
  feature.append(label, inputContainer);
  numbersChoice.appendChild(feature);
});

const dontRepeat = document.createElement("div");
dontRepeat.classList.add("dont-repeat");

const dontRepeatButton = document.createElement("div");
dontRepeatButton.classList.add("dont-repeat-button");

const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.name = "dont-repeat";
checkbox.id = "dont-repeat";

const circle = document.createElement("div");
circle.classList.add("circle");

dontRepeatButton.append(checkbox, circle);

const dontRepeatLabel = document.createElement("label");
dontRepeatLabel.classList.add("dont-repeat-label");
dontRepeatLabel.textContent = "Não repetir número";

dontRepeat.append(dontRepeatButton, dontRepeatLabel);
form2.append(numbersChoice, dontRepeat);

const form3 = document.createElement("div");
form3.classList.add("form-3");

const buttonSort = document.createElement("div");
buttonSort.classList.add("button-sort");

const buttonInput = document.createElement("input");
buttonInput.type = "button";
buttonInput.classList.add("button-sort-button");

const buttonText = document.createElement("span");
buttonText.textContent = "sortear";

const imgButtonSort = document.createElement("div");
imgButtonSort.classList.add("img-button-sort");

buttonSort.append(buttonInput, buttonText, imgButtonSort);
form3.appendChild(buttonSort);

form.append(form1, form2, form3);
contentForm.appendChild(form);