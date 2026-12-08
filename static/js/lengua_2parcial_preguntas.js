/* =====================================
   LENGUA Y COMUNICACIÓN II
   PREGUNTAS · SEGUNDO PARCIAL
   MUNDO DEL SABER
===================================== */


/* BANCO DE PREGUNTAS */

const bancoPreguntas = [

    {
        tema: "FUNDAMENTOS TEXTUALES",
        pregunta: "¿Qué es un texto?",
        opciones: [
            "Un conjunto de palabras sin relación",
            "Un conjunto organizado de enunciados que comunica un mensaje",
            "Una lista de palabras aisladas",
            "Una colección de letras"
        ],
        correcta: 1,
        explicacion: "Un texto es un conjunto organizado de enunciados que transmite un mensaje completo."
    },

    {
        tema: "FUNDAMENTOS TEXTUALES",
        pregunta: "¿Cuál es una característica fundamental de un texto?",
        opciones: [
            "No necesita tener sentido",
            "Debe contener únicamente imágenes",
            "Tiene una intención comunicativa",
            "Siempre debe ser extenso"
        ],
        correcta: 2,
        explicacion: "Los textos tienen un propósito comunicativo, como informar, explicar, narrar o convencer."
    },

    {
        tema: "TEXTOS NARRATIVOS",
        pregunta: "¿Cuál es la finalidad principal de un texto narrativo?",
        opciones: [
            "Contar acontecimientos",
            "Explicar una fórmula",
            "Defender una opinión",
            "Describir únicamente un objeto"
        ],
        correcta: 0,
        explicacion: "Los textos narrativos cuentan acontecimientos reales o imaginarios."
    },

    {
        tema: "TEXTOS NARRATIVOS",
        pregunta: "¿Quién es el encargado de contar una historia?",
        opciones: [
            "El lector",
            "El narrador",
            "El editor",
            "El ilustrador"
        ],
        correcta: 1,
        explicacion: "El narrador es la voz que relata los acontecimientos de una historia."
    },

    {
        tema: "TEXTOS NARRATIVOS",
        pregunta: "¿Cuál de los siguientes es un ejemplo de texto narrativo?",
        opciones: [
            "Una receta",
            "Un artículo científico",
            "Un cuento",
            "Un instructivo"
        ],
        correcta: 2,
        explicacion: "Un cuento narra acontecimientos mediante personajes, tiempo y espacio."
    },

    {
        tema: "TEXTOS DESCRIPTIVOS",
        pregunta: "¿Qué busca principalmente un texto descriptivo?",
        opciones: [
            "Convencer al lector",
            "Presentar las características de algo o alguien",
            "Contar una secuencia de acontecimientos",
            "Dar instrucciones"
        ],
        correcta: 1,
        explicacion: "Los textos descriptivos explican cómo es una persona, objeto, lugar o situación."
    },

    {
        tema: "TEXTOS DESCRIPTIVOS",
        pregunta: "¿Qué recurso lingüístico se utiliza frecuentemente para describir?",
        opciones: [
            "Adjetivos",
            "Operaciones matemáticas",
            "Fórmulas químicas",
            "Signos musicales"
        ],
        correcta: 0,
        explicacion: "Los adjetivos expresan cualidades y características de los elementos descritos."
    },

    {
        tema: "TEXTOS DESCRIPTIVOS",
        pregunta: "¿Cuál es un ejemplo de descripción?",
        opciones: [
            "Ayer fuimos al cine",
            "El edificio era alto, antiguo y de paredes blancas",
            "Debemos cuidar el agua",
            "Primero mezcla los ingredientes"
        ],
        correcta: 1,
        explicacion: "La oración presenta características físicas de un edificio."
    },

    {
        tema: "TEXTOS EXPOSITIVOS",
        pregunta: "¿Cuál es el propósito de un texto expositivo?",
        opciones: [
            "Informar y explicar un tema",
            "Inventar personajes",
            "Expresar únicamente sentimientos",
            "Crear diálogos ficticios"
        ],
        correcta: 0,
        explicacion: "Los textos expositivos presentan información y explicaciones de manera clara."
    },

    {
        tema: "TEXTOS EXPOSITIVOS",
        pregunta: "¿En cuál de estos materiales encontramos textos expositivos?",
        opciones: [
            "Una novela de fantasía",
            "Un libro de ciencias",
            "Una conversación informal",
            "Un poema romántico"
        ],
        correcta: 1,
        explicacion: "Los libros de ciencias explican conceptos, procesos y conocimientos."
    },

    {
        tema: "TEXTOS EXPOSITIVOS",
        pregunta: "¿Qué tipo de lenguaje suele utilizar un texto expositivo?",
        opciones: [
            "Confuso y desordenado",
            "Exclusivamente poético",
            "Claro y preciso",
            "Sin relación con el tema"
        ],
        correcta: 2,
        explicacion: "El lenguaje claro y preciso facilita la comprensión de la información."
    },

    {
        tema: "TEXTOS ARGUMENTATIVOS",
        pregunta: "¿Qué busca un texto argumentativo?",
        opciones: [
            "Defender una postura mediante razones",
            "Describir un paisaje",
            "Narrar una leyenda",
            "Presentar solamente instrucciones"
        ],
        correcta: 0,
        explicacion: "Los textos argumentativos defienden una tesis mediante argumentos y evidencias."
    },

    {
        tema: "TEXTOS ARGUMENTATIVOS",
        pregunta: "¿Qué es la tesis en un texto argumentativo?",
        opciones: [
            "El título del texto",
            "La postura o idea que se defiende",
            "La lista de personajes",
            "El lugar donde ocurre una historia"
        ],
        correcta: 1,
        explicacion: "La tesis es la postura principal que el autor busca defender."
    },

    {
        tema: "TEXTOS ARGUMENTATIVOS",
        pregunta: "¿Cuál de los siguientes elementos respalda una postura?",
        opciones: [
            "Los argumentos",
            "Los personajes",
            "Las acotaciones",
            "Los escenarios"
        ],
        correcta: 0,
        explicacion: "Los argumentos son razones que apoyan y justifican una tesis."
    },

    {
        tema: "TEXTOS DIALOGADOS",
        pregunta: "¿Qué caracteriza a un texto dialogado?",
        opciones: [
            "La presencia de una conversación",
            "La ausencia de participantes",
            "El uso exclusivo de estadísticas",
            "La descripción de un paisaje"
        ],
        correcta: 0,
        explicacion: "Los textos dialogados presentan intercambios de mensajes entre interlocutores."
    },

    {
        tema: "TEXTOS DIALOGADOS",
        pregunta: "¿Cuál es un ejemplo de texto dialogado?",
        opciones: [
            "Una entrevista",
            "Una enciclopedia",
            "Una descripción de un bosque",
            "Un informe científico"
        ],
        correcta: 0,
        explicacion: "Una entrevista contiene preguntas y respuestas entre participantes."
    },

    {
        tema: "ESTRUCTURA TEXTUAL",
        pregunta: "¿Cuáles son las partes generales de un texto?",
        opciones: [
            "Inicio, problema y personajes",
            "Introducción, desarrollo y conclusión",
            "Título, dibujo y fotografía",
            "Pregunta, operación y resultado"
        ],
        correcta: 1,
        explicacion: "La estructura general de muchos textos se organiza en introducción, desarrollo y conclusión."
    },

    {
        tema: "ESTRUCTURA TEXTUAL",
        pregunta: "¿Qué función cumple la introducción?",
        opciones: [
            "Presentar el tema",
            "Finalizar todas las ideas",
            "Agregar personajes ficticios",
            "Repetir la conclusión"
        ],
        correcta: 0,
        explicacion: "La introducción presenta el tema y orienta al lector sobre el contenido."
    },

    {
        tema: "ESTRUCTURA TEXTUAL",
        pregunta: "¿Qué se desarrolla principalmente en el cuerpo del texto?",
        opciones: [
            "Las ideas y explicaciones principales",
            "Únicamente el nombre del autor",
            "Solo la fecha de publicación",
            "Las referencias sin explicación"
        ],
        correcta: 0,
        explicacion: "El desarrollo amplía el tema mediante ideas, explicaciones, datos o argumentos."
    },

    {
        tema: "COHERENCIA Y COHESIÓN",
        pregunta: "¿Qué significa que un texto tenga coherencia?",
        opciones: [
            "Que todas sus palabras rimen",
            "Que sus ideas tengan una relación lógica",
            "Que tenga muchos párrafos",
            "Que utilice palabras difíciles"
        ],
        correcta: 1,
        explicacion: "La coherencia permite que las ideas mantengan un sentido lógico y relacionado."
    },

    {
        tema: "COHERENCIA Y COHESIÓN",
        pregunta: "¿Qué es la cohesión textual?",
        opciones: [
            "La conexión entre las partes de un texto",
            "La cantidad de páginas",
            "La decoración de un escrito",
            "La ausencia de conectores"
        ],
        correcta: 0,
        explicacion: "La cohesión une palabras, oraciones y párrafos mediante recursos lingüísticos."
    },

    {
        tema: "COHERENCIA Y COHESIÓN",
        pregunta: "¿Cuál de estas palabras funciona como conector de consecuencia?",
        opciones: [
            "Aunque",
            "Sin embargo",
            "Por eso",
            "Mientras"
        ],
        correcta: 2,
        explicacion: "'Por eso' relaciona una causa con una consecuencia."
    },

    {
        tema: "INTENCIÓN COMUNICATIVA",
        pregunta: "¿Qué es la intención comunicativa?",
        opciones: [
            "El propósito que tiene un mensaje",
            "La cantidad de palabras de un texto",
            "El tamaño de las letras",
            "El número de párrafos"
        ],
        correcta: 0,
        explicacion: "La intención comunicativa es aquello que el emisor busca lograr al transmitir un mensaje."
    },

    {
        tema: "INTENCIÓN COMUNICATIVA",
        pregunta: "Un anuncio que invita a comprar un producto busca principalmente:",
        opciones: [
            "Narrar",
            "Persuadir",
            "Describir un paisaje",
            "Explicar un proceso científico"
        ],
        correcta: 1,
        explicacion: "La publicidad busca influir en las decisiones del público y persuadirlo."
    },

    {
        tema: "ANÁLISIS DE TEXTOS",
        pregunta: "¿Qué es la idea principal de un texto?",
        opciones: [
            "Un detalle sin importancia",
            "La información central que comunica",
            "El nombre del personaje secundario",
            "Una palabra desconocida"
        ],
        correcta: 1,
        explicacion: "La idea principal expresa el contenido más importante del texto."
    }

];


/* CONFIGURACIÓN */

const TOTAL_PREGUNTAS = 10;

let preguntasPractica = [];
let preguntaActual = 0;
let respuestasCorrectas = 0;
let respuestasIncorrectas = 0;
let respondida = false;


/* ELEMENTOS HTML */

const contador = document.getElementById("contador");
const porcentaje = document.getElementById("porcentaje");
const barraProgreso = document.getElementById("barraProgreso");

const tema = document.getElementById("tema");
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");

const retroalimentacion =
    document.getElementById("retroalimentacion");

const btnSiguiente = document.getElementById("btnSiguiente");

const contenedorEjercicio =
    document.getElementById("contenedorEjercicio");

const resultado = document.getElementById("resultado");


/* MEZCLAR PREGUNTAS */

function mezclar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


/* INICIAR EVALUACIÓN */

function iniciarEvaluacion() {

    preguntasPractica = mezclar(bancoPreguntas)
        .slice(0, TOTAL_PREGUNTAS);

    preguntaActual = 0;

    respuestasCorrectas = 0;
    respuestasIncorrectas = 0;

    respondida = false;

    contenedorEjercicio.hidden = false;
    resultado.hidden = true;

    document.querySelector(".panel-progreso").hidden = false;

    mostrarPregunta();

}


/* MOSTRAR PREGUNTA */

function mostrarPregunta() {

    respondida = false;

    const actual = preguntasPractica[preguntaActual];

    tema.textContent = actual.tema;
    pregunta.textContent = actual.pregunta;

    contador.textContent =
        `Pregunta ${preguntaActual + 1} de ${TOTAL_PREGUNTAS}`;

    const avance =
        (preguntaActual / TOTAL_PREGUNTAS) * 100;

    porcentaje.textContent = `${avance}%`;

    barraProgreso.style.width = `${avance}%`;

    opciones.innerHTML = "";

    retroalimentacion.textContent = "";
    retroalimentacion.className = "retroalimentacion";

    btnSiguiente.disabled = true;

    actual.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent =
            `${String.fromCharCode(65 + indice)}. ${opcion}`;

        boton.addEventListener("click", () => {

            seleccionarRespuesta(indice);

        });

        opciones.appendChild(boton);

    });

}


/* SELECCIONAR RESPUESTA */

function seleccionarRespuesta(indice) {

    if (respondida) return;

    respondida = true;

    const actual = preguntasPractica[preguntaActual];

    const botones =
        opciones.querySelectorAll(".opcion");

    botones.forEach((boton, i) => {

        boton.disabled = true;

        if (i === actual.correcta) {
            boton.classList.add("correcta");
        }

        if (i === indice && indice !== actual.correcta) {
            boton.classList.add("incorrecta");
        }

    });


    if (indice === actual.correcta) {

        respuestasCorrectas++;

        retroalimentacion.className =
            "retroalimentacion visible correcto";

        retroalimentacion.innerHTML =
            `<strong>¡Respuesta correcta!</strong><br>
            ${actual.explicacion}`;

    } else {

        respuestasIncorrectas++;

        retroalimentacion.className =
            "retroalimentacion visible incorrecto";

        retroalimentacion.innerHTML =
            `<strong>Respuesta incorrecta.</strong><br>
            La respuesta correcta era:
            ${actual.opciones[actual.correcta]}.<br>
            ${actual.explicacion}`;

    }

    btnSiguiente.disabled = false;

    if (preguntaActual === TOTAL_PREGUNTAS - 1) {

        btnSiguiente.textContent = "VER RESULTADO →";

    } else {

        btnSiguiente.textContent = "SIGUIENTE PREGUNTA →";

    }

}


/* SIGUIENTE PREGUNTA */

btnSiguiente.addEventListener("click", () => {

    if (!respondida) return;

    preguntaActual++;

    if (preguntaActual < TOTAL_PREGUNTAS) {

        mostrarPregunta();

    } else {

        mostrarResultado();

    }

});


/* MOSTRAR RESULTADO */

function mostrarResultado() {

    contenedorEjercicio.hidden = true;

    document.querySelector(".panel-progreso").hidden = true;

    resultado.hidden = false;

    const porcentajeFinal =
        Math.round((respuestasCorrectas / TOTAL_PREGUNTAS) * 100);

    document.getElementById("calificacion").textContent =
        `${respuestasCorrectas}/${TOTAL_PREGUNTAS}`;

    document.getElementById("correctas").textContent =
        respuestasCorrectas;

    document.getElementById("incorrectas").textContent =
        respuestasIncorrectas;

    document.getElementById("porcentajeFinal").textContent =
        `${porcentajeFinal}%`;


    let mensaje = "";
    let descripcion = "";

    if (porcentajeFinal >= 90) {

        mensaje = "¡Excelente trabajo!";

        descripcion =
            "Demostraste un gran dominio de los temas del segundo parcial. Sigue aprendiendo.";

    } else if (porcentajeFinal >= 70) {

        mensaje = "¡Muy buen esfuerzo!";

        descripcion =
            "Comprendes gran parte de los contenidos. Repasa los temas en los que tuviste dificultades.";

    } else if (porcentajeFinal >= 50) {

        mensaje = "¡Vas por buen camino!";

        descripcion =
            "Has adquirido algunos conocimientos. Continúa practicando para fortalecer tu aprendizaje.";

    } else {

        mensaje = "¡Sigue practicando!";

        descripcion =
            "Puedes volver a estudiar la información y realizar otra evaluación para mejorar tu resultado.";

    }

    document.getElementById("mensajeResultado").textContent =
        mensaje;

    document.getElementById("descripcionResultado").textContent =
        descripcion;

    barraProgreso.style.width = "100%";

    porcentaje.textContent = "100%";

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* REINICIAR EVALUACIÓN */

document.getElementById("btnReiniciar")
    .addEventListener("click", () => {

        iniciarEvaluacion();

        document.getElementById("evaluacion")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });


/* INICIAR AL CARGAR LA PÁGINA */

iniciarEvaluacion();