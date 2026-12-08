const bancoPreguntas = [

    {
        tema: "INVESTIGACIÓN DOCUMENTAL",
        pregunta: "¿Cuál es el objetivo principal de una investigación documental?",
        opciones: [
            "Reunir y analizar información de distintas fuentes",
            "Inventar información para explicar un tema",
            "Expresar únicamente opiniones personales",
            "Evitar consultar libros y documentos"
        ],
        correcta: "Reunir y analizar información de distintas fuentes",
        explicacion: "La investigación documental consiste en buscar, seleccionar y analizar información obtenida de diferentes documentos."
    },

    {
        tema: "FUENTES DE INFORMACIÓN",
        pregunta: "¿Cuál de las siguientes opciones es una fuente primaria?",
        opciones: [
            "Una novela de ficción",
            "Una entrevista realizada por el investigador",
            "Un resumen de una enciclopedia",
            "Un artículo que comenta otro estudio"
        ],
        correcta: "Una entrevista realizada por el investigador",
        explicacion: "Una fuente primaria proporciona información original y directa, como entrevistas, testimonios o documentos históricos."
    },

    {
        tema: "CONFIABILIDAD",
        pregunta: "¿Qué característica ayuda a identificar una fuente confiable?",
        opciones: [
            "Que tenga muchas imágenes",
            "Que no mencione a su autor",
            "Que presente autor, fecha y referencias verificables",
            "Que tenga un título llamativo"
        ],
        correcta: "Que presente autor, fecha y referencias verificables",
        explicacion: "Una fuente confiable permite identificar quién creó el contenido, cuándo se publicó y de dónde proviene la información."
    },

    {
        tema: "FUENTES DE INFORMACIÓN",
        pregunta: "¿Qué es una fuente secundaria?",
        opciones: [
            "Un documento original de una época",
            "Un análisis o interpretación de fuentes primarias",
            "Una entrevista directa",
            "Una fotografía tomada durante un acontecimiento"
        ],
        correcta: "Un análisis o interpretación de fuentes primarias",
        explicacion: "Las fuentes secundarias estudian, explican o interpretan información que proviene de fuentes primarias."
    },

    {
        tema: "ENSAYO ACADÉMICO",
        pregunta: "¿Qué función cumple la tesis en un ensayo?",
        opciones: [
            "Presentar la postura principal que se defenderá",
            "Enumerar todas las fuentes consultadas",
            "Describir únicamente el tema",
            "Cerrar el texto sin argumentos"
        ],
        correcta: "Presentar la postura principal que se defenderá",
        explicacion: "La tesis expresa la idea central o postura que el autor desarrolla y sostiene mediante argumentos."
    },

    {
        tema: "ENSAYO ACADÉMICO",
        pregunta: "¿Cuáles son las partes más comunes de un ensayo académico?",
        opciones: [
            "Título, imágenes y dibujos",
            "Introducción, desarrollo y conclusión",
            "Personajes, conflicto y desenlace",
            "Pregunta, diálogo y escena"
        ],
        correcta: "Introducción, desarrollo y conclusión",
        explicacion: "La introducción presenta el tema, el desarrollo explica los argumentos y la conclusión reúne las ideas principales."
    },

    {
        tema: "ARGUMENTACIÓN",
        pregunta: "¿Qué es un argumento?",
        opciones: [
            "Una idea sin explicación",
            "Una afirmación que no necesita pruebas",
            "Una razón que apoya una postura",
            "Una frase utilizada para decorar un texto"
        ],
        correcta: "Una razón que apoya una postura",
        explicacion: "Un argumento ofrece razones, datos o ejemplos para justificar una opinión o defender una tesis."
    },

    {
        tema: "PENSAMIENTO CRÍTICO",
        pregunta: "¿Qué significa analizar críticamente una información?",
        opciones: [
            "Aceptar todo lo que se lee",
            "Revisar, comparar y evaluar la información",
            "Compartirla sin leerla",
            "Elegir siempre la primera respuesta"
        ],
        correcta: "Revisar, comparar y evaluar la información",
        explicacion: "El pensamiento crítico permite cuestionar la información, revisar sus evidencias y construir conclusiones propias."
    },

    {
        tema: "ORGANIZACIÓN DE TEXTOS",
        pregunta: "¿Para qué sirven los conectores textuales?",
        opciones: [
            "Para relacionar y ordenar las ideas",
            "Para eliminar los párrafos",
            "Para sustituir todos los verbos",
            "Para aumentar la cantidad de palabras"
        ],
        correcta: "Para relacionar y ordenar las ideas",
        explicacion: "Los conectores como además, sin embargo y por lo tanto ayudan a dar continuidad y coherencia al texto."
    },

    {
        tema: "PRODUCCIÓN DE TEXTOS",
        pregunta: "¿Qué es la coherencia textual?",
        opciones: [
            "La repetición de las mismas palabras",
            "La presentación de ideas sin relación",
            "La relación lógica entre las ideas de un texto",
            "El uso obligatorio de palabras difíciles"
        ],
        correcta: "La relación lógica entre las ideas de un texto",
        explicacion: "La coherencia permite que las ideas tengan sentido y se relacionen de manera lógica con el tema principal."
    },

    {
        tema: "CIUDADANÍA DIGITAL",
        pregunta: "¿Qué acción demuestra responsabilidad al compartir información en internet?",
        opciones: [
            "Difundir cualquier publicación",
            "Verificar la información antes de compartirla",
            "Compartir noticias sin leerlas",
            "Publicar datos personales de otras personas"
        ],
        correcta: "Verificar la información antes de compartirla",
        explicacion: "La ciudadanía digital implica actuar responsablemente, verificar los datos y respetar a otras personas en internet."
    },

    {
        tema: "COMUNICACIÓN DIGITAL",
        pregunta: "¿Qué es la huella digital?",
        opciones: [
            "La contraseña de una cuenta",
            "El historial de tareas escolares",
            "El rastro de actividad que dejamos en internet",
            "Una aplicación para editar fotografías"
        ],
        correcta: "El rastro de actividad que dejamos en internet",
        explicacion: "La huella digital está formada por la información y las actividades que dejamos al utilizar servicios digitales."
    },

    {
        tema: "EXPOSICIÓN ORAL",
        pregunta: "¿Qué debe hacer una persona para preparar una exposición académica?",
        opciones: [
            "Improvisar todo el contenido",
            "Leer sin comprender la información",
            "Organizar las ideas y conocer el tema",
            "Evitar preparar materiales de apoyo"
        ],
        correcta: "Organizar las ideas y conocer el tema",
        explicacion: "Una buena exposición requiere investigar, organizar la información y practicar para comunicar las ideas con claridad."
    },

    {
        tema: "COMUNICACIÓN ORAL",
        pregunta: "¿Qué importancia tiene el contacto visual durante una exposición?",
        opciones: [
            "Ayuda a mantener la conexión con el público",
            "Sustituye la preparación del tema",
            "Evita que se utilicen argumentos",
            "Hace innecesario hablar con claridad"
        ],
        correcta: "Ayuda a mantener la conexión con el público",
        explicacion: "El contacto visual favorece la atención y ayuda a establecer una comunicación más cercana con los oyentes."
    },

    {
        tema: "EXPRESIÓN ACADÉMICA",
        pregunta: "¿Qué recurso permite apoyar visualmente una exposición?",
        opciones: [
            "Una diapositiva con ideas principales y gráficos",
            "Un documento sin relación con el tema",
            "Una lista de palabras desordenadas",
            "Una imagen que no explica el contenido"
        ],
        correcta: "Una diapositiva con ideas principales y gráficos",
        explicacion: "Los recursos visuales bien seleccionados ayudan a explicar conceptos y facilitan la comprensión del público."
    }

];

let preguntasActuales = [];
let indiceActual = 0;
let aciertos = 0;
let respondida = false;

const contador = document.getElementById("contador");
const aciertosTexto = document.getElementById("aciertos");
const barraProgreso = document.getElementById("barraProgreso");
const tema = document.getElementById("tema");
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");
const retroalimentacion = document.getElementById("retroalimentacion");
const btnSiguiente = document.getElementById("btnSiguiente");
const zonaPregunta = document.getElementById("zonaPregunta");
const resultadoFinal = document.getElementById("resultadoFinal");

// MEZCLAR ELEMENTOS

function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

// INICIAR EVALUACIÓN

function iniciarEvaluacion() {
    preguntasActuales = mezclar(bancoPreguntas).slice(0, 10);

    indiceActual = 0;
    aciertos = 0;
    respondida = false;

    zonaPregunta.hidden = false;
    resultadoFinal.hidden = true;

    aciertosTexto.textContent = "0";

    mostrarPregunta();
}

// MOSTRAR PREGUNTA

function mostrarPregunta() {
    respondida = false;

    const actual = preguntasActuales[indiceActual];

    contador.textContent = `Pregunta ${indiceActual + 1} de 10`;
    tema.textContent = actual.tema;
    pregunta.textContent = actual.pregunta;

    barraProgreso.style.width = `${(indiceActual / 10) * 100}%`;

    opciones.innerHTML = "";
    retroalimentacion.textContent = "";
    retroalimentacion.className = "retroalimentacion";

    btnSiguiente.disabled = true;

    const respuestasMezcladas = mezclar(actual.opciones);

    respuestasMezcladas.forEach(respuesta => {
        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = respuesta;

        boton.addEventListener("click", () => {
            seleccionarRespuesta(boton, respuesta);
        });

        opciones.appendChild(boton);
    });
}

// REVISAR RESPUESTA

function seleccionarRespuesta(botonSeleccionado, respuesta) {
    if (respondida) return;

    respondida = true;

    const actual = preguntasActuales[indiceActual];
    const esCorrecta = respuesta === actual.correcta;

    const botones = opciones.querySelectorAll(".opcion");

    botones.forEach(boton => {
        boton.disabled = true;

        if (boton.textContent === actual.correcta) {
            boton.classList.add("correcta");
        }
    });

    if (esCorrecta) {
        aciertos++;

        retroalimentacion.textContent =
            "¡Respuesta correcta! " + actual.explicacion;

        retroalimentacion.classList.add("visible", "correcto");

    } else {
        botonSeleccionado.classList.add("incorrecta");

        retroalimentacion.textContent =
            "Respuesta incorrecta. La respuesta correcta es: " +
            actual.correcta + ". " + actual.explicacion;

        retroalimentacion.classList.add("visible", "incorrecto");
    }

    aciertosTexto.textContent = aciertos;

    barraProgreso.style.width =
        `${((indiceActual + 1) / 10) * 100}%`;

    btnSiguiente.disabled = false;

    if (indiceActual === 9) {
        btnSiguiente.textContent = "Ver resultado";
    } else {
        btnSiguiente.textContent = "Siguiente pregunta";
    }
}

// SIGUIENTE PREGUNTA

btnSiguiente.addEventListener("click", () => {
    if (!respondida) return;

    indiceActual++;

    if (indiceActual < 10) {
        mostrarPregunta();
    } else {
        mostrarResultado();
    }
});

// MOSTRAR RESULTADO

function mostrarResultado() {
    zonaPregunta.hidden = true;
    resultadoFinal.hidden = false;

    const porcentaje = aciertos * 10;

    document.getElementById("calificacion").textContent =
        porcentaje + "%";

    document.getElementById("detalleFinal").textContent =
        `Respuestas correctas: ${aciertos} de 10.`;

    let mensaje = "";

    if (aciertos === 10) {
        mensaje = "¡Excelente! Dominas muy bien los temas.";
    } else if (aciertos >= 8) {
        mensaje = "¡Muy buen trabajo! Tienes un gran dominio.";
    } else if (aciertos >= 6) {
        mensaje = "¡Buen esfuerzo! Puedes reforzar algunos conceptos.";
    } else if (aciertos >= 4) {
        mensaje = "Vas avanzando. Te recomendamos repasar la información.";
    } else {
        mensaje = "Sigue practicando. Cada intento es una oportunidad para aprender.";
    }

    document.getElementById("mensajeFinal").textContent = mensaje;

    barraProgreso.style.width = "100%";
}

// VOLVER A INTENTAR

document.getElementById("btnReiniciar").addEventListener("click", () => {
    iniciarEvaluacion();
});

// COMENZAR AL CARGAR LA PÁGINA

iniciarEvaluacion();