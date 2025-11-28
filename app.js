window.onload = function () {
    const btn = document.getElementById("btnCalcular");
    btn.addEventListener("click", calcularIMC);
};

function calcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const resultado = document.getElementById("resultado");
    const interpretacion = document.getElementById("interpretacion");

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        resultado.textContent = "IMC: -";
        interpretacion.textContent = "Por favor, ingrese valores válidos.";
        interpretacion.style.color = "red";
        return;
    }

    const imc = peso / (altura * altura);

    resultado.textContent = "IMC: " + imc.toFixed(2);

    let texto = "";
    let color = "";

    if (imc >= 25 && imc <= 29.9) {
        texto = "No obeso";
        color = "green";
    } else if (imc >= 30 && imc <= 34.9) {
        texto = "Obeso grado 1";
        color = "orange";
    } else if (imc >= 35 && imc <= 39.9) {
        texto = "Obeso grado 2";
        color = "orangered";
    } else if (imc >= 40) {
        texto = "Obeso grado 3";
        color = "red";
    } else {
        texto = "Por debajo del rango.";
        color = "blue";
    }

    interpretacion.textContent = texto;
    interpretacion.style.color = color;
}
