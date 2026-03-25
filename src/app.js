/*
* File: app.js
* Author: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft I N
* Date: 2026-03-25
* Github: https://github.com/BenedekSzasz/
* Licenc: MIT
*/

import { bodyMassIndex } from './bodyMassIndex.js';

const bodyMassIndexform = document.querySelector("#bodyMassIndex");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const bmiInput = document.querySelector("#bmi");

bodyMassIndexform.addEventListener("submit", (event) => {
    event.preventDefault();
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);
    const bmi = weight / (height * height);
    bmiInput.value = bmi;
});