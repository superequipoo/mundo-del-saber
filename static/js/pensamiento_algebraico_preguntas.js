// ============================================
// MUNDO DEL SABER
// PENSAMIENTO ALGEBRAICO - PREGUNTAS
// ============================================

const bancoPreguntas = [
    {
        categoria: "CONCEPTOS ALGEBRAICOS",
        pregunta: "¿Qué es una variable en una expresión algebraica?",
        opciones: [
            "Un número que siempre vale cero",
            "Una letra que representa un valor",
            "Un signo de operación",
            "Un resultado definitivo"
        ],
        correcta: 1,
        explicacion: "Una variable es una letra que representa un número cuyo valor puede cambiar o ser desconocido."
    },
    {
        categoria: "CONCEPTOS ALGEBRAICOS",
        pregunta: "En la expresión 7x + 4, ¿cuál es el coeficiente?",
        opciones: ["4", "x", "7", "11"],
        correcta: 2,
        explicacion: "El coeficiente es el número que multiplica a la variable. En este caso, es 7."
    },
    {
        categoria: "CONCEPTOS ALGEBRAICOS",
        pregunta: "En la expresión 5x + 9, ¿cuál es la constante?",
        opciones: ["5", "x", "9", "5x"],
        correcta: 2,
        explicacion: "La constante es el número que no tiene una variable acompañándolo. Aquí es 9."
    },
    {
        categoria: "LENGUAJE ALGEBRAICO",
        pregunta: "¿Cómo se representa algebraicamente el doble de un número?",
        opciones: ["x + 2", "x - 2", "2x", "x / 2"],
        correcta: 2,
        explicacion: "El doble significa multiplicar una cantidad por 2. Por eso se escribe 2x."
    },
    {
        categoria: "LENGUAJE ALGEBRAICO",
        pregunta: "¿Qué expresión representa un número aumentado en 8?",
        opciones: ["x - 8", "8x", "x + 8", "x / 8"],
        correcta: 2,
        explicacion: "Aumentar significa sumar. Por eso, un número aumentado en 8 se representa como x + 8."
    },
    {
        categoria: "LENGUAJE ALGEBRAICO",
        pregunta: "¿Cómo se representa la mitad de un número?",
        opciones: ["2x", "x + 2", "x - 2", "x / 2"],
        correcta: 3,
        explicacion: "La mitad se obtiene dividiendo una cantidad entre 2."
    },
    {
        categoria: "EXPRESIONES ALGEBRAICAS",
        pregunta: "¿Cuál de las siguientes expresiones es un binomio?",
        opciones: ["8x", "x + 5", "x² + 3x + 2", "12"],
        correcta: 1,
        explicacion: "Un binomio es una expresión algebraica formada por dos términos, como x + 5."
    },
    {
        categoria: "EXPRESIONES ALGEBRAICAS",
        pregunta: "¿Cuántos términos tiene la expresión 3x + 2y - 7?",
        opciones: ["1", "2", "3", "4"],
        correcta: 2,
        explicacion: "Los términos son 3x, 2y y -7. Por lo tanto, tiene tres términos."
    },
    {
        categoria: "OPERACIONES ALGEBRAICAS",
        pregunta: "¿Cuál es el resultado de sumar 4x + 3x?",
        opciones: ["7x", "12x", "7x²", "x"],
        correcta: 0,
        explicacion: "Se suman los coeficientes: 4 + 3 = 7. La variable permanece igual."
    },
    {
        categoria: "OPERACIONES ALGEBRAICAS",
        pregunta: "Simplifica la expresión 9a - 4a.",
        opciones: ["13a", "5a", "36a", "5a²"],
        correcta: 1,
        explicacion: "Se restan los coeficientes: 9 - 4 = 5. El resultado es 5a."
    },
    {
        categoria: "ECUACIONES",
        pregunta: "Si x + 6 = 14, ¿cuánto vale x?",
        opciones: ["6", "7", "8", "20"],
        correcta: 2,
        explicacion: "Restamos 6 en ambos lados: x = 14 - 6. Por eso x = 8."
    },
    {
        categoria: "ECUACIONES",
        pregunta: "Si 3x = 21, ¿cuál es el valor de x?",
        opciones: ["6", "7", "8", "9"],
        correcta: 1,
        explicacion: "Dividimos ambos lados entre 3: x = 21 / 3. El resultado es 7."
    },
    {
        categoria: "PATRONES Y SUCESIONES",
        pregunta: "¿Qué número continúa la sucesión 2, 4, 6, 8, ...?",
        opciones: ["9", "10", "11", "12"],
        correcta: 1,
        explicacion: "La sucesión aumenta de dos en dos. Después de 8 sigue el número 10."
    },
    {
        categoria: "PATRONES Y SUCESIONES",
        pregunta: "¿Qué regla sigue la sucesión 5, 10, 15, 20, ...?",
        opciones: [
            "Sumar 2",
            "Restar 5",
            "Multiplicar por 2",
            "Sumar 5"
        ],
        correcta: 3,
        explicacion: "Cada término aumenta cinco unidades respecto al anterior."
    },
    {
        categoria: "PENSAMIENTO ALGEBRAICO",
        pregunta: "¿Para qué sirve principalmente el pensamiento algebraico?",
        opciones: [
            "Memorizar todos los números",
            "Identificar relaciones y resolver problemas",
            "Evitar el uso de operaciones",
            "Reemplazar todas las matemáticas"
        ],
        correcta: 1,
        explicacion: "El pensamiento algebraico permite reconocer patrones, representar relaciones y resolver situaciones mediante símbolos y operaciones."
    }
];

// ============================================
// VARIABLES DEL CUESTIONARIO
// ============================================

const TOTAL_PREGUNTAS = 10;

let preguntasActuales = [];
let preguntaActual = 0;
let respuestasCorrectas = 0;
let respuestasUsuario = [];
let preguntaRespondida = false;

// ============================================
// ELEMENTOS HTML
// ============================================

const panelInicio = document.getElementById("panelInicio");
const panelQuiz = document.getElementById("panelQuiz");
const panelResultado = document.getElementById("panelResultado");
const panelRevision = document.getElementById("panelRevision");

const iniciarBtn = document.getElementById("iniciarBtn");
const siguienteBtn = document.getElementById("siguienteBtn");
const reiniciarBtn = document.getElementById("reiniciarBtn");
const revisarBtn = document.getElementById("revisarBtn");
const volverResultadoBtn = document.getElementById("volverResultadoBtn");

const numeroPregunta = document.getElementById("numeroPregunta");
const contadorPuntos = document.getElementById("contadorPuntos");
const progresoRelleno = document.getElementById("progresoRelleno");
const categoriaPregunta = document.getElementById("categoriaPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const contenedorOpciones = document.getElementById("contenedorOpciones");

const retroalimentacion = document.getElementById("retroalimentacion");
const tituloRetroalimentacion = document.getElementById("tituloRetroalimentacion");
const textoRetroalimentacion = document.getElementById("textoRetroalimentacion");

// ============================================
// MEZCLAR PREGUNTAS ALEATORIAMENTE
// ============================================

function mezclarPreguntas(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// ============================================
// INICIAR CUESTIONARIO
// ============================================

function iniciarCuestionario() {

    preguntasActuales = mezclarPreguntas(bancoPreguntas)
        .slice(0, TOTAL_PREGUNTAS);

    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasUsuario = [];

    panelInicio.classList.add("oculto");
    panelResultado.classList.add("oculto");
    panelRevision.classList.add("oculto");
    panelQuiz.classList.remove("oculto");

    mostrarPregunta();
}

// ============================================
// MOSTRAR PREGUNTA
// ============================================

function mostrarPregunta() {

    preguntaRespondida = false;

    const pregunta = preguntasActuales[preguntaActual];

    numeroPregunta.textContent =
        `Pregunta ${preguntaActual + 1} de ${TOTAL_PREGUNTAS}`;

    contadorPuntos.textContent =
        `Aciertos: ${respuestasCorrectas}`;

    progresoRelleno.style.width =
        `${((preguntaActual + 1) / TOTAL_PREGUNTAS) * 100}%`;

    categoriaPregunta.textContent = pregunta.categoria;
    textoPregunta.textContent = pregunta.pregunta;

    contenedorOpciones.innerHTML = "";

    retroalimentacion.classList.add("oculto");
    siguienteBtn.classList.add("oculto");

    pregunta.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent =
            `${String.fromCharCode(65 + indice)}. ${opcion}`;

        boton.addEventListener("click", () => {
            seleccionarRespuesta(indice);
        });

        contenedorOpciones.appendChild(boton);
    });
}
// ============================================
// SELECCIONAR RESPUESTA
// ============================================

function seleccionarRespuesta(indice) {

    if (preguntaRespondida) return;

    preguntaRespondida = true;

    const pregunta = preguntasActuales[preguntaActual];
    const botones = contenedorOpciones.querySelectorAll(".opcion");

    const esCorrecta = indice === pregunta.correcta;

    respuestasUsuario.push({
        pregunta: pregunta.pregunta,
        opciones: pregunta.opciones,
        seleccionada: indice,
        correcta: pregunta.correcta,
        explicacion: pregunta.explicacion,
        resultado: esCorrecta
    });

    if (esCorrecta) {
        respuestasCorrectas++;

        tituloRetroalimentacion.textContent = "¡Respuesta correcta! ✦";
        tituloRetroalimentacion.style.color = "#426b3b";
    } else {
        tituloRetroalimentacion.textContent = "Respuesta incorrecta";
        tituloRetroalimentacion.style.color = "#9a493d";
    }

    textoRetroalimentacion.textContent = pregunta.explicacion;

    botones.forEach((boton, i) => {

        boton.disabled = true;

        if (i === pregunta.correcta) {
            boton.classList.add("correcta");
        }

        if (i === indice && !esCorrecta) {
            boton.classList.add("incorrecta");
        }
    });

    contadorPuntos.textContent =
        `Aciertos: ${respuestasCorrectas}`;

    retroalimentacion.classList.remove("oculto");

    siguienteBtn.textContent =
        preguntaActual === TOTAL_PREGUNTAS - 1
            ? "Ver resultados ✦"
            : "Siguiente pregunta →";

    siguienteBtn.classList.remove("oculto");
}

// ============================================
// SIGUIENTE PREGUNTA
// ============================================

function avanzarPregunta() {

    if (!preguntaRespondida) return;

    preguntaActual++;

    if (preguntaActual < TOTAL_PREGUNTAS) {
        mostrarPregunta();
    } else {
        mostrarResultados();
    }
}

// ============================================
// MOSTRAR RESULTADOS
// ============================================

function mostrarResultados() {

    panelQuiz.classList.add("oculto");
    panelResultado.classList.remove("oculto");
    panelRevision.classList.add("oculto");

    const incorrectas = TOTAL_PREGUNTAS - respuestasCorrectas;

    const porcentajeFinal =
        Math.round((respuestasCorrectas / TOTAL_PREGUNTAS) * 100);

    document.getElementById("calificacion").textContent =
        `${respuestasCorrectas}/${TOTAL_PREGUNTAS}`;

    document.getElementById("totalCorrectas").textContent =
        respuestasCorrectas;

    document.getElementById("totalIncorrectas").textContent =
        incorrectas;

    document.getElementById("porcentaje").textContent =
        `${porcentajeFinal}%`;

    const mensaje = document.getElementById("mensajeResultado");
    const consejo = document.getElementById("consejoFinal");

    if (porcentajeFinal === 100) {

        mensaje.textContent =
            "¡Excelente! Has respondido correctamente todas las preguntas.";

        consejo.textContent =
            "Dominas muy bien los conceptos de pensamiento algebraico. Continúa aprendiendo y practicando.";

    } else if (porcentajeFinal >= 80) {

        mensaje.textContent =
            "¡Muy buen resultado! Tienes un gran dominio del tema.";

        consejo.textContent =
            "Comprendes la mayoría de los conceptos. Repasa los pequeños detalles que te hicieron dudar.";

    } else if (porcentajeFinal >= 60) {

        mensaje.textContent =
            "¡Vas por buen camino! Todavía puedes mejorar.";

        consejo.textContent =
            "Te recomendamos repasar las expresiones algebraicas, las variables y las ecuaciones.";

    } else {

        mensaje.textContent =
            "No te desanimes. Cada intento es una oportunidad para aprender.";

        consejo.textContent =
            "Vuelve a estudiar los conceptos principales y realiza otro intento para reforzar tus conocimientos.";
    }
}

// ============================================
// REVISAR RESPUESTAS
// ============================================

function revisarRespuestas() {

    panelResultado.classList.add("oculto");
    panelQuiz.classList.add("oculto");
    panelRevision.classList.remove("oculto");

    const listaRevision = document.getElementById("listaRevision");

    listaRevision.innerHTML = "";

    respuestasUsuario.forEach((respuesta, indice) => {

        const elemento = document.createElement("div");

        elemento.className = "revision-item";

        const estado = respuesta.resultado
            ? "estado-correcto"
            : "estado-incorrecto";

        const textoEstado = respuesta.resultado
            ? "✓ Correcta"
            : "✗ Incorrecta";

        const opcionElegida =
            respuesta.opciones[respuesta.seleccionada];

        const opcionCorrecta =
            respuesta.opciones[respuesta.correcta];

        elemento.innerHTML = `
            <h4>
                ${indice + 1}. ${respuesta.pregunta}
            </h4>

            <p class="${estado}">
                ${textoEstado}
            </p>

            <p>
                <strong>Tu respuesta:</strong>
                ${opcionElegida}
            </p>

            <p>
                <strong>Respuesta correcta:</strong>
                ${opcionCorrecta}
            </p>

            <p>
                <strong>Explicación:</strong>
                ${respuesta.explicacion}
            </p>
        `;

        listaRevision.appendChild(elemento);
    });
}

// ============================================
// VOLVER A LOS RESULTADOS
// ============================================

function volverResultados() {

    panelRevision.classList.add("oculto");
    panelResultado.classList.remove("oculto");
}

// ============================================
// REINICIAR CUESTIONARIO
// ============================================

function reiniciarCuestionario() {

    panelResultado.classList.add("oculto");
    panelRevision.classList.add("oculto");

    iniciarCuestionario();
}

// ============================================
// EVENTOS DE LOS BOTONES
// ============================================

iniciarBtn.addEventListener("click", iniciarCuestionario);

siguienteBtn.addEventListener("click", avanzarPregunta);

reiniciarBtn.addEventListener("click", reiniciarCuestionario);

revisarBtn.addEventListener("click", revisarRespuestas);

volverResultadoBtn.addEventListener("click", volverResultados);