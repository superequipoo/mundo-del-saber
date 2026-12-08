const bancoPreguntas = [

    // EXPONENTES Y RAÍCES

    {
        tema: "Exponentes",
        pregunta: "¿Cuánto es 2⁴?",
        opciones: ["8", "12", "16", "24"],
        correcta: "16",
        explicacion: "2⁴ significa 2 × 2 × 2 × 2 = 16."
    },
    {
        tema: "Exponentes",
        pregunta: "¿Cuál es el resultado de 3²?",
        opciones: ["6", "9", "12", "5"],
        correcta: "9",
        explicacion: "3² significa 3 × 3 = 9."
    },
    {
        tema: "Exponentes",
        pregunta: "¿Cuál es el resultado de 5⁰?",
        opciones: ["0", "5", "1", "25"],
        correcta: "1",
        explicacion: "Todo número diferente de cero elevado a la potencia cero es igual a uno."
    },
    {
        tema: "Exponentes",
        pregunta: "¿Cómo se simplifica a² × a³?",
        opciones: ["a⁶", "a⁵", "a¹", "a⁹"],
        correcta: "a⁵",
        explicacion: "Cuando se multiplican potencias de la misma base, se suman los exponentes: 2 + 3 = 5."
    },
    {
        tema: "Exponentes",
        pregunta: "¿Cuánto es 4³?",
        opciones: ["12", "16", "64", "48"],
        correcta: "64",
        explicacion: "4³ significa 4 × 4 × 4 = 64."
    },
    {
        tema: "Raíces",
        pregunta: "¿Cuál es la raíz cuadrada de 81?",
        opciones: ["7", "8", "9", "10"],
        correcta: "9",
        explicacion: "9 × 9 = 81, por eso √81 = 9."
    },
    {
        tema: "Raíces",
        pregunta: "¿Cuál es la raíz cúbica de 27?",
        opciones: ["2", "3", "6", "9"],
        correcta: "3",
        explicacion: "3 × 3 × 3 = 27, por eso la raíz cúbica de 27 es 3."
    },

    // EXPRESIONES ALGEBRAICAS

    {
        tema: "Álgebra",
        pregunta: "En la expresión 7x + 4, ¿cuál es el coeficiente?",
        opciones: ["4", "x", "7", "11"],
        correcta: "7",
        explicacion: "El coeficiente es el número que multiplica a la variable. En este caso es 7."
    },
    {
        tema: "Álgebra",
        pregunta: "En la expresión 3x + 8, ¿cuál es la constante?",
        opciones: ["3", "x", "8", "11"],
        correcta: "8",
        explicacion: "La constante es el número que no tiene una variable."
    },
    {
        tema: "Álgebra",
        pregunta: "¿Cuánto es 4x + 3x?",
        opciones: ["7x", "12x", "x", "7"],
        correcta: "7x",
        explicacion: "Se suman los coeficientes de los términos semejantes: 4 + 3 = 7."
    },
    {
        tema: "Álgebra",
        pregunta: "¿Cuál de las siguientes expresiones es un binomio?",
        opciones: ["5x", "x + 4", "x² + 2x + 1", "8"],
        correcta: "x + 4",
        explicacion: "Un binomio es una expresión algebraica formada por dos términos."
    },
    {
        tema: "Álgebra",
        pregunta: "Si x = 4, ¿cuánto vale 2x + 3?",
        opciones: ["8", "9", "11", "12"],
        correcta: "11",
        explicacion: "Sustituimos x por 4: 2(4) + 3 = 8 + 3 = 11."
    },

    // ECUACIONES DE PRIMER GRADO

    {
        tema: "Ecuaciones",
        pregunta: "Resuelve: x + 6 = 14.",
        opciones: ["6", "7", "8", "9"],
        correcta: "8",
        explicacion: "Restamos 6 en ambos lados: x = 14 - 6 = 8."
    },
    {
        tema: "Ecuaciones",
        pregunta: "Resuelve: x - 5 = 12.",
        opciones: ["7", "15", "17", "18"],
        correcta: "17",
        explicacion: "Sumamos 5 en ambos lados: x = 12 + 5 = 17."
    },
    {
        tema: "Ecuaciones",
        pregunta: "Resuelve: 3x = 21.",
        opciones: ["6", "7", "8", "9"],
        correcta: "7",
        explicacion: "Dividimos ambos lados entre 3: x = 21 ÷ 3 = 7."
    },
    {
        tema: "Ecuaciones",
        pregunta: "Resuelve: 2x + 4 = 12.",
        opciones: ["2", "3", "4", "6"],
        correcta: "4",
        explicacion: "Restamos 4: 2x = 8. Después dividimos entre 2: x = 4."
    },
    {
        tema: "Ecuaciones",
        pregunta: "¿Qué operación inversa permite eliminar una suma?",
        opciones: ["Multiplicación", "Resta", "División", "Potencia"],
        correcta: "Resta",
        explicacion: "La resta es la operación inversa de la suma."
    },

    // PROPORCIONALIDAD Y PORCENTAJES

    {
        tema: "Proporcionalidad",
        pregunta: "Si 2 cuadernos cuestan $40, ¿cuánto cuestan 4?",
        opciones: ["$60", "$70", "$80", "$100"],
        correcta: "$80",
        explicacion: "Cada cuaderno cuesta $20. Entonces 4 × 20 = $80."
    },
    {
        tema: "Porcentajes",
        pregunta: "¿Cuánto es el 10% de 300?",
        opciones: ["10", "20", "30", "60"],
        correcta: "30",
        explicacion: "Calculamos 300 × 10 ÷ 100 = 30."
    },
    {
        tema: "Porcentajes",
        pregunta: "¿Cuánto es el 25% de 200?",
        opciones: ["25", "40", "50", "75"],
        correcta: "50",
        explicacion: "Calculamos 200 × 25 ÷ 100 = 50."
    },
    {
        tema: "Proporcionalidad",
        pregunta: "Si 5 lápices cuestan $25, ¿cuánto cuesta uno?",
        opciones: ["$3", "$4", "$5", "$10"],
        correcta: "$5",
        explicacion: "Dividimos el precio total entre la cantidad: 25 ÷ 5 = 5."
    },
    {
        tema: "Proporcionalidad",
        pregunta: "Si aumenta la velocidad para recorrer la misma distancia, ¿qué sucede con el tiempo?",
        opciones: [
            "Aumenta",
            "Disminuye",
            "Permanece igual",
            "Se multiplica por cero"
        ],
        correcta: "Disminuye",
        explicacion: "La velocidad y el tiempo son inversamente proporcionales cuando la distancia permanece constante."
    },
    {
        tema: "Porcentajes",
        pregunta: "Una camisa cuesta $400 y tiene 50% de descuento. ¿Cuánto se descuenta?",
        opciones: ["$100", "$150", "$200", "$250"],
        correcta: "$200",
        explicacion: "El 50% es la mitad. La mitad de $400 es $200."
    }

];

// VARIABLES

let preguntasActuales = [];
let respuestasUsuario = {};
let calificado = false;

const contenedor = document.getElementById("contenedorPreguntas");
const btnComenzar = document.getElementById("btnComenzar");
const btnCalificar = document.getElementById("btnCalificar");
const btnNuevo = document.getElementById("btnNuevo");

const contador = document.getElementById("contador");
const aciertos = document.getElementById("aciertos");
const barraProgreso = document.getElementById("barraProgreso");

const resultado = document.getElementById("resultado");
const calificacion = document.getElementById("calificacion");
const mensajeResultado = document.getElementById("mensajeResultado");
const resumenResultado = document.getElementById("resumenResultado");


// MEZCLAR ELEMENTOS

function mezclar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;
}


// SELECCIONAR 10 PREGUNTAS DIFERENTES

function seleccionarPreguntas() {

    preguntasActuales = mezclar(bancoPreguntas).slice(0, 10);

}


// COMENZAR EJERCICIOS

function comenzarEjercicios() {

    seleccionarPreguntas();

    respuestasUsuario = {};
    calificado = false;

    resultado.classList.remove("visible");

    btnComenzar.hidden = true;
    btnCalificar.disabled = false;
    btnNuevo.hidden = true;

    mostrarPreguntas();
    actualizarProgreso();

}


// MOSTRAR PREGUNTAS

function mostrarPreguntas() {

    contenedor.innerHTML = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const opcionesMezcladas = mezclar(pregunta.opciones);

        const tarjeta = document.createElement("article");

        tarjeta.className = "pregunta";

        tarjeta.innerHTML = `
            <div class="pregunta-cabecera">

                <span class="numero-pregunta">
                    Pregunta ${indice + 1}
                </span>

                <span class="tema-pregunta">
                    ${pregunta.tema}
                </span>

            </div>

            <h3>${pregunta.pregunta}</h3>

            <div class="opciones">

                ${opcionesMezcladas.map(opcion => `
                    <button class="opcion" type="button">
                        ${opcion}
                    </button>
                `).join("")}

            </div>

            <div
                class="retroalimentacion"
                id="explicacion-${indice}">
            </div>
        `;

        const botones = tarjeta.querySelectorAll(".opcion");

        botones.forEach(boton => {

            boton.addEventListener("click", () => {

                if (calificado) return;

                respuestasUsuario[indice] =
                    boton.textContent.trim();

                botones.forEach(b => {
                    b.classList.remove("seleccionada");
                });

                boton.classList.add("seleccionada");

                actualizarProgreso();

            });

        });

        contenedor.appendChild(tarjeta);

    });

}


// ACTUALIZAR PROGRESO

function actualizarProgreso() {

    const respondidas = Object.keys(respuestasUsuario).length;

    contador.textContent =
        `Respondidas: ${respondidas} de 10`;

    aciertos.textContent =
        `Pendientes: ${10 - respondidas}`;

    barraProgreso.style.width =
        `${respondidas * 10}%`;

}


// CALIFICAR EJERCICIOS

function calificarEjercicios() {

    if (calificado) return;

    const respondidas = Object.keys(respuestasUsuario).length;

    if (respondidas < 10) {

        alert("Responde las 10 preguntas antes de calificar.");

        return;
    }

    calificado = true;

    let totalCorrectas = 0;

    const tarjetas = contenedor.querySelectorAll(".pregunta");

    preguntasActuales.forEach((pregunta, indice) => {

        const tarjeta = tarjetas[indice];

        const botones = tarjeta.querySelectorAll(".opcion");

        const respuesta = respuestasUsuario[indice];

        const correcta = respuesta === pregunta.correcta;

        if (correcta) {
            totalCorrectas++;
        }

        botones.forEach(boton => {

            const texto = boton.textContent.trim();

            if (texto === pregunta.correcta) {
                boton.classList.add("correcta");
            }

            if (texto === respuesta && !correcta) {
                boton.classList.add("incorrecta");
            }

            boton.disabled = true;

        });

        const explicacion =
            document.getElementById(`explicacion-${indice}`);

        explicacion.classList.add("visible");

        explicacion.innerHTML = `
            <strong>
                ${correcta ? "¡Respuesta correcta!" : "Respuesta incorrecta."}
            </strong>

            <br>

            Respuesta correcta: ${pregunta.correcta}.

            <br>

            ${pregunta.explicacion}
        `;

    });

    mostrarResultado(totalCorrectas);

    btnCalificar.disabled = true;

    btnNuevo.hidden = false;

}


// MOSTRAR RESULTADO

function mostrarResultado(total) {

    const porcentaje = total * 10;

    calificacion.textContent = `${total}/10`;

    if (total >= 9) {

        mensajeResultado.textContent =
            "¡Excelente! Tienes un gran dominio de estos temas.";

    } else if (total >= 7) {

        mensajeResultado.textContent =
            "¡Muy bien! Vas por buen camino.";

    } else if (total >= 5) {

        mensajeResultado.textContent =
            "Buen intento. Sigue practicando para mejorar.";

    } else {

        mensajeResultado.textContent =
            "No te desanimes. Repasa los temas e inténtalo nuevamente.";

    }

    resumenResultado.textContent =
        `Obtuviste ${porcentaje}% de respuestas correctas.`;

    resultado.classList.add("visible");

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// EVENTOS DE LOS BOTONES

btnComenzar.addEventListener(
    "click",
    comenzarEjercicios
);

btnCalificar.addEventListener(
    "click",
    calificarEjercicios
);

btnNuevo.addEventListener(
    "click",
    comenzarEjercicios
);