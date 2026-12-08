const bancoPreguntas = [

    {
        tema: "Reseña crítica",
        pregunta: "¿Cuál es el propósito principal de una reseña crítica?",
        opciones: [
            "Contar una historia ficticia",
            "Analizar una obra y expresar una opinión razonada",
            "Presentar únicamente una lista de personajes",
            "Copiar el contenido completo de una obra"
        ],
        correcta: 1,
        explicacion: "La reseña crítica analiza una obra y presenta una valoración acompañada de razones."
    },

    {
        tema: "Reseña crítica",
        pregunta: "¿Qué se presenta principalmente en la conclusión de una reseña?",
        opciones: [
            "Una valoración final de la obra",
            "El nombre de todos los lectores",
            "Una lista de preguntas sin responder",
            "La biografía completa del autor"
        ],
        correcta: 0,
        explicacion: "La conclusión reúne la valoración final y puede incluir una recomendación."
    },

    {
        tema: "Géneros periodísticos",
        pregunta: "¿Qué género periodístico informa sobre un acontecimiento reciente?",
        opciones: [
            "Poema",
            "Cuento",
            "Noticia",
            "Novela"
        ],
        correcta: 2,
        explicacion: "La noticia comunica acontecimientos recientes de interés público."
    },

    {
        tema: "Géneros periodísticos",
        pregunta: "¿Cuál es la característica principal de un reportaje?",
        opciones: [
            "Desarrolla un tema mediante investigación profunda",
            "Siempre contiene personajes fantásticos",
            "Solo utiliza opiniones personales",
            "No presenta información verificable"
        ],
        correcta: 0,
        explicacion: "El reportaje investiga un tema y puede incluir datos, testimonios y diferentes fuentes."
    },

    {
        tema: "Géneros periodísticos",
        pregunta: "¿Qué distingue a una entrevista?",
        opciones: [
            "La ausencia de comunicación",
            "El uso de preguntas y respuestas",
            "La narración de hechos imaginarios",
            "La escritura exclusiva de poemas"
        ],
        correcta: 1,
        explicacion: "La entrevista obtiene información mediante preguntas dirigidas a una persona."
    },

    {
        tema: "El discurso",
        pregunta: "¿Qué función cumple el emisor en un discurso?",
        opciones: [
            "Recibir el mensaje",
            "Transmitir el mensaje",
            "Eliminar el contexto",
            "Cambiar el tema constantemente"
        ],
        correcta: 1,
        explicacion: "El emisor es quien comunica o transmite el mensaje."
    },

    {
        tema: "El discurso",
        pregunta: "¿Cuáles son las partes principales de un discurso?",
        opciones: [
            "Título, índice y bibliografía",
            "Inicio, desarrollo y cierre",
            "Personajes, conflicto y final",
            "Pregunta, respuesta y dibujo"
        ],
        correcta: 1,
        explicacion: "Un discurso suele organizarse en inicio, desarrollo y cierre."
    },

    {
        tema: "El discurso",
        pregunta: "¿Qué se busca principalmente durante el desarrollo de un discurso?",
        opciones: [
            "Explicar las ideas principales",
            "Despedirse del público",
            "Evitar presentar información",
            "Cambiar el propósito del mensaje"
        ],
        correcta: 0,
        explicacion: "En el desarrollo se explican las ideas y se presentan argumentos o ejemplos."
    },

    {
        tema: "Debate",
        pregunta: "¿Qué es un debate?",
        opciones: [
            "Una actividad para intercambiar posturas y argumentos",
            "Una actividad donde solo habla una persona",
            "Una narración de acontecimientos ficticios",
            "Una lista de palabras desconocidas"
        ],
        correcta: 0,
        explicacion: "El debate permite discutir un tema mediante diferentes posturas y argumentos."
    },

    {
        tema: "Debate",
        pregunta: "¿Cuál es la función del moderador?",
        opciones: [
            "Elegir todas las opiniones",
            "Impedir que alguien participe",
            "Organizar los turnos y mantener el orden",
            "Responder todas las preguntas"
        ],
        correcta: 2,
        explicacion: "El moderador organiza las participaciones y procura que se respeten las reglas."
    },

    {
        tema: "Debate",
        pregunta: "¿Qué debe contener un argumento sólido?",
        opciones: [
            "Insultos y burlas",
            "Una afirmación respaldada por razones o evidencias",
            "Información inventada",
            "Una opinión sin explicación"
        ],
        correcta: 1,
        explicacion: "Un argumento debe apoyarse en razones, ejemplos o evidencias pertinentes."
    },

    {
        tema: "Contenidos digitales",
        pregunta: "¿Qué es una infografía?",
        opciones: [
            "Un texto sin organización",
            "Una presentación que combina información y recursos visuales",
            "Una conversación telefónica",
            "Una novela de ficción"
        ],
        correcta: 1,
        explicacion: "La infografía organiza información mediante textos, imágenes, símbolos y datos."
    },

    {
        tema: "Contenidos digitales",
        pregunta: "¿Qué es un podcast?",
        opciones: [
            "Un contenido de audio sobre uno o varios temas",
            "Un documento exclusivamente impreso",
            "Una imagen sin información",
            "Un anuncio colocado en una pared"
        ],
        correcta: 0,
        explicacion: "Un podcast es un contenido de audio que puede incluir entrevistas, conversaciones o explicaciones."
    },

    {
        tema: "Recursos literarios",
        pregunta: "¿Qué recurso literario aparece en la expresión 'Tus ojos son dos estrellas'?",
        opciones: [
            "Hipérbole",
            "Metáfora",
            "Entrevista",
            "Noticia"
        ],
        correcta: 1,
        explicacion: "La metáfora relaciona dos elementos sin utilizar una comparación directa."
    },

    {
        tema: "Recursos literarios",
        pregunta: "¿Qué recurso se utiliza en 'El viento cantaba durante la noche'?",
        opciones: [
            "Personificación",
            "Noticia",
            "Argumentación",
            "Entrevista"
        ],
        correcta: 0,
        explicacion: "La personificación atribuye una acción humana, cantar, a un elemento de la naturaleza."
    }

];


let preguntasActuales = [];
let indiceActual = 0;
let respuestasCorrectas = 0;
let respuestaSeleccionada = null;
let respondida = false;


/* ELEMENTOS HTML */

const iniciar = document.getElementById("iniciar");
const evaluacion = document.getElementById("evaluacion");
const instrucciones = document.querySelector(".instrucciones");

const numeroPregunta = document.getElementById("numeroPregunta");
const porcentaje = document.getElementById("porcentaje");
const barraProgreso = document.getElementById("barraProgreso");

const tema = document.getElementById("tema");
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");

const comprobar = document.getElementById("comprobar");
const siguiente = document.getElementById("siguiente");

const retroalimentacion = document.getElementById("retroalimentacion");

const resultado = document.getElementById("resultado");
const calificacion = document.getElementById("calificacion");
const mensajeResultado = document.getElementById("mensajeResultado");
const detalleResultado = document.getElementById("detalleResultado");

const reiniciar = document.getElementById("reiniciar");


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

function comenzarEvaluacion() {

    preguntasActuales = mezclar(bancoPreguntas).slice(0, 10);

    indiceActual = 0;
    respuestasCorrectas = 0;

    instrucciones.hidden = true;
    resultado.hidden = true;
    evaluacion.hidden = false;

    mostrarPregunta();

}


/* MOSTRAR PREGUNTA */

function mostrarPregunta() {

    const actual = preguntasActuales[indiceActual];

    respuestaSeleccionada = null;
    respondida = false;

    const numero = indiceActual + 1;
    const porcentajeActual = numero * 10;

    numeroPregunta.textContent = `Pregunta ${numero} de 10`;
    porcentaje.textContent = `${porcentajeActual}%`;

    barraProgreso.style.width = `${porcentajeActual}%`;

    tema.textContent = actual.tema;
    pregunta.textContent = actual.pregunta;

    opciones.innerHTML = "";

    retroalimentacion.className = "retroalimentacion";
    retroalimentacion.textContent = "";

    comprobar.hidden = false;
    comprobar.disabled = true;

    siguiente.hidden = true;

    actual.opciones.forEach((texto, indice) => {

        const etiqueta = document.createElement("label");

        etiqueta.className = "opcion";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "respuesta";
        radio.value = indice;

        const contenido = document.createElement("span");

        contenido.textContent = texto;

        radio.addEventListener("change", () => {

            if (respondida) return;

            respuestaSeleccionada = indice;

            document.querySelectorAll(".opcion").forEach(opcion => {
                opcion.classList.remove("seleccionada");
            });

            etiqueta.classList.add("seleccionada");

            comprobar.disabled = false;

        });

        etiqueta.appendChild(radio);
        etiqueta.appendChild(contenido);

        opciones.appendChild(etiqueta);

    });

}


/* COMPROBAR RESPUESTA */

function comprobarRespuesta() {

    if (respuestaSeleccionada === null || respondida) {
        return;
    }

    respondida = true;

    const actual = preguntasActuales[indiceActual];

    const opcionesHTML = document.querySelectorAll(".opcion");

    const esCorrecta = respuestaSeleccionada === actual.correcta;

    if (esCorrecta) {

        respuestasCorrectas++;

        retroalimentacion.textContent =
            "¡Correcto! " + actual.explicacion;

        retroalimentacion.className =
            "retroalimentacion visible correcto";

    } else {

        retroalimentacion.textContent =
            "Respuesta incorrecta. " +
            "La opción correcta es: " +
            actual.opciones[actual.correcta] +
            ". " + actual.explicacion;

        retroalimentacion.className =
            "retroalimentacion visible incorrecto";

    }

    opcionesHTML.forEach((opcion, indice) => {

        opcion.querySelector("input").disabled = true;

        if (indice === actual.correcta) {
            opcion.classList.add("correcta");
        }

        if (
            indice === respuestaSeleccionada &&
            !esCorrecta
        ) {
            opcion.classList.add("incorrecta");
        }

    });

    comprobar.hidden = true;
    siguiente.hidden = false;

    if (indiceActual === 9) {
        siguiente.textContent = "Ver resultados";
    } else {
        siguiente.textContent = "Siguiente pregunta";
    }

}


/* SIGUIENTE PREGUNTA */

function avanzarPregunta() {

    indiceActual++;

    if (indiceActual < preguntasActuales.length) {

        mostrarPregunta();

    } else {

        mostrarResultado();

    }

}


/* RESULTADO FINAL */

function mostrarResultado() {

    evaluacion.hidden = true;
    resultado.hidden = false;

    const nota = respuestasCorrectas * 10;

    calificacion.textContent = nota;

    detalleResultado.textContent =
        `Respondiste correctamente ${respuestasCorrectas} de 10 preguntas.`;

    if (nota === 100) {

        mensajeResultado.textContent =
            "¡Excelente dominio de los temas!";

    } else if (nota >= 80) {

        mensajeResultado.textContent =
            "¡Muy buen trabajo!";

    } else if (nota >= 60) {

        mensajeResultado.textContent =
            "¡Vas por buen camino!";

    } else {

        mensajeResultado.textContent =
            "Sigue practicando, puedes mejorar.";

    }

}


/* REINICIAR */

function reiniciarEvaluacion() {

    resultado.hidden = true;
    instrucciones.hidden = false;
    evaluacion.hidden = true;

}


/* EVENTOS */

iniciar.addEventListener("click", comenzarEvaluacion);

comprobar.addEventListener("click", comprobarRespuesta);

siguiente.addEventListener("click", avanzarPregunta);

reiniciar.addEventListener("click", reiniciarEvaluacion);