// ============================================
// MUNDO DEL SABER
// EVALUACIÓN DE ARITMÉTICA
// ============================================

const TOTAL_PREGUNTAS = 20;

const bancoPreguntas = [

    {
        tema: "OPERACIONES BÁSICAS",
        pregunta: "¿Cuál es el resultado de 25 + 38?",
        opciones: ["53", "63", "73", "65"],
        correcta: "63",
        explicacion: "25 + 38 = 63."
    },
    {
        tema: "OPERACIONES BÁSICAS",
        pregunta: "¿Cuánto es 100 - 47?",
        opciones: ["43", "53", "63", "57"],
        correcta: "53",
        explicacion: "100 - 47 = 53."
    },
    {
        tema: "MULTIPLICACIÓN",
        pregunta: "¿Cuál es el resultado de 12 × 8?",
        opciones: ["86", "92", "96", "108"],
        correcta: "96",
        explicacion: "12 multiplicado por 8 es igual a 96."
    },
    {
        tema: "DIVISIÓN",
        pregunta: "¿Cuánto es 144 ÷ 12?",
        opciones: ["10", "11", "12", "14"],
        correcta: "12",
        explicacion: "144 dividido entre 12 es igual a 12."
    },
    {
        tema: "NÚMEROS",
        pregunta: "¿Cuál de estos números es primo?",
        opciones: ["9", "15", "17", "21"],
        correcta: "17",
        explicacion: "17 solamente es divisible entre 1 y 17."
    },
    {
        tema: "NÚMEROS",
        pregunta: "¿Cuál es un número entero negativo?",
        opciones: ["8", "0", "-6", "2.5"],
        correcta: "-6",
        explicacion: "Los enteros negativos son menores que cero."
    },
    {
        tema: "VALOR POSICIONAL",
        pregunta: "En el número 4,582, ¿qué valor tiene el 5?",
        opciones: ["5", "50", "500", "5000"],
        correcta: "500",
        explicacion: "El 5 está en la posición de las centenas."
    },
    {
        tema: "FRACCIONES",
        pregunta: "¿Cuál es el resultado de 1/2 + 1/2?",
        opciones: ["1/2", "1", "2", "1/4"],
        correcta: "1",
        explicacion: "Dos medios forman un entero."
    },
    {
        tema: "FRACCIONES",
        pregunta: "¿Cuál fracción equivale a 1/2?",
        opciones: ["2/3", "3/6", "2/5", "4/5"],
        correcta: "3/6",
        explicacion: "3/6 se simplifica dividiendo entre 3 y resulta 1/2."
    },
    {
        tema: "FRACCIONES",
        pregunta: "¿Cuánto es 3/4 de 20?",
        opciones: ["10", "12", "15", "18"],
        correcta: "15",
        explicacion: "20 ÷ 4 = 5 y 5 × 3 = 15."
    },
    {
        tema: "DECIMALES",
        pregunta: "¿Cuánto es 2.5 + 1.75?",
        opciones: ["3.25", "4.15", "4.25", "4.50"],
        correcta: "4.25",
        explicacion: "2.50 + 1.75 = 4.25."
    },
    {
        tema: "DECIMALES",
        pregunta: "¿Cuál es el valor decimal de 1/4?",
        opciones: ["0.20", "0.25", "0.40", "0.50"],
        correcta: "0.25",
        explicacion: "1 dividido entre 4 es igual a 0.25."
    },
    {
        tema: "PORCENTAJES",
        pregunta: "¿Cuánto es el 10% de 200?",
        opciones: ["10", "20", "30", "40"],
        correcta: "20",
        explicacion: "200 × 0.10 = 20."
    },
    {
        tema: "PORCENTAJES",
        pregunta: "¿Cuánto es el 25% de 80?",
        opciones: ["10", "15", "20", "25"],
        correcta: "20",
        explicacion: "80 × 0.25 = 20."
    },
    {
        tema: "PORCENTAJES",
        pregunta: "Un producto cuesta $100 y tiene 20% de descuento. ¿Cuánto se paga?",
        opciones: ["$70", "$75", "$80", "$90"],
        correcta: "$80",
        explicacion: "El descuento es $20, por lo tanto se pagan $80."
    },
    {
        tema: "POTENCIAS",
        pregunta: "¿Cuál es el resultado de 5²?",
        opciones: ["10", "15", "20", "25"],
        correcta: "25",
        explicacion: "5² significa 5 × 5 = 25."
    },
    {
        tema: "POTENCIAS",
        pregunta: "¿Cuánto es 2³?",
        opciones: ["6", "8", "9", "12"],
        correcta: "8",
        explicacion: "2³ = 2 × 2 × 2 = 8."
    },
    {
        tema: "RAÍCES",
        pregunta: "¿Cuál es la raíz cuadrada de 81?",
        opciones: ["7", "8", "9", "10"],
        correcta: "9",
        explicacion: "9 × 9 = 81."
    },
    {
        tema: "RAÍCES",
        pregunta: "¿Cuál es la raíz cuadrada de 144?",
        opciones: ["10", "11", "12", "14"],
        correcta: "12",
        explicacion: "12 × 12 = 144."
    },
    {
        tema: "JERARQUÍA DE OPERACIONES",
        pregunta: "¿Cuál es el resultado de 5 + 3 × 2?",
        opciones: ["16", "11", "13", "10"],
        correcta: "11",
        explicacion: "Primero se multiplica: 3 × 2 = 6. Después 5 + 6 = 11."
    },
    {
        tema: "JERARQUÍA DE OPERACIONES",
        pregunta: "¿Cuánto es (8 + 4) ÷ 3?",
        opciones: ["3", "4", "5", "6"],
        correcta: "4",
        explicacion: "Primero el paréntesis: 8 + 4 = 12. Luego 12 ÷ 3 = 4."
    },
    {
        tema: "JERARQUÍA DE OPERACIONES",
        pregunta: "¿Cuál es el resultado de 20 - 4 × 3?",
        opciones: ["48", "8", "12", "16"],
        correcta: "8",
        explicacion: "Primero 4 × 3 = 12. Después 20 - 12 = 8."
    },
    {
        tema: "RAZONES Y PROPORCIONES",
        pregunta: "Si 2 cuadernos cuestan $30, ¿cuánto cuestan 4?",
        opciones: ["$45", "$50", "$60", "$75"],
        correcta: "$60",
        explicacion: "Cada cuaderno cuesta $15. Cuatro cuestan $60."
    },
    {
        tema: "RAZONES Y PROPORCIONES",
        pregunta: "¿Cuál es la razón de 6 a 12 simplificada?",
        opciones: ["1:2", "2:3", "3:4", "1:3"],
        correcta: "1:2",
        explicacion: "6:12 se simplifica dividiendo ambos números entre 6."
    },
    {
        tema: "OPERACIONES BÁSICAS",
        pregunta: "¿Cuál es el resultado de 15 × 6?",
        opciones: ["80", "85", "90", "95"],
        correcta: "90",
        explicacion: "15 multiplicado por 6 es igual a 90."
    },
    {
        tema: "DIVISIÓN",
        pregunta: "¿Cuánto es 225 ÷ 15?",
        opciones: ["12", "13", "15", "18"],
        correcta: "15",
        explicacion: "15 × 15 = 225."
    },
    {
        tema: "DECIMALES",
        pregunta: "¿Cuál número es mayor?",
        opciones: ["0.45", "0.5", "0.35", "0.25"],
        correcta: "0.5",
        explicacion: "0.50 es mayor que 0.45, 0.35 y 0.25."
    },
    {
        tema: "FRACCIONES",
        pregunta: "¿Cuál es el resultado de 2/3 × 3/4?",
        opciones: ["1/2", "2/7", "5/7", "3/8"],
        correcta: "1/2",
        explicacion: "Multiplicamos numeradores y denominadores: 6/12, que se simplifica a 1/2."
    },
    {
        tema: "PORCENTAJES",
        pregunta: "¿Qué porcentaje representa 50 de 100?",
        opciones: ["25%", "40%", "50%", "75%"],
        correcta: "50%",
        explicacion: "50 de 100 representa la mitad, es decir, 50%."
    },
    {
        tema: "POTENCIAS",
        pregunta: "¿Cuál es el resultado de 10²?",
        opciones: ["20", "50", "100", "1000"],
        correcta: "100",
        explicacion: "10² = 10 × 10 = 100."
    }

];

// ============================================
// VARIABLES DE LA EVALUACIÓN
// ============================================

let preguntasEvaluacion = [];
let respuestasUsuario = [];
let indiceActual = 0;

// ============================================
// MEZCLAR ELEMENTOS
// ============================================

function mezclar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;
}

// ============================================
// CREAR NUEVA EVALUACIÓN
// ============================================

function crearEvaluacion() {

    preguntasEvaluacion = mezclar(bancoPreguntas)
        .slice(0, TOTAL_PREGUNTAS)
        .map(pregunta => {

            return {
                ...pregunta,
                opciones: mezclar(pregunta.opciones)
            };

        });

    respuestasUsuario = new Array(TOTAL_PREGUNTAS).fill(null);

    indiceActual = 0;

    document.getElementById("instrucciones")
        .classList.add("oculto");

    document.getElementById("resultados")
        .classList.add("oculto");

    document.getElementById("evaluacion")
        .classList.remove("oculto");

    mostrarPregunta();

}

// ============================================
// MOSTRAR PREGUNTA
// ============================================

function mostrarPregunta() {

    const pregunta = preguntasEvaluacion[indiceActual];

    document.getElementById("numeroPregunta").textContent =
        `Pregunta ${indiceActual + 1} de ${TOTAL_PREGUNTAS}`;

    document.getElementById("numeroDecorativo").textContent =
        String(indiceActual + 1).padStart(2, "0");

    document.getElementById("temaPregunta").textContent =
        pregunta.tema;

    document.getElementById("textoPregunta").textContent =
        pregunta.pregunta;

    document.getElementById("contador").textContent =
        `${respuestasUsuario.filter(r => r !== null).length} respondidas`;

    document.getElementById("progreso").style.width =
        `${((indiceActual + 1) / TOTAL_PREGUNTAS) * 100}%`;

    const contenedorOpciones =
        document.getElementById("opciones");

    contenedorOpciones.innerHTML = "";

    pregunta.opciones.forEach((opcion, posicion) => {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "opcion";

        boton.textContent =
            `${String.fromCharCode(65 + posicion)}. ${opcion}`;

        if (respuestasUsuario[indiceActual] === opcion) {
            boton.classList.add("seleccionada");
        }

        boton.addEventListener("click", () => {
            seleccionarRespuesta(opcion);
        });

        contenedorOpciones.appendChild(boton);

    });

    document.getElementById("anteriorBtn").disabled =
        indiceActual === 0;

    const siguienteBtn =
        document.getElementById("siguienteBtn");

    siguienteBtn.textContent =
        indiceActual === TOTAL_PREGUNTAS - 1
            ? "Finalizar evaluación"
            : "Siguiente →";

}

// ============================================
// SELECCIONAR RESPUESTA
// ============================================

function seleccionarRespuesta(opcion) {

    respuestasUsuario[indiceActual] = opcion;

    mostrarPregunta();

}

// ============================================
// CAMBIAR DE PREGUNTA
// ============================================

function siguientePregunta() {

    if (indiceActual < TOTAL_PREGUNTAS - 1) {

        indiceActual++;
        mostrarPregunta();

    } else {

        finalizarEvaluacion();

    }

}

function anteriorPregunta() {

    if (indiceActual > 0) {

        indiceActual--;
        mostrarPregunta();

    }

}

// ============================================
// FINALIZAR Y CALIFICAR
// ============================================

function finalizarEvaluacion() {

    let correctas = 0;

    preguntasEvaluacion.forEach((pregunta, indice) => {

        if (respuestasUsuario[indice] === pregunta.correcta) {
            correctas++;
        }

    });

    const incorrectas = respuestasUsuario.filter(
        (respuesta, indice) =>
            respuesta !== null &&
            respuesta !== preguntasEvaluacion[indice].correcta
    ).length;

    const sinResponder =
        respuestasUsuario.filter(r => r === null).length;

    const calificacion = correctas * 5;

    document.getElementById("evaluacion")
        .classList.add("oculto");

    document.getElementById("resultados")
        .classList.remove("oculto");

    document.getElementById("calificacionFinal").textContent =
        calificacion;

    document.getElementById("respuestasCorrectas").textContent =
        correctas;

    document.getElementById("respuestasIncorrectas").textContent =
        incorrectas;

    document.getElementById("sinResponder").textContent =
        sinResponder;

    const mensaje = calificacion >= 90
        ? "¡Excelente! Tienes un gran dominio de los temas."
        : calificacion >= 70
        ? "¡Muy bien! Sigue practicando para mejorar."
        : calificacion >= 50
        ? "Vas avanzando. Repasa los temas que se te dificultaron."
        : "No te desanimes. Estudiar y practicar te ayudará a mejorar.";

    document.getElementById("mensajeResultado").textContent =
        mensaje;

    mostrarRevision();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ============================================
// REVISAR RESPUESTAS
// ============================================

function mostrarRevision() {

    const lista = document.getElementById("listaRevision");

    lista.innerHTML = "";

    preguntasEvaluacion.forEach((pregunta, indice) => {

        const respuesta = respuestasUsuario[indice];

        const esCorrecta = respuesta === pregunta.correcta;

        const item = document.createElement("article");

        item.className = "item-revision";

        const titulo = document.createElement("h4");

        titulo.textContent =
            `${indice + 1}. ${pregunta.pregunta}`;

        const resultado = document.createElement("p");

        if (esCorrecta) {

            resultado.className = "texto-correcto";
            resultado.textContent = "✓ Respuesta correcta.";

        } else {

            resultado.className = "texto-incorrecto";

            resultado.textContent = respuesta === null
                ? "— Sin responder."
                : `✗ Tu respuesta: ${respuesta}`;

        }

        const correcta = document.createElement("p");

        correcta.className = "texto-correcto";

        correcta.textContent =
            `Respuesta correcta: ${pregunta.correcta}`;

        const explicacion = document.createElement("p");

        explicacion.className = "explicacion";

        explicacion.textContent =
            `Explicación: ${pregunta.explicacion}`;

        item.appendChild(titulo);
        item.appendChild(resultado);
        item.appendChild(correcta);
        item.appendChild(explicacion);

        lista.appendChild(item);

    });

}

// ============================================
// EVENTOS DE LOS BOTONES
// ============================================

document.getElementById("comenzarBtn")
    .addEventListener("click", crearEvaluacion);

document.getElementById("siguienteBtn")
    .addEventListener("click", siguientePregunta);

document.getElementById("anteriorBtn")
    .addEventListener("click", anteriorPregunta);

document.getElementById("repetirBtn")
    .addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        crearEvaluacion();

    });