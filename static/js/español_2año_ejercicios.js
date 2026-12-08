const bancoPreguntas = [

    {
        tema: "Comprensión lectora",
        pregunta: "¿Cuál es el propósito principal de la comprensión lectora?",
        opciones: [
            "Leer rápidamente sin detenerse",
            "Entender e interpretar el contenido de un texto",
            "Memorizar todas las palabras",
            "Contar cuántos párrafos tiene un texto"
        ],
        correcta: 1,
        explicacion: "La comprensión lectora permite entender, interpretar y analizar las ideas de un texto."
    },

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué es una idea principal?",
        opciones: [
            "Un ejemplo secundario",
            "La información más importante del texto",
            "Una palabra desconocida",
            "La última oración del texto"
        ],
        correcta: 1,
        explicacion: "La idea principal expresa el mensaje central que el autor desea comunicar."
    },

    {
        tema: "Géneros literarios",
        pregunta: "¿A qué género pertenece una novela?",
        opciones: [
            "Lírico",
            "Dramático",
            "Narrativo",
            "Periodístico"
        ],
        correcta: 2,
        explicacion: "La novela pertenece al género narrativo porque cuenta una historia mediante personajes y acontecimientos."
    },

    {
        tema: "Géneros literarios",
        pregunta: "¿Qué recurso literario consiste en comparar dos elementos usando palabras como 'parece' o 'como'?",
        opciones: [
            "Metáfora",
            "Símil",
            "Hipérbole",
            "Personificación"
        ],
        correcta: 1,
        explicacion: "El símil establece una comparación explícita entre dos elementos."
    },

    {
        tema: "Diversidad lingüística",
        pregunta: "¿Qué es una variante lingüística?",
        opciones: [
            "Una forma diferente de utilizar una lengua",
            "Un error al escribir",
            "Una lengua inventada",
            "Una regla de puntuación"
        ],
        correcta: 0,
        explicacion: "Las variantes lingüísticas son formas de hablar que cambian según la región, el grupo social o la situación."
    },

    {
        tema: "Diversidad lingüística",
        pregunta: "¿Por qué es importante respetar las lenguas indígenas?",
        opciones: [
            "Porque todas deben hablarse igual",
            "Porque forman parte de la diversidad cultural",
            "Porque sustituyen al español",
            "Porque solamente se utilizan en la escuela"
        ],
        correcta: 1,
        explicacion: "Las lenguas indígenas conservan conocimientos, tradiciones e identidad cultural."
    },

    {
        tema: "Gramática y sintaxis",
        pregunta: "¿Cuál es la función principal del verbo en una oración?",
        opciones: [
            "Nombrar personas",
            "Expresar acciones, estados o procesos",
            "Describir únicamente objetos",
            "Unir dos párrafos"
        ],
        correcta: 1,
        explicacion: "El verbo expresa lo que hace el sujeto, su estado o un proceso."
    },

    {
        tema: "Gramática y sintaxis",
        pregunta: "En la oración 'María estudia español', ¿cuál es el sujeto?",
        opciones: [
            "Estudia",
            "Español",
            "María",
            "Estudia español"
        ],
        correcta: 2,
        explicacion: "María es el sujeto porque realiza la acción expresada por el verbo."
    },

    {
        tema: "Ortografía",
        pregunta: "¿Cuál de las siguientes palabras está escrita correctamente?",
        opciones: [
            "Havía",
            "Había",
            "Avía",
            "Abía"
        ],
        correcta: 1,
        explicacion: "La forma correcta es 'había', escrita con h inicial y b."
    },

    {
        tema: "Ortografía",
        pregunta: "¿Qué signo se utiliza para cerrar una pregunta directa?",
        opciones: [
            "Punto",
            "Coma",
            "Signo de interrogación",
            "Punto y coma"
        ],
        correcta: 2,
        explicacion: "En español, las preguntas directas llevan signos de interrogación de apertura y cierre: ¿?"
    },

    {
        tema: "Argumentación",
        pregunta: "¿Qué es un argumento?",
        opciones: [
            "Una razón que apoya una opinión",
            "Una palabra difícil",
            "Una descripción de un personaje",
            "Un título llamativo"
        ],
        correcta: 0,
        explicacion: "Un argumento presenta razones o evidencias para defender una postura."
    },

    {
        tema: "Argumentación",
        pregunta: "¿Qué debe hacer una persona durante un debate?",
        opciones: [
            "Interrumpir constantemente",
            "Imponer sus ideas",
            "Escuchar y defender sus ideas con razones",
            "Evitar responder preguntas"
        ],
        correcta: 2,
        explicacion: "Un debate requiere escuchar distintas posturas y expresar argumentos con respeto."
    },

    {
        tema: "Textos expositivos",
        pregunta: "¿Cuál es el objetivo de un texto expositivo?",
        opciones: [
            "Informar y explicar un tema",
            "Contar una historia fantástica",
            "Expresar solamente sentimientos",
            "Dar instrucciones para jugar"
        ],
        correcta: 0,
        explicacion: "Los textos expositivos presentan información para explicar un tema de manera clara."
    },

    {
        tema: "Textos periodísticos",
        pregunta: "¿Qué característica debe tener una noticia informativa?",
        opciones: [
            "Presentar hechos de manera clara",
            "Inventar acontecimientos",
            "Contener únicamente opiniones",
            "Evitar mencionar lo sucedido"
        ],
        correcta: 0,
        explicacion: "Una noticia informa sobre acontecimientos y debe procurar presentar los hechos con claridad y veracidad."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué se recomienda hacer antes de escribir un texto?",
        opciones: [
            "Publicarlo inmediatamente",
            "Planear las ideas y organizar la información",
            "Eliminar el título",
            "Escribir sin conocer el tema"
        ],
        correcta: 1,
        explicacion: "La planeación permite ordenar las ideas y definir el propósito del texto."
    },

    {
        tema: "Redacción",
        pregunta: "¿Para qué sirve revisar un texto después de escribirlo?",
        opciones: [
            "Para hacerlo más largo sin motivo",
            "Para identificar y corregir errores",
            "Para cambiar todas las palabras",
            "Para eliminar las ideas principales"
        ],
        correcta: 1,
        explicacion: "La revisión ayuda a mejorar la ortografía, la coherencia y la claridad."
    },

    {
        tema: "Comunicación oral",
        pregunta: "¿Qué elemento ayuda a realizar una exposición clara?",
        opciones: [
            "Hablar sin organizar las ideas",
            "Leer sin comprender",
            "Organizar el tema y hablar con claridad",
            "Evitar mirar al público"
        ],
        correcta: 2,
        explicacion: "Una exposición clara necesita organización, dominio del tema y una expresión comprensible."
    },

    {
        tema: "Comunicación oral",
        pregunta: "¿Qué es la comunicación no verbal?",
        opciones: [
            "La comunicación mediante gestos y expresiones",
            "La escritura de un ensayo",
            "El uso de reglas ortográficas",
            "La lectura silenciosa"
        ],
        correcta: 0,
        explicacion: "La comunicación no verbal transmite mensajes mediante gestos, posturas y expresiones."
    },

    {
        tema: "Fuentes de información",
        pregunta: "¿Qué característica debe tener una fuente confiable?",
        opciones: [
            "No mencionar a sus autores",
            "Presentar información verificable y respaldada",
            "Tener muchos colores",
            "No mostrar fechas ni referencias"
        ],
        correcta: 1,
        explicacion: "Una fuente confiable ofrece información que puede comprobarse y cuenta con respaldo identificable."
    },

    {
        tema: "Fuentes de información",
        pregunta: "¿Para qué sirven las citas en un trabajo escolar?",
        opciones: [
            "Para reconocer las ideas de otras personas",
            "Para decorar las páginas",
            "Para evitar investigar",
            "Para sustituir las conclusiones"
        ],
        correcta: 0,
        explicacion: "Las citas reconocen las fuentes consultadas y ayudan a evitar presentar ideas ajenas como propias."
    }

];
// =====================================
// CONFIGURACIÓN DE LA PRÁCTICA
// =====================================

let preguntasPractica = [];
let indiceActual = 0;
let aciertos = 0;
let respuestaSeleccionada = null;
let respuestaComprobada = false;

const TOTAL_PREGUNTAS = 10;

// =====================================
// ELEMENTOS HTML
// =====================================

const numeroPregunta = document.getElementById("numeroPregunta");
const marcador = document.getElementById("marcador");
const barraProgreso = document.getElementById("barraProgreso");

const temaPregunta = document.getElementById("temaPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const opcionesPregunta = document.getElementById("opcionesPregunta");

const retroalimentacion = document.getElementById("retroalimentacion");

const btnComprobar = document.getElementById("btnComprobar");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnReiniciar = document.getElementById("btnReiniciar");

const contenedorEjercicio = document.getElementById("contenedorEjercicio");
const pantallaResultado = document.getElementById("pantallaResultado");

const puntuacionFinal = document.getElementById("puntuacionFinal");
const mensajeResultado = document.getElementById("mensajeResultado");
const detalleResultado = document.getElementById("detalleResultado");

// =====================================
// MEZCLAR PREGUNTAS
// =====================================

function mezclar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;
}

// =====================================
// INICIAR UNA NUEVA PRÁCTICA
// =====================================

function iniciarPractica() {

    preguntasPractica = mezclar(bancoPreguntas)
        .slice(0, TOTAL_PREGUNTAS);

    indiceActual = 0;
    aciertos = 0;

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    contenedorEjercicio.style.display = "block";
    pantallaResultado.classList.remove("visible");

    mostrarPregunta();

}

// =====================================
// MOSTRAR PREGUNTA
// =====================================

function mostrarPregunta() {

    const pregunta = preguntasPractica[indiceActual];

    numeroPregunta.textContent =
        `Pregunta ${indiceActual + 1} de ${TOTAL_PREGUNTAS}`;

    marcador.textContent = `Aciertos: ${aciertos}`;

    const porcentaje =
        (indiceActual / TOTAL_PREGUNTAS) * 100;

    barraProgreso.style.width = porcentaje + "%";

    temaPregunta.textContent = pregunta.tema.toUpperCase();

    textoPregunta.textContent = pregunta.pregunta;

    opcionesPregunta.innerHTML = "";

    retroalimentacion.textContent = "";
    retroalimentacion.className = "retroalimentacion";

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    btnComprobar.disabled = false;
    btnSiguiente.disabled = true;

    pregunta.opciones.forEach((opcion, indice) => {

        const etiqueta = document.createElement("label");

        etiqueta.className = "opcion";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "respuesta";
        radio.value = indice;

        const texto = document.createElement("span");

        texto.textContent = opcion;

        etiqueta.appendChild(radio);
        etiqueta.appendChild(texto);

        etiqueta.addEventListener("click", () => {

            if (respuestaComprobada) return;

            respuestaSeleccionada = indice;

            document.querySelectorAll(".opcion").forEach(elemento => {
                elemento.classList.remove("seleccionada");
            });

            etiqueta.classList.add("seleccionada");

        });

        opcionesPregunta.appendChild(etiqueta);

    });

}

// =====================================
// COMPROBAR RESPUESTA
// =====================================

function comprobarRespuesta() {

    if (respuestaSeleccionada === null) {

        retroalimentacion.textContent =
            "Selecciona una respuesta antes de continuar.";

        retroalimentacion.className =
            "retroalimentacion visible mal";

        return;

    }

    if (respuestaComprobada) return;

    respuestaComprobada = true;

    const pregunta = preguntasPractica[indiceActual];

    const opciones = document.querySelectorAll(".opcion");

    const esCorrecta =
        respuestaSeleccionada === pregunta.correcta;

    if (esCorrecta) {

        aciertos++;

        retroalimentacion.textContent =
            "¡Correcto! " + pregunta.explicacion;

        retroalimentacion.className =
            "retroalimentacion visible bien";

    } else {

        retroalimentacion.textContent =
            "Respuesta incorrecta. La respuesta correcta es: " +
            pregunta.opciones[pregunta.correcta] +
            ". " + pregunta.explicacion;

        retroalimentacion.className =
            "retroalimentacion visible mal";

    }

    opciones.forEach((opcion, indice) => {

        opcion.querySelector("input").disabled = true;

        if (indice === pregunta.correcta) {
            opcion.classList.add("correcta");
        }

        if (
            indice === respuestaSeleccionada &&
            !esCorrecta
        ) {
            opcion.classList.add("incorrecta");
        }

    });

    marcador.textContent = `Aciertos: ${aciertos}`;

    btnComprobar.disabled = true;
    btnSiguiente.disabled = false;

    if (indiceActual === TOTAL_PREGUNTAS - 1) {
        btnSiguiente.textContent = "Ver resultado";
    } else {
        btnSiguiente.textContent = "Siguiente pregunta";
    }

}

// =====================================
// SIGUIENTE PREGUNTA
// =====================================

function siguientePregunta() {

    if (!respuestaComprobada) return;

    indiceActual++;

    if (indiceActual < TOTAL_PREGUNTAS) {

        mostrarPregunta();

    } else {

        mostrarResultado();

    }

}

// =====================================
// MOSTRAR RESULTADO FINAL
// =====================================

function mostrarResultado() {

    contenedorEjercicio.style.display = "none";

    pantallaResultado.classList.add("visible");

    barraProgreso.style.width = "100%";

    puntuacionFinal.textContent =
        `${aciertos} / ${TOTAL_PREGUNTAS}`;

    const porcentaje =
        (aciertos / TOTAL_PREGUNTAS) * 100;

    if (porcentaje >= 90) {

        mensajeResultado.textContent =
            "¡Excelente trabajo! Demostraste un gran dominio de los temas.";

    } else if (porcentaje >= 70) {

        mensajeResultado.textContent =
            "¡Muy bien! Tienes buenos conocimientos. Sigue practicando.";

    } else if (porcentaje >= 50) {

        mensajeResultado.textContent =
            "Vas por buen camino. Repasa los temas en los que tuviste dificultades.";

    } else {

        mensajeResultado.textContent =
            "Esta práctica te ayudará a identificar qué temas necesitas reforzar. ¡No te rindas!";

    }

    detalleResultado.textContent =
        `Respondiste correctamente ${aciertos} de ${TOTAL_PREGUNTAS} preguntas. Tu resultado fue del ${porcentaje}%.`;

}

// =====================================
// EVENTOS DE LOS BOTONES
// =====================================

btnComprobar.addEventListener(
    "click",
    comprobarRespuesta
);

btnSiguiente.addEventListener(
    "click",
    siguientePregunta
);

btnReiniciar.addEventListener(
    "click",
    iniciarPractica
);

// =====================================
// INICIAR AL CARGAR LA PÁGINA
// =====================================

iniciarPractica();