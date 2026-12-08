const bancoPreguntas = [
    // NÚMEROS NATURALES Y ENTEROS
    {
        tema: "Números enteros",
        pregunta: "¿Cuál de los siguientes números es negativo?",
        opciones: ["8", "0", "-5", "12"],
        correcta: "-5",
        explicacion: "Los números negativos son menores que cero y se representan con el signo menos."
    },
    {
        tema: "Números enteros",
        pregunta: "¿Cuál es el resultado de -6 + 10?",
        opciones: ["-16", "16", "4", "-4"],
        correcta: "4",
        explicacion: "Como los signos son diferentes, restamos 10 - 6 = 4 y conservamos el signo del número con mayor valor absoluto."
    },
    {
        tema: "Números enteros",
        pregunta: "¿Qué número es mayor?",
        opciones: ["-9", "-3", "-12", "-15"],
        correcta: "-3",
        explicacion: "Entre números negativos, el que está más cerca de cero es el mayor."
    },
    {
        tema: "Números enteros",
        pregunta: "¿Cuál es el valor absoluto de -14?",
        opciones: ["-14", "0", "14", "28"],
        correcta: "14",
        explicacion: "El valor absoluto representa la distancia al cero, por eso siempre es positivo o cero."
    },
    {
        tema: "Números naturales",
        pregunta: "¿Cuál de estos números es natural?",
        opciones: ["-7", "3", "-2", "-10"],
        correcta: "3",
        explicacion: "Los números naturales se utilizan para contar: 1, 2, 3, 4 y así sucesivamente. En algunas convenciones también se incluye el cero."
    },

    // FRACCIONES Y DECIMALES
    {
        tema: "Fracciones",
        pregunta: "En la fracción 3/8, ¿cuál es el denominador?",
        opciones: ["3", "8", "11", "5"],
        correcta: "8",
        explicacion: "El denominador es el número de abajo e indica en cuántas partes iguales se divide la unidad."
    },
    {
        tema: "Fracciones",
        pregunta: "¿Cuál fracción es equivalente a 1/2?",
        opciones: ["2/3", "2/4", "3/5", "1/4"],
        correcta: "2/4",
        explicacion: "Al multiplicar el numerador y el denominador de 1/2 por 2, obtenemos 2/4."
    },
    {
        tema: "Fracciones",
        pregunta: "¿Cuánto es 1/4 + 2/4?",
        opciones: ["3/4", "2/8", "1/2", "3/8"],
        correcta: "3/4",
        explicacion: "Cuando los denominadores son iguales, sumamos los numeradores y conservamos el denominador."
    },
    {
        tema: "Decimales",
        pregunta: "¿Cómo se lee el número decimal 0.5?",
        opciones: ["Cinco enteros", "Cinco décimos", "Cinco centésimos", "Cincuenta enteros"],
        correcta: "Cinco décimos",
        explicacion: "El primer lugar después del punto decimal representa los décimos."
    },
    {
        tema: "Decimales",
        pregunta: "¿Cuál es el resultado de 2.5 + 1.3?",
        opciones: ["3.8", "3.5", "4.8", "2.8"],
        correcta: "3.8",
        explicacion: "Sumamos las partes decimales y las unidades: 2.5 + 1.3 = 3.8."
    },

    // OPERACIONES BÁSICAS
    {
        tema: "Suma",
        pregunta: "¿Cuál es el resultado de 245 + 132?",
        opciones: ["367", "377", "387", "357"],
        correcta: "377",
        explicacion: "245 + 132 = 377."
    },
    {
        tema: "Resta",
        pregunta: "¿Cuánto es 500 - 275?",
        opciones: ["225", "235", "215", "275"],
        correcta: "225",
        explicacion: "Al restar 275 a 500 obtenemos 225."
    },
    {
        tema: "Multiplicación",
        pregunta: "¿Cuánto es 12 × 8?",
        opciones: ["86", "94", "96", "108"],
        correcta: "96",
        explicacion: "12 multiplicado por 8 es igual a 96."
    },
    {
        tema: "División",
        pregunta: "¿Cuál es el resultado de 81 ÷ 9?",
        opciones: ["8", "9", "10", "7"],
        correcta: "9",
        explicacion: "81 dividido entre 9 es 9, porque 9 × 9 = 81."
    },
    {
        tema: "Jerarquía de operaciones",
        pregunta: "¿Cuál es el resultado de 5 + 3 × 2?",
        opciones: ["16", "13", "11", "10"],
        correcta: "11",
        explicacion: "Primero se realiza la multiplicación: 3 × 2 = 6. Después sumamos 5 + 6 = 11."
    },

    // PROPORCIONALIDAD
    {
        tema: "Proporcionalidad",
        pregunta: "Si 2 cuadernos cuestan $30, ¿cuánto cuestan 4 cuadernos al mismo precio?",
        opciones: ["$45", "$50", "$60", "$70"],
        correcta: "$60",
        explicacion: "Cada cuaderno cuesta $15. Entonces, 4 × 15 = $60."
    },
    {
        tema: "Proporcionalidad",
        pregunta: "¿Qué sucede en una proporción directa?",
        opciones: [
            "Una cantidad aumenta y la otra disminuye",
            "Ambas cantidades aumentan o disminuyen en la misma relación",
            "Las cantidades no cambian",
            "Una cantidad siempre es cero"
        ],
        correcta: "Ambas cantidades aumentan o disminuyen en la misma relación",
        explicacion: "En la proporcionalidad directa, cuando una cantidad aumenta, la otra también aumenta en la misma proporción."
    },
    {
        tema: "Porcentajes",
        pregunta: "¿Cuánto es el 50% de 200?",
        opciones: ["50", "75", "100", "150"],
        correcta: "100",
        explicacion: "El 50% representa la mitad. La mitad de 200 es 100."
    },
    {
        tema: "Razones",
        pregunta: "En un grupo hay 6 niñas y 3 niños. ¿Cuál es la razón de niñas a niños?",
        opciones: ["1:2", "2:1", "3:6", "1:3"],
        correcta: "2:1",
        explicacion: "La razón es 6:3. Al dividir ambos términos entre 3, obtenemos 2:1."
    },
    {
        tema: "Regla de tres",
        pregunta: "Si 3 lápices cuestan $12, ¿cuánto cuestan 6 lápices?",
        opciones: ["$18", "$20", "$24", "$30"],
        correcta: "$24",
        explicacion: "Se duplica la cantidad de lápices, por lo tanto también se duplica el precio: 12 × 2 = 24."
    }
];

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

// Mezclar elementos aleatoriamente
function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// Seleccionar diez preguntas diferentes
function seleccionarPreguntas() {
    preguntasActuales = mezclar(bancoPreguntas).slice(0, 10);
}

// Iniciar una ronda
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

// Mostrar preguntas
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

            <div class="retroalimentacion" id="explicacion-${indice}"></div>
        `;

        const botones = tarjeta.querySelectorAll(".opcion");

        botones.forEach(boton => {
            boton.addEventListener("click", () => {
                if (calificado) return;

                respuestasUsuario[indice] = boton.textContent.trim();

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

// Actualizar barra y contador
function actualizarProgreso() {
    const respondidas = Object.keys(respuestasUsuario).length;

    contador.textContent = `Respondidas: ${respondidas} de 10`;
    aciertos.textContent = `Pendientes: ${10 - respondidas}`;

    barraProgreso.style.width = `${respondidas * 10}%`;
}

// Calificar respuestas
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

        const explicacion = document.getElementById(`explicacion-${indice}`);

        explicacion.classList.add("visible");
        explicacion.innerHTML = `
            <strong>${correcta ? "¡Correcto!" : "Respuesta incorrecta."}</strong>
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

// Mostrar calificación final
function mostrarResultado(total) {
    const porcentaje = total * 10;

    calificacion.textContent = `${total}/10`;

    if (total >= 9) {
        mensajeResultado.textContent = "¡Excelente trabajo! Dominas muy bien estos temas.";
    } else if (total >= 7) {
        mensajeResultado.textContent = "¡Muy bien! Tienes un buen avance.";
    } else if (total >= 5) {
        mensajeResultado.textContent = "Buen intento. Sigue practicando para mejorar.";
    } else {
        mensajeResultado.textContent = "No te desanimes. Repasa la información e inténtalo nuevamente.";
    }

    resumenResultado.textContent =
        `Obtuviste ${porcentaje}% de respuestas correctas.`;

    resultado.classList.add("visible");
    resultado.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Eventos de botones
btnComenzar.addEventListener("click", comenzarEjercicios);
btnCalificar.addEventListener("click", calificarEjercicios);
btnNuevo.addEventListener("click", comenzarEjercicios);