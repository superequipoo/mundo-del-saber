// ======================================
// CALCULO DIFERENCIAL - PREGUNTAS
// PARTE 1 DE 2
// ======================================

const TOTAL_PREGUNTAS = 10;

let preguntasRonda = [];
let respuestasUsuario = [];
let rondaIniciada = false;
let rondaCalificada = false;


// ======================================
// BANCO DE PREGUNTAS
// ======================================

const bancoPreguntas = [

    {
        pregunta: "¿Qué estudia principalmente el cálculo diferencial?",
        opciones: [
            "Los cambios y las tasas de variación",
            "Las figuras geométricas únicamente",
            "La clasificación de números",
            "Las operaciones con matrices"
        ],
        correcta: "Los cambios y las tasas de variación",
        explicacion: "El cálculo diferencial estudia cómo cambian las funciones y qué tan rápido ocurre ese cambio."
    },

    {
        pregunta: "¿Qué representa una función matemática?",
        opciones: [
            "Una relación entre dos conjuntos donde cada entrada tiene una salida",
            "Una operación que siempre suma",
            "Una lista de números sin relación",
            "Una figura geométrica"
        ],
        correcta: "Una relación entre dos conjuntos donde cada entrada tiene una salida",
        explicacion: "Una función asigna a cada valor de entrada exactamente un valor de salida."
    },

    {
        pregunta: "¿Qué es el límite de una función?",
        opciones: [
            "El valor al que se aproxima una función",
            "El valor máximo de cualquier función",
            "El resultado de multiplicar dos variables",
            "La cantidad de términos de una expresión"
        ],
        correcta: "El valor al que se aproxima una función",
        explicacion: "El límite describe el valor al que se acerca una función cuando la variable se aproxima a cierto punto."
    },

    {
        pregunta: "¿Qué significa que una función sea continua en un punto?",
        opciones: [
            "Que no presenta una interrupción en ese punto",
            "Que siempre aumenta",
            "Que su resultado es cero",
            "Que no tiene variables"
        ],
        correcta: "Que no presenta una interrupción en ese punto",
        explicacion: "Una función continua no presenta saltos, huecos ni interrupciones en el punto estudiado."
    },

    {
        pregunta: "¿Qué representa la derivada de una función?",
        opciones: [
            "La tasa de cambio instantánea",
            "La suma de todos sus valores",
            "El valor inicial de la función",
            "El número de variables"
        ],
        correcta: "La tasa de cambio instantánea",
        explicacion: "La derivada indica cómo cambia una función respecto a su variable en un instante determinado."
    },

    {
        pregunta: "¿Qué símbolo se utiliza comúnmente para representar una derivada?",
        opciones: [
            "f'(x)",
            "√x",
            "∑x",
            "πx"
        ],
        correcta: "f'(x)",
        explicacion: "La notación f'(x) representa la derivada de la función f respecto a x."
    },

    {
        pregunta: "¿Cuál es la derivada de una constante?",
        opciones: [
            "Cero",
            "Uno",
            "La misma constante",
            "La constante elevada al cuadrado"
        ],
        correcta: "Cero",
        explicacion: "La derivada de una constante es cero porque su valor no cambia."
    },

    {
        pregunta: "¿Cuál es la regla de la potencia para derivar xⁿ?",
        opciones: [
            "n · xⁿ⁻¹",
            "xⁿ⁺¹",
            "n + x",
            "x · n⁻¹"
        ],
        correcta: "n · xⁿ⁻¹",
        explicacion: "Se multiplica por el exponente y después se resta uno al exponente."
    },

    {
        pregunta: "¿Cuál es la derivada de f(x) = x²?",
        opciones: [
            "2x",
            "x",
            "x³",
            "2"
        ],
        correcta: "2x",
        explicacion: "Aplicando la regla de la potencia: 2 · x²⁻¹ = 2x."
    },

    {
        pregunta: "¿Cuál es la derivada de f(x) = 5x?",
        opciones: [
            "5",
            "5x",
            "x",
            "0"
        ],
        correcta: "5",
        explicacion: "La derivada de ax es a, por lo tanto la derivada de 5x es 5."
    },

    {
        pregunta: "¿Qué indica la pendiente de una recta tangente?",
        opciones: [
            "La inclinación de la recta en el punto de contacto",
            "La longitud de la curva",
            "El área debajo de la gráfica",
            "El número de soluciones"
        ],
        correcta: "La inclinación de la recta en el punto de contacto",
        explicacion: "La derivada en un punto representa la pendiente de la recta tangente a la gráfica."
    },

    {
        pregunta: "¿Qué ocurre si la derivada es positiva en un intervalo?",
        opciones: [
            "La función es creciente en ese intervalo",
            "La función siempre es constante",
            "La función es decreciente",
            "La función no está definida"
        ],
        correcta: "La función es creciente en ese intervalo",
        explicacion: "Una derivada positiva indica que la función aumenta en el intervalo considerado."
    },

    {
        pregunta: "¿Qué indica una derivada negativa en un intervalo?",
        opciones: [
            "Que la función es decreciente",
            "Que la función es creciente",
            "Que la función es constante",
            "Que la función no tiene gráfica"
        ],
        correcta: "Que la función es decreciente",
        explicacion: "Cuando la derivada es negativa, la función disminuye conforme aumenta la variable."
    },

    {
        pregunta: "¿Para qué se utiliza la regla de la suma?",
        opciones: [
            "Para derivar una suma de funciones",
            "Para calcular raíces",
            "Para encontrar el dominio",
            "Para multiplicar exponentes"
        ],
        correcta: "Para derivar una suma de funciones",
        explicacion: "La derivada de una suma es igual a la suma de las derivadas de sus términos."
    },

    {
        pregunta: "¿Qué es un punto crítico de una función?",
        opciones: [
            "Un punto donde la derivada es cero o no existe",
            "El punto más alto de cualquier gráfica",
            "El origen de todos los ejes",
            "Un punto donde la función siempre vale uno"
        ],
        correcta: "Un punto donde la derivada es cero o no existe",
        explicacion: "Los puntos críticos pueden ayudar a identificar máximos, mínimos y otros comportamientos."
    },

    {
        pregunta: "¿Qué representa un máximo local?",
        opciones: [
            "Un valor mayor que los valores cercanos de la función",
            "El valor más pequeño de toda la gráfica",
            "Un punto donde la función no existe",
            "Una función que siempre disminuye"
        ],
        correcta: "Un valor mayor que los valores cercanos de la función",
        explicacion: "Un máximo local ocurre cuando la función alcanza un valor mayor que los valores próximos."
    },

    {
        pregunta: "¿Qué representa un mínimo local?",
        opciones: [
            "Un valor menor que los valores cercanos de la función",
            "El valor más alto de la gráfica",
            "Una función sin derivada",
            "Una línea horizontal"
        ],
        correcta: "Un valor menor que los valores cercanos de la función",
        explicacion: "Un mínimo local ocurre cuando la función alcanza un valor menor que los valores próximos."
    },

    {
        pregunta: "¿En cuál situación cotidiana puede aplicarse el cálculo diferencial?",
        opciones: [
            "Para estudiar la velocidad instantánea de un vehículo",
            "Para contar objetos sin operaciones",
            "Para ordenar palabras alfabéticamente",
            "Para identificar colores"
        ],
        correcta: "Para estudiar la velocidad instantánea de un vehículo",
        explicacion: "La derivada de la posición respecto al tiempo permite obtener la velocidad instantánea."
    }

];


// ======================================
// FUNCIONES AUXILIARES
// ======================================

function mezclarPreguntas(lista) {

    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;
}


// ======================================
// GENERAR RONDA
// ======================================

function generarPreguntas() {

    const seleccionadas = mezclarPreguntas(bancoPreguntas)
        .slice(0, TOTAL_PREGUNTAS);

    preguntasRonda = seleccionadas.map(p => {

        return {
            pregunta: p.pregunta,
            opciones: mezclarPreguntas(p.opciones),
            correcta: p.correcta,
            explicacion: p.explicacion
        };

    });

    respuestasUsuario = Array(TOTAL_PREGUNTAS).fill(null);

    rondaIniciada = true;
    rondaCalificada = false;
}
// ======================================
// CALCULO DIFERENCIAL - PREGUNTAS
// PARTE 2 DE 2
// ======================================

const contenedorPreguntas = document.getElementById("contenedorPreguntas");
const btnComenzar = document.getElementById("btnComenzar");
const btnCalificar = document.getElementById("btnCalificar");
const btnNuevo = document.getElementById("btnNuevo");

const contador = document.getElementById("contador");
const barraProgreso = document.getElementById("barraProgreso");

const resultado = document.getElementById("resultado");
const calificacion = document.getElementById("calificacion");
const mensajeResultado = document.getElementById("mensajeResultado");
const resumenResultado = document.getElementById("resumenResultado");


// ======================================
// ACTUALIZAR PROGRESO
// ======================================

function actualizarProgreso() {

    const respondidas = respuestasUsuario.filter(
        respuesta => respuesta !== null
    ).length;

    contador.textContent = `${respondidas} / ${TOTAL_PREGUNTAS}`;

    const porcentaje = (respondidas / TOTAL_PREGUNTAS) * 100;

    barraProgreso.style.width = `${porcentaje}%`;

    btnCalificar.disabled =
        !rondaIniciada ||
        rondaCalificada ||
        respondidas !== TOTAL_PREGUNTAS;
}


// ======================================
// MOSTRAR PREGUNTAS
// ======================================

function mostrarPreguntas() {

    contenedorPreguntas.innerHTML = "";

    preguntasRonda.forEach((pregunta, indice) => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "pregunta";

        let opcionesHTML = "";

        pregunta.opciones.forEach((opcion, posicion) => {

            const seleccionada =
                respuestasUsuario[indice] === opcion;

            opcionesHTML += `
                <button
                    type="button"
                    class="opcion ${seleccionada ? "seleccionada" : ""}"
                    data-pregunta="${indice}"
                    data-opcion="${posicion}"
                    ${rondaCalificada ? "disabled" : ""}
                >
                    ${String.fromCharCode(65 + posicion)}.
                    ${opcion}
                </button>
            `;

        });

        tarjeta.innerHTML = `
            <span class="numero-pregunta">
                PREGUNTA ${indice + 1}
            </span>

            <h3>${pregunta.pregunta}</h3>

            <div class="opciones">
                ${opcionesHTML}
            </div>
        `;

        contenedorPreguntas.appendChild(tarjeta);

    });

    actualizarProgreso();
}


// ======================================
// SELECCIONAR RESPUESTAS
// ======================================

contenedorPreguntas.addEventListener("click", function(evento) {

    const boton = evento.target.closest(".opcion");

    if (!boton || !rondaIniciada || rondaCalificada) {
        return;
    }

    const indicePregunta = Number(boton.dataset.pregunta);
    const indiceOpcion = Number(boton.dataset.opcion);

    const pregunta = preguntasRonda[indicePregunta];

    respuestasUsuario[indicePregunta] =
        pregunta.opciones[indiceOpcion];

    mostrarPreguntas();

});


// ======================================
// COMENZAR CUESTIONARIO
// ======================================

function comenzarCuestionario() {

    generarPreguntas();

    resultado.classList.add("oculto");

    mostrarPreguntas();

    btnCalificar.disabled = true;

    contador.textContent = `0 / ${TOTAL_PREGUNTAS}`;

    barraProgreso.style.width = "0%";

}

btnComenzar.addEventListener("click", comenzarCuestionario);


// ======================================
// CALIFICAR RESPUESTAS
// ======================================

function calificarCuestionario() {

    if (!rondaIniciada || rondaCalificada) {
        return;
    }

    const respondidas = respuestasUsuario.filter(
        respuesta => respuesta !== null
    ).length;

    if (respondidas !== TOTAL_PREGUNTAS) {
        alert("Responde todas las preguntas antes de finalizar.");
        return;
    }

    let aciertos = 0;

    preguntasRonda.forEach((pregunta, indice) => {

        if (respuestasUsuario[indice] === pregunta.correcta) {
            aciertos++;
        }

    });

    rondaCalificada = true;

    mostrarPreguntas();

    mostrarResultado(aciertos);

}

btnCalificar.addEventListener("click", calificarCuestionario);


// ======================================
// MOSTRAR RESULTADO Y REVISION
// ======================================

function mostrarResultado(aciertos) {

    const porcentaje = (aciertos / TOTAL_PREGUNTAS) * 100;

    calificacion.textContent =
        `${aciertos} / ${TOTAL_PREGUNTAS}`;

    if (porcentaje === 100) {

        mensajeResultado.textContent =
            "¡Excelente! Dominas muy bien estos conceptos.";

    } else if (porcentaje >= 80) {

        mensajeResultado.textContent =
            "¡Muy buen trabajo! Tienes un gran conocimiento.";

    } else if (porcentaje >= 60) {

        mensajeResultado.textContent =
            "Buen intento. Repasa algunos conceptos para mejorar.";

    } else {

        mensajeResultado.textContent =
            "Sigue practicando. Cada intento es una oportunidad para aprender.";

    }

    resumenResultado.innerHTML = `
        <div class="revision">

            <h3>Revisión de respuestas</h3>

            ${preguntasRonda.map((pregunta, indice) => {

                const respuestaUsuario = respuestasUsuario[indice];

                const esCorrecta =
                    respuestaUsuario === pregunta.correcta;

                return `
                    <div class="revision-item">

                        <strong>
                            ${indice + 1}. ${pregunta.pregunta}
                        </strong>

                        <p class="${esCorrecta ? "correcta" : "incorrecta"}">
                            Tu respuesta: ${respuestaUsuario}
                        </p>

                        <p class="correcta">
                            Respuesta correcta: ${pregunta.correcta}
                        </p>

                        <p>
                            ${pregunta.explicacion}
                        </p>

                    </div>
                `;

            }).join("")}

        </div>
    `;

    resultado.classList.remove("oculto");

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ======================================
// NUEVA RONDA
// ======================================

function nuevaRonda() {

    comenzarCuestionario();

    document.querySelector(".zona-preguntas").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

btnNuevo.addEventListener("click", nuevaRonda);


// ======================================
// ESTADO INICIAL
// ======================================

btnCalificar.disabled = true;

contador.textContent = "0 / 10";

barraProgreso.style.width = "0%";