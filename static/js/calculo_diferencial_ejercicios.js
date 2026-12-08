/* =====================================
   CALCULO DIFERENCIAL
   GENERADOR DE EJERCICIOS
===================================== */

const TOTAL_EJERCICIOS = 10;

let ejercicios = [];
let respuestasUsuario = {};
let rondaIniciada = false;
let rondaCalificada = false;

// NUMERO ALEATORIO

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// MEZCLAR OPCIONES

function mezclar(lista) {
    return [...lista].sort(() => Math.random() - 0.5);
}

// FORMATO DE EXPRESIONES

function formatoTermino(coeficiente, exponente) {

    if (coeficiente === 0) return "0";

    let signo = coeficiente < 0 ? "-" : "";
    let valor = Math.abs(coeficiente);

    if (exponente === 0) {
        return signo + valor;
    }

    let numero = valor === 1 ? "" : valor;
    let variable = exponente === 1 ? "x" : `x${exponente}`;

    return signo + numero + variable;
}

// GENERAR DISTRACTORES NUMERICOS

function opcionesNumericas(correcta) {

    let opciones = new Set([correcta]);

    while (opciones.size < 4) {

        let diferencia = aleatorio(1, 8);
        let signo = Math.random() < 0.5 ? -1 : 1;

        let valor = correcta + diferencia * signo;

        if (valor !== correcta) {
            opciones.add(valor);
        }
    }

    return mezclar([...opciones].map(String));
}

// GENERAR DISTRACTORES DE EXPRESIONES

function opcionesExpresion(coeficiente, exponente) {

    let correcta = formatoTermino(coeficiente, exponente);

    let opciones = new Set([correcta]);

    let variaciones = [
        formatoTermino(coeficiente + 1, exponente),
        formatoTermino(coeficiente - 1, exponente),
        formatoTermino(coeficiente, exponente + 1),
        formatoTermino(coeficiente, Math.max(0, exponente - 1)),
        formatoTermino(coeficiente * 2, exponente)
    ];

    mezclar(variaciones).forEach(valor => {
        if (opciones.size < 4 && valor !== correcta) {
            opciones.add(valor);
        }
    });

    let extra = 1;

    while (opciones.size < 4) {
        opciones.add(formatoTermino(coeficiente + extra, exponente));
        extra++;
    }

    return mezclar([...opciones]);
}

// EJERCICIO 1: POTENCIAS

function ejercicioPotencia() {

    let a = aleatorio(2, 9);
    let n = aleatorio(2, 6);

    let coeficiente = a * n;
    let exponente = n - 1;

    let correcta = formatoTermino(coeficiente, exponente);

    return {
        tipo: "Regla de la potencia",
        pregunta: "Calcula la derivada de la siguiente función:",
        formula: `f(x) = ${formatoTermino(a, n)}`,
        opciones: opcionesExpresion(coeficiente, exponente),
        correcta: correcta,
        explicacion:
            `Multiplica el coeficiente ${a} por el exponente ${n} ` +
            `y resta uno al exponente. Resultado: ${correcta}.`
    };
}

// EJERCICIO 2: CONSTANTES

function ejercicioConstante() {

    let a = aleatorio(2, 20);

    return {
        tipo: "Derivada de una constante",
        pregunta: "¿Cuál es la derivada de esta función?",
        formula: `f(x) = ${a}`,
        opciones: ["0", "1", String(a), String(-a)],
        correcta: "0",
        explicacion:
            "La derivada de cualquier constante siempre es cero."
    };
}

// EJERCICIO 3: POLINOMIOS

function ejercicioPolinomio() {

    let a = aleatorio(2, 8);
    let b = aleatorio(2, 9);
    let c = aleatorio(1, 12);

    let correcta = `${2 * a}x + ${b}`;

    let opciones = mezclar([
        correcta,
        `${a}x + ${b}`,
        `${2 * a}x + ${c}`,
        `${a}x + ${2 * b}`
    ]);

    return {
        tipo: "Derivada de un polinomio",
        pregunta: "Encuentra la derivada de la función:",
        formula: `f(x) = ${a}x² + ${b}x + ${c}`,
        opciones: opciones,
        correcta: correcta,
        explicacion:
            `La derivada de ${a}x² es ${2 * a}x, ` +
            `la de ${b}x es ${b} y la constante desaparece.`
    };
}

// EJERCICIO 4: EVALUAR DERIVADAS

function ejercicioEvaluacion() {

    let a = aleatorio(2, 7);
    let b = aleatorio(1, 8);
    let x = aleatorio(1, 6);

    let correcta = 2 * a * x + b;

    return {
        tipo: "Evaluación de una derivada",
        pregunta: "¿Cuánto vale la derivada cuando x tiene este valor?",
        formula: `f(x) = ${a}x² + ${b}x ; x = ${x}`,
        opciones: opcionesNumericas(correcta),
        correcta: String(correcta),
        explicacion:
            `Primero derivamos: f'(x) = ${2 * a}x + ${b}. ` +
            `Después sustituimos x = ${x}. ` +
            `El resultado es ${correcta}.`
    };
}

// BANCO DE GENERADORES

const generadores = [
    ejercicioPotencia,
    ejercicioConstante,
    ejercicioPolinomio,
    ejercicioEvaluacion
];

// CREAR UNA RONDA NUEVA

function generarEjercicios() {

    let nuevos = [];

    while (nuevos.length < TOTAL_EJERCICIOS) {

        let tipo = generadores[
            aleatorio(0, generadores.length - 1)
        ];

        nuevos.push(tipo());
    }

    ejercicios = nuevos;
    respuestasUsuario = {};
    rondaIniciada = true;
    rondaCalificada = false;
}
/* =====================================
   MOSTRAR Y CALIFICAR EJERCICIOS
===================================== */

// GENERAR 10 PREGUNTAS SIN REPETIR FORMULAS

function generarEjercicios() {

    let nuevos = [];
    let identificadores = new Set();
    let intentos = 0;

    while (
        nuevos.length < TOTAL_EJERCICIOS &&
        intentos < 500
    ) {

        intentos++;

        let tipo = generadores[
            aleatorio(0, generadores.length - 1)
        ];

        let ejercicio = tipo();

        let identificador =
            ejercicio.tipo + "|" + ejercicio.formula;

        if (!identificadores.has(identificador)) {

            identificadores.add(identificador);
            nuevos.push(ejercicio);
        }
    }

    ejercicios = nuevos;
    respuestasUsuario = {};
    rondaIniciada = true;
    rondaCalificada = false;
}

// ELEMENTOS HTML

const contenedorPreguntas =
    document.getElementById("contenedorPreguntas");

const btnComenzar =
    document.getElementById("btnComenzar");

const btnCalificar =
    document.getElementById("btnCalificar");

const btnNuevo =
    document.getElementById("btnNuevo");

const progreso =
    document.getElementById("progreso");

const barraProgreso =
    document.getElementById("barraProgreso");

const resultado =
    document.getElementById("resultado");

const calificacion =
    document.getElementById("calificacion");

const mensajeResultado =
    document.getElementById("mensajeResultado");

const resumenResultado =
    document.getElementById("resumenResultado");

// ACTUALIZAR PROGRESO

function actualizarProgreso() {

    let respondidos = Object.keys(respuestasUsuario).length;

    progreso.textContent = `${respondidos} / ${TOTAL_EJERCICIOS}`;

    let porcentaje =
        (respondidos / TOTAL_EJERCICIOS) * 100;

    barraProgreso.style.width = porcentaje + "%";

    btnCalificar.disabled =
        respondidos !== ejercicios.length || rondaCalificada;
}

// MOSTRAR PREGUNTAS

function mostrarEjercicios() {

    contenedorPreguntas.innerHTML = "";

    ejercicios.forEach((ejercicio, indice) => {

        let tarjeta = document.createElement("article");

        tarjeta.className = "pregunta-card";

        let opcionesHTML = ejercicio.opciones.map(opcion => {

            return `
                <button
                    type="button"
                    class="opcion"
                    data-opcion="${encodeURIComponent(opcion)}"
                    ${rondaCalificada ? "disabled" : ""}
                >
                    ${opcion}
                </button>
            `;

        }).join("");

        tarjeta.innerHTML = `
            <span class="pregunta-numero">
                EJERCICIO ${indice + 1} · ${ejercicio.tipo}
            </span>

            <h3>${ejercicio.pregunta}</h3>

            <div class="pregunta-formula">
                ${ejercicio.formula}
            </div>

            <div class="opciones">
                ${opcionesHTML}
            </div>

            <div class="explicacion oculto"></div>
        `;

        contenedorPreguntas.appendChild(tarjeta);

        let botones = tarjeta.querySelectorAll(".opcion");

        botones.forEach(boton => {

            let opcion = decodeURIComponent(
                boton.dataset.opcion
            );

            if (respuestasUsuario[indice] === opcion) {
                boton.classList.add("seleccionada");
            }

            boton.addEventListener("click", () => {

                if (rondaCalificada) return;

                respuestasUsuario[indice] = opcion;

                botones.forEach(b => {
                    b.classList.remove("seleccionada");
                });

                boton.classList.add("seleccionada");

                actualizarProgreso();

            });

        });

    });

    actualizarProgreso();
}

// COMENZAR RONDA

function comenzarRonda() {

    generarEjercicios();

    resultado.classList.add("oculto");

    mostrarEjercicios();

    btnComenzar.style.display = "none";

    actualizarProgreso();

}

// CALIFICAR RESPUESTAS

function calificarEjercicios() {

    if (!rondaIniciada || rondaCalificada) return;

    if (Object.keys(respuestasUsuario).length !== ejercicios.length) {
        alert("Responde todos los ejercicios antes de revisar.");
        return;
    }

    rondaCalificada = true;

    let aciertos = 0;

    ejercicios.forEach((ejercicio, indice) => {

        if (
            respuestasUsuario[indice] === ejercicio.correcta
        ) {
            aciertos++;
        }

    });

    let porcentaje = aciertos * 10;

    calificacion.textContent =
        `${aciertos} / ${TOTAL_EJERCICIOS}`;

    if (aciertos === 10) {
        mensajeResultado.textContent =
            "¡Excelente! Dominas muy bien el tema.";
    } else if (aciertos >= 7) {
        mensajeResultado.textContent =
            "¡Muy bien! Sigue practicando.";
    } else if (aciertos >= 5) {
        mensajeResultado.textContent =
            "Buen intento. Repasa los procedimientos.";
    } else {
        mensajeResultado.textContent =
            "Sigue practicando. Cada intento te ayuda a mejorar.";
    }

    mostrarRevision();

    resultado.classList.remove("oculto");

    btnCalificar.disabled = true;

    mostrarEjercicios();

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// MOSTRAR REVISION

function mostrarRevision() {

    resumenResultado.innerHTML = "";

    ejercicios.forEach((ejercicio, indice) => {

        let respuesta = respuestasUsuario[indice];

        let correcta = respuesta === ejercicio.correcta;

        let elemento = document.createElement("div");

        elemento.className = "revision-item";

        elemento.innerHTML = `
            <strong>Ejercicio ${indice + 1}</strong>

            <p>
                Tu respuesta:
                <span class="${correcta ? "correcta" : "incorrecta"}">
                    ${respuesta}
                </span>
            </p>

            <p>
                Respuesta correcta:
                <strong>${ejercicio.correcta}</strong>
            </p>

            <p>${ejercicio.explicacion}</p>
        `;

        resumenResultado.appendChild(elemento);

    });

}

// NUEVA RONDA

function nuevaRonda() {

    comenzarRonda();

    document.getElementById("zona-ejercicios").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// EVENTOS DE LOS BOTONES

btnComenzar.addEventListener("click", comenzarRonda);

btnCalificar.addEventListener("click", calificarEjercicios);

btnNuevo.addEventListener("click", nuevaRonda);

// ESTADO INICIAL

btnCalificar.disabled = true;
btnNuevo.disabled = false;

actualizarProgreso();