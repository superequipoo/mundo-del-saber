const bancoPreguntas = [

    // PRODUCTOS NOTABLES Y FACTORIZACIÓN

    {
        tema: "Productos notables",
        pregunta: "¿Cuál es el desarrollo de (x + 3)²?",
        opciones: [
            "x² + 6x + 9",
            "x² + 3x + 9",
            "x² + 9",
            "x² + 6x + 3"
        ],
        correcta: "x² + 6x + 9",
        explicacion: "Se utiliza la fórmula (a + b)² = a² + 2ab + b²."
    },
    {
        tema: "Productos notables",
        pregunta: "¿Cuál es el resultado de (x - 4)²?",
        opciones: [
            "x² - 8x + 16",
            "x² - 4x + 16",
            "x² + 8x + 16",
            "x² - 16"
        ],
        correcta: "x² - 8x + 16",
        explicacion: "El doble producto es -8x y el cuadrado de 4 es 16."
    },
    {
        tema: "Productos notables",
        pregunta: "¿Qué resultado se obtiene de (x + 5)(x - 5)?",
        opciones: [
            "x² - 25",
            "x² + 25",
            "x² - 10x + 25",
            "x² + 10x - 25"
        ],
        correcta: "x² - 25",
        explicacion: "Los binomios conjugados producen una diferencia de cuadrados."
    },
    {
        tema: "Factorización",
        pregunta: "¿Cómo se factoriza x² + 7x + 12?",
        opciones: [
            "(x + 3)(x + 4)",
            "(x + 2)(x + 6)",
            "(x - 3)(x - 4)",
            "(x + 1)(x + 12)"
        ],
        correcta: "(x + 3)(x + 4)",
        explicacion: "3 y 4 suman 7 y su producto es 12."
    },
    {
        tema: "Factorización",
        pregunta: "¿Cuál es la factorización de x² - 16?",
        opciones: [
            "(x + 4)(x - 4)",
            "(x + 8)(x - 2)",
            "(x - 4)²",
            "(x + 4)²"
        ],
        correcta: "(x + 4)(x - 4)",
        explicacion: "Es una diferencia de cuadrados: x² - 4²."
    },

    // ECUACIONES CUADRÁTICAS

    {
        tema: "Ecuaciones cuadráticas",
        pregunta: "¿Cuál es el mayor exponente de una ecuación cuadrática?",
        opciones: [
            "2",
            "1",
            "3",
            "4"
        ],
        correcta: "2",
        explicacion: "Una ecuación cuadrática tiene como mayor exponente el número dos."
    },
    {
        tema: "Ecuaciones cuadráticas",
        pregunta: "¿Cuál es la forma general de una ecuación cuadrática?",
        opciones: [
            "ax² + bx + c = 0",
            "ax + b = 0",
            "x³ + bx = 0",
            "a + b + c = 0"
        ],
        correcta: "ax² + bx + c = 0",
        explicacion: "La forma general incluye un término cuadrático, uno lineal y uno independiente."
    },
    {
        tema: "Ecuaciones cuadráticas",
        pregunta: "¿Cuáles son las soluciones de x² - 9 = 0?",
        opciones: [
            "x = 3 y x = -3",
            "x = 9 y x = -9",
            "x = 0 y x = 9",
            "x = 3 y x = 9"
        ],
        correcta: "x = 3 y x = -3",
        explicacion: "Al despejar x² = 9, se obtienen las soluciones 3 y -3."
    },
    {
        tema: "Ecuaciones cuadráticas",
        pregunta: "En la ecuación x² + 5x + 6 = 0, ¿cuánto vale el coeficiente b?",
        opciones: [
            "5",
            "1",
            "6",
            "0"
        ],
        correcta: "5",
        explicacion: "El coeficiente b acompaña al término x."
    },
    {
        tema: "Ecuaciones cuadráticas",
        pregunta: "¿Qué representa el discriminante b² - 4ac?",
        opciones: [
            "Permite conocer la cantidad de soluciones reales",
            "Indica solamente el valor de x",
            "Representa el término independiente",
            "Es el resultado de sumar a, b y c"
        ],
        correcta: "Permite conocer la cantidad de soluciones reales",
        explicacion: "El discriminante permite identificar si existen dos, una o ninguna solución real."
    },

    // FUNCIONES LINEALES Y CUADRÁTICAS

    {
        tema: "Funciones",
        pregunta: "¿Cuál es la forma general de una función lineal?",
        opciones: [
            "y = mx + b",
            "y = ax² + bx + c",
            "y = x³",
            "y = a/x²"
        ],
        correcta: "y = mx + b",
        explicacion: "La función lineal se representa mediante una expresión de primer grado."
    },
    {
        tema: "Funciones",
        pregunta: "En la función y = 4x + 2, ¿cuál es la pendiente?",
        opciones: [
            "4",
            "2",
            "6",
            "1"
        ],
        correcta: "4",
        explicacion: "La pendiente es el número que multiplica a x."
    },
    {
        tema: "Funciones",
        pregunta: "¿Qué forma tiene la gráfica de una función cuadrática?",
        opciones: [
            "Parábola",
            "Recta",
            "Circunferencia",
            "Triángulo"
        ],
        correcta: "Parábola",
        explicacion: "Las funciones cuadráticas se representan gráficamente mediante parábolas."
    },
    {
        tema: "Funciones",
        pregunta: "Si y = 3x + 2 y x = 4, ¿cuánto vale y?",
        opciones: [
            "14",
            "12",
            "10",
            "9"
        ],
        correcta: "14",
        explicacion: "Se sustituye x por 4: y = 3(4) + 2 = 14."
    },
    {
        tema: "Funciones",
        pregunta: "¿Qué indica el vértice de una parábola?",
        opciones: [
            "Su punto máximo o mínimo",
            "El origen de todas las rectas",
            "El valor de la pendiente",
            "La longitud de sus lados"
        ],
        correcta: "Su punto máximo o mínimo",
        explicacion: "El vértice es el punto más alto o más bajo de una parábola."
    },

    // SISTEMAS DE ECUACIONES

    {
        tema: "Sistemas de ecuaciones",
        pregunta: "¿Cuántas incógnitas tiene un sistema de dos ecuaciones con dos variables?",
        opciones: [
            "Dos",
            "Una",
            "Tres",
            "Cuatro"
        ],
        correcta: "Dos",
        explicacion: "Las variables generalmente se representan con x y y."
    },
    {
        tema: "Sistemas de ecuaciones",
        pregunta: "¿Qué se busca encontrar al resolver un sistema de ecuaciones?",
        opciones: [
            "Valores que cumplen ambas ecuaciones",
            "Solamente el valor de la primera variable",
            "El número más grande",
            "La suma de todos los coeficientes"
        ],
        correcta: "Valores que cumplen ambas ecuaciones",
        explicacion: "La solución debe satisfacer todas las ecuaciones del sistema."
    },
    {
        tema: "Sistemas de ecuaciones",
        pregunta: "Si x + y = 10 y x = 6, ¿cuánto vale y?",
        opciones: [
            "4",
            "6",
            "10",
            "16"
        ],
        correcta: "4",
        explicacion: "Se sustituye x = 6: 6 + y = 10, entonces y = 4."
    },
    {
        tema: "Sistemas de ecuaciones",
        pregunta: "¿Qué método consiste en despejar una variable y sustituirla en otra ecuación?",
        opciones: [
            "Sustitución",
            "Reducción",
            "Método gráfico",
            "Factorización"
        ],
        correcta: "Sustitución",
        explicacion: "El método de sustitución reemplaza una variable por una expresión equivalente."
    },
    {
        tema: "Sistemas de ecuaciones",
        pregunta: "En el método gráfico, ¿qué representa el punto donde se cruzan dos rectas?",
        opciones: [
            "La solución del sistema",
            "El valor de la pendiente solamente",
            "El origen de coordenadas siempre",
            "El término independiente"
        ],
        correcta: "La solución del sistema",
        explicacion: "El punto de intersección contiene los valores que cumplen ambas ecuaciones."
    }
];

let preguntasActuales = [];
let respuestasUsuario = {};
let calificado = false;

const contenedorPreguntas = document.getElementById("contenedorPreguntas");
const btnComenzar = document.getElementById("btnComenzar");
const btnCalificar = document.getElementById("btnCalificar");
const btnNuevo = document.getElementById("btnNuevo");

const contador = document.getElementById("contador");
const aciertos = document.getElementById("aciertos");
const barraProgreso = document.getElementById("barraProgreso");
const textoProgreso = document.getElementById("textoProgreso");

const resultado = document.getElementById("resultado");
const calificacion = document.getElementById("calificacion");
const mensajeResultado = document.getElementById("mensajeResultado");
const resumenResultado = document.getElementById("resumenResultado");

const revision = document.getElementById("revision");
const listaRevision = document.getElementById("listaRevision");

// MEZCLAR ELEMENTOS

function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// COMENZAR UNA RONDA

function comenzarEjercicios() {
    preguntasActuales = mezclar(bancoPreguntas).slice(0, 10);

    respuestasUsuario = {};
    calificado = false;

    resultado.classList.add("oculto");
    revision.classList.add("oculto");

    aciertos.textContent = "0";
    contador.textContent = "0 / 10";

    barraProgreso.style.width = "0%";
    textoProgreso.textContent = "0%";

    btnCalificar.disabled = false;

    mostrarPreguntas();
}

// MOSTRAR PREGUNTAS

function mostrarPreguntas() {
    contenedorPreguntas.innerHTML = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const opcionesMezcladas = mezclar(pregunta.opciones);

        const tarjeta = document.createElement("div");
        tarjeta.className = "pregunta";

        tarjeta.innerHTML = `
            <div class="pregunta-categoria">
                ${pregunta.tema}
            </div>

            <h3>
                <span class="numero-pregunta">${indice + 1}.</span>
                ${pregunta.pregunta}
            </h3>

            <div class="opciones">
                ${opcionesMezcladas.map((opcion, i) => `
                    <label class="opcion">
                        <input
                            type="radio"
                            name="pregunta${indice}"
                            value="${opcion}"
                        >
                        <span>${String.fromCharCode(65 + i)}. ${opcion}</span>
                    </label>
                `).join("")}
            </div>
        `;

        contenedorPreguntas.appendChild(tarjeta);
    });

    actualizarProgreso();
}

// DETECTAR RESPUESTAS

contenedorPreguntas.addEventListener("change", function(event) {

    if (event.target.type !== "radio" || calificado) {
        return;
    }

    const nombre = event.target.name;
    const indice = Number(nombre.replace("pregunta", ""));

    respuestasUsuario[indice] = event.target.value;

    const tarjeta = event.target.closest(".pregunta");

    tarjeta.querySelectorAll(".opcion").forEach(opcion => {
        opcion.classList.remove("seleccionada");
    });

    event.target.closest(".opcion").classList.add("seleccionada");

    actualizarProgreso();
});

// ACTUALIZAR PROGRESO

function actualizarProgreso() {
    const respondidas = Object.keys(respuestasUsuario).length;

    const porcentaje = (respondidas / 10) * 100;

    contador.textContent = `${respondidas} / 10`;
    barraProgreso.style.width = porcentaje + "%";
    textoProgreso.textContent = porcentaje + "%";
}

// CALIFICAR

function calificarEjercicios() {

    if (calificado) {
        return;
    }

    if (Object.keys(respuestasUsuario).length < 10) {
        alert("Debes responder las 10 preguntas antes de calificar.");
        return;
    }

    calificado = true;

    let totalAciertos = 0;

    preguntasActuales.forEach((pregunta, indice) => {

        const respuesta = respuestasUsuario[indice];

        if (respuesta === pregunta.correcta) {
            totalAciertos++;
        }

        const tarjeta = contenedorPreguntas.children[indice];

        tarjeta.querySelectorAll("input").forEach(input => {

            input.disabled = true;

            const opcion = input.closest(".opcion");

            if (input.value === pregunta.correcta) {
                opcion.classList.add("correcta");
            }

            if (
                input.checked &&
                input.value !== pregunta.correcta
            ) {
                opcion.classList.add("incorrecta");
            }
        });
    });

    mostrarResultado(totalAciertos);
    mostrarRevision();

    btnCalificar.disabled = true;
    aciertos.textContent = totalAciertos;
}

// MOSTRAR RESULTADO

function mostrarResultado(total) {

    const porcentaje = total * 10;

    calificacion.textContent = `${total} / 10`;

    if (total === 10) {
        mensajeResultado.textContent = "¡Excelente trabajo!";
    } else if (total >= 8) {
        mensajeResultado.textContent = "¡Muy buen resultado!";
    } else if (total >= 6) {
        mensajeResultado.textContent = "¡Buen esfuerzo!";
    } else {
        mensajeResultado.textContent = "Sigue practicando.";
    }

    resumenResultado.textContent =
        `Obtuviste ${porcentaje}% de aciertos. ` +
        `Respondiste correctamente ${total} de 10 preguntas.`;

    resultado.classList.remove("oculto");
}

// MOSTRAR EXPLICACIONES

function mostrarRevision() {

    listaRevision.innerHTML = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const respuesta = respuestasUsuario[indice];

        const esCorrecta = respuesta === pregunta.correcta;

        const elemento = document.createElement("div");
        elemento.className = "revision-item";

        elemento.innerHTML = `
            <h3>${indice + 1}. ${pregunta.pregunta}</h3>

            <p class="${esCorrecta ? "estado-correcto" : "estado-incorrecto"}">
                ${esCorrecta ? "✓ Respuesta correcta" : "✗ Respuesta incorrecta"}
            </p>

            <p>
                <strong>Tu respuesta:</strong> ${respuesta}
            </p>

            <p>
                <strong>Respuesta correcta:</strong> ${pregunta.correcta}
            </p>

            <p>
                <strong>Explicación:</strong> ${pregunta.explicacion}
            </p>
        `;

        listaRevision.appendChild(elemento);
    });

    revision.classList.remove("oculto");
}

// BOTONES

btnComenzar.addEventListener("click", comenzarEjercicios);

btnCalificar.addEventListener("click", calificarEjercicios);

btnNuevo.addEventListener("click", comenzarEjercicios);