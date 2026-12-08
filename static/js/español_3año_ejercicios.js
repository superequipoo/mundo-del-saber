const bancoPreguntas = [

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué significa realizar un análisis crítico de un texto?",
        opciones: [
            "Leerlo sin detenerse",
            "Evaluar sus ideas, argumentos e información",
            "Copiar todas sus oraciones",
            "Contar sus palabras"
        ],
        correcta: 1,
        explicacion: "El análisis crítico permite evaluar la información, identificar argumentos y construir una opinión razonada."
    },

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué es una inferencia al leer?",
        opciones: [
            "Una conclusión obtenida a partir de pistas del texto",
            "Una palabra escrita incorrectamente",
            "El título de una lectura",
            "Una copia del primer párrafo"
        ],
        correcta: 0,
        explicacion: "Inferir significa deducir información que no aparece expresada directamente, utilizando pistas y conocimientos previos."
    },

    {
        tema: "Literatura",
        pregunta: "¿Cuál es una característica del Realismo literario?",
        opciones: [
            "Presentar situaciones y personajes de manera cercana a la realidad",
            "Utilizar únicamente criaturas fantásticas",
            "Evitar describir la sociedad",
            "Escribir solamente poemas"
        ],
        correcta: 0,
        explicacion: "El Realismo busca representar la vida cotidiana y los problemas sociales de manera detallada."
    },

    {
        tema: "Literatura",
        pregunta: "¿Qué recurso literario aparece en la expresión 'Las estrellas bailaban en el cielo'?",
        opciones: [
            "Hipérbole",
            "Personificación",
            "Símil",
            "Anáfora"
        ],
        correcta: 1,
        explicacion: "La personificación atribuye características o acciones humanas a elementos que no son personas."
    },

    {
        tema: "Diversidad lingüística",
        pregunta: "¿Qué relación existe entre lengua e identidad cultural?",
        opciones: [
            "La lengua permite transmitir tradiciones y conocimientos",
            "La lengua no tiene relación con la cultura",
            "Todas las comunidades deben hablar de la misma forma",
            "La cultura depende solamente de la escritura"
        ],
        correcta: 0,
        explicacion: "Las lenguas transmiten historias, conocimientos, costumbres y formas de comprender el mundo."
    },

    {
        tema: "Diversidad lingüística",
        pregunta: "¿Qué actitud debe mantenerse ante las diferentes formas de hablar?",
        opciones: [
            "Rechazarlas",
            "Burlarse de ellas",
            "Respetarlas y reconocer su valor",
            "Considerarlas errores"
        ],
        correcta: 2,
        explicacion: "La diversidad lingüística forma parte de la riqueza cultural y debe respetarse."
    },

    {
        tema: "Gramática y sintaxis",
        pregunta: "En la oración 'Los jóvenes prepararon el proyecto', ¿cuál es el predicado?",
        opciones: [
            "Los jóvenes",
            "Prepararon el proyecto",
            "El proyecto",
            "Jóvenes prepararon"
        ],
        correcta: 1,
        explicacion: "El predicado expresa lo que se dice del sujeto. En este caso, es 'prepararon el proyecto'."
    },

    {
        tema: "Gramática y sintaxis",
        pregunta: "¿Qué función cumple un adjetivo?",
        opciones: [
            "Expresar una acción",
            "Unir párrafos",
            "Describir o indicar características de un sustantivo",
            "Sustituir siempre al verbo"
        ],
        correcta: 2,
        explicacion: "El adjetivo acompaña al sustantivo y expresa una característica o cualidad."
    },

    {
        tema: "Ortografía",
        pregunta: "¿Cuál de las siguientes palabras es esdrújula?",
        opciones: [
            "Canción",
            "Pared",
            "Teléfono",
            "Café"
        ],
        correcta: 2,
        explicacion: "Teléfono es esdrújula porque su sílaba tónica es la antepenúltima. Todas las esdrújulas llevan tilde."
    },

    {
        tema: "Ortografía",
        pregunta: "¿Qué función tiene el punto y coma?",
        opciones: [
            "Separar elementos relacionados en una oración compleja",
            "Indicar siempre una pregunta",
            "Finalizar obligatoriamente un texto",
            "Sustituir todas las comas"
        ],
        correcta: 0,
        explicacion: "El punto y coma separa partes de una oración que tienen relación entre sí y que pueden ser extensas."
    },

    {
        tema: "Argumentación",
        pregunta: "¿Qué elemento fortalece un argumento?",
        opciones: [
            "Una evidencia verificable",
            "Un insulto",
            "Una afirmación sin explicación",
            "Una contradicción"
        ],
        correcta: 0,
        explicacion: "Las evidencias, los datos y los ejemplos ayudan a respaldar una postura."
    },

    {
        tema: "Argumentación",
        pregunta: "¿Qué es un contraargumento?",
        opciones: [
            "Una repetición del título",
            "Una postura o razón que cuestiona otro argumento",
            "Una conclusión sin relación",
            "Una descripción de un lugar"
        ],
        correcta: 1,
        explicacion: "El contraargumento presenta una idea diferente o una objeción frente a una postura."
    },

    {
        tema: "Textos periodísticos",
        pregunta: "¿Cuál es la finalidad principal de una noticia?",
        opciones: [
            "Informar sobre un acontecimiento",
            "Contar una historia imaginaria",
            "Expresar sentimientos personales únicamente",
            "Enseñar reglas gramaticales"
        ],
        correcta: 0,
        explicacion: "La noticia comunica hechos de interés y procura responder qué ocurrió, quién participó, cuándo y dónde."
    },

    {
        tema: "Textos periodísticos",
        pregunta: "¿Qué distingue a un artículo de opinión?",
        opciones: [
            "Presenta una postura personal sobre un tema",
            "Contiene solamente fechas",
            "No expresa ideas",
            "Siempre es una obra de ficción"
        ],
        correcta: 0,
        explicacion: "El artículo de opinión expone la postura de su autor y puede apoyarla mediante argumentos."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué es la coherencia textual?",
        opciones: [
            "La relación lógica entre las ideas de un texto",
            "La repetición de una misma palabra",
            "El uso de letras mayúsculas",
            "La cantidad de páginas"
        ],
        correcta: 0,
        explicacion: "La coherencia permite que las ideas se relacionen y mantengan un sentido general."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué función tienen los conectores textuales?",
        opciones: [
            "Relacionar y organizar ideas",
            "Eliminar los párrafos",
            "Sustituir todos los sustantivos",
            "Cambiar el tema sin explicación"
        ],
        correcta: 0,
        explicacion: "Los conectores, como además, sin embargo y finalmente, ayudan a enlazar las ideas."
    },

    {
        tema: "Comunicación oral",
        pregunta: "¿Qué debe incluir una exposición bien organizada?",
        opciones: [
            "Introducción, desarrollo y conclusión",
            "Solamente imágenes",
            "Ideas sin orden",
            "Únicamente una conclusión"
        ],
        correcta: 0,
        explicacion: "La introducción presenta el tema, el desarrollo explica la información y la conclusión cierra la exposición."
    },

    {
        tema: "Comunicación oral",
        pregunta: "¿Cuál es un ejemplo de comunicación no verbal?",
        opciones: [
            "Un mensaje escrito",
            "Un gesto con las manos",
            "Un artículo periodístico",
            "Una conversación por escrito"
        ],
        correcta: 1,
        explicacion: "Los gestos, las posturas y las expresiones faciales transmiten mensajes sin utilizar palabras."
    },

    {
        tema: "Investigación",
        pregunta: "¿Qué permite identificar una referencia bibliográfica?",
        opciones: [
            "La fuente de donde se obtuvo información",
            "El número de palabras de un texto",
            "La opinión del lector",
            "El color de una portada"
        ],
        correcta: 0,
        explicacion: "Las referencias permiten reconocer y localizar los materiales consultados durante una investigación."
    },

    {
        tema: "Investigación",
        pregunta: "¿Por qué es importante verificar la información de internet?",
        opciones: [
            "Para compartir cualquier publicación",
            "Para evitar consultar otras fuentes",
            "Para comprobar que los datos sean confiables",
            "Para encontrar solamente opiniones"
        ],
        correcta: 2,
        explicacion: "Verificar la información ayuda a detectar errores, datos falsos o contenido sin respaldo."
    }

];
// =====================================
// CONFIGURACIÓN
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
// INICIAR PRÁCTICA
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

    marcador.textContent =
        `Aciertos: ${aciertos}`;

    const porcentaje =
        (indiceActual / TOTAL_PREGUNTAS) * 100;

    barraProgreso.style.width =
        porcentaje + "%";

    temaPregunta.textContent =
        pregunta.tema.toUpperCase();

    textoPregunta.textContent =
        pregunta.pregunta;

    opcionesPregunta.innerHTML = "";

    retroalimentacion.textContent = "";

    retroalimentacion.className =
        "retroalimentacion";

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    btnComprobar.disabled = false;
    btnSiguiente.disabled = true;

    btnSiguiente.textContent =
        indiceActual === TOTAL_PREGUNTAS - 1
        ? "Ver resultado"
        : "Siguiente pregunta";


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

            document.querySelectorAll(".opcion")
                .forEach(elemento => {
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

    const pregunta =
        preguntasPractica[indiceActual];

    const opciones =
        document.querySelectorAll(".opcion");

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


    marcador.textContent =
        `Aciertos: ${aciertos}`;

    btnComprobar.disabled = true;
    btnSiguiente.disabled = false;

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
// RESULTADO FINAL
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
            "¡Excelente! Tienes un gran dominio de los temas de Español.";

    } else if (porcentaje >= 70) {

        mensajeResultado.textContent =
            "¡Muy bien! Has demostrado buenos conocimientos. Continúa practicando.";

    } else if (porcentaje >= 50) {

        mensajeResultado.textContent =
            "Buen esfuerzo. Repasa los temas y sigue fortaleciendo tus conocimientos.";

    } else {

        mensajeResultado.textContent =
            "Sigue aprendiendo. Puedes consultar la información y volver a intentarlo.";

    }


    detalleResultado.textContent =
        `Obtuviste ${aciertos} respuestas correctas de ${TOTAL_PREGUNTAS}. Tu resultado fue de ${porcentaje}%.`;

}


// =====================================
// EVENTOS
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
// INICIAR AL CARGAR
// =====================================

iniciarPractica();