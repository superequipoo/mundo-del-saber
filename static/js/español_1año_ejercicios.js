/* =====================================
   ESPAÑOL 1° · EJERCICIOS
   MUNDO DEL SABER
   ===================================== */

const bancoPreguntas = [

    // TEMA 1: COMUNICACIÓN

    {
        tema: "Lenguaje y comunicación",
        pregunta: "¿Cuál es la función principal del lenguaje?",
        opciones: [
            "Decorar los textos",
            "Comunicar ideas y sentimientos",
            "Evitar las conversaciones",
            "Crear únicamente historias"
        ],
        correcta: 1,
        explicacion: "El lenguaje permite expresar pensamientos, necesidades, sentimientos e información."
    },

    {
        tema: "Lenguaje y comunicación",
        pregunta: "¿Quién es el receptor en un proceso comunicativo?",
        opciones: [
            "Quien recibe el mensaje",
            "Quien escribe un libro",
            "El medio de comunicación",
            "El lugar donde ocurre"
        ],
        correcta: 0,
        explicacion: "El receptor es la persona que recibe e interpreta el mensaje."
    },

    {
        tema: "Lenguaje y comunicación",
        pregunta: "¿Cuál es un ejemplo de comunicación no verbal?",
        opciones: [
            "Escribir una carta",
            "Leer un periódico",
            "Asentir con la cabeza",
            "Enviar un correo"
        ],
        correcta: 2,
        explicacion: "Los gestos y movimientos corporales comunican información sin utilizar palabras."
    },

    // TEMA 2: LECTURA

    {
        tema: "Lectura y comprensión",
        pregunta: "¿Qué se busca principalmente al realizar una lectura crítica?",
        opciones: [
            "Leer lo más rápido posible",
            "Memorizar todas las palabras",
            "Analizar y valorar la información",
            "Contar las páginas del texto"
        ],
        correcta: 2,
        explicacion: "La lectura crítica permite analizar argumentos, reconocer ideas y formar opiniones."
    },

    {
        tema: "Lectura y comprensión",
        pregunta: "¿Qué se recomienda hacer antes de leer un texto?",
        opciones: [
            "Observar el título y anticipar el contenido",
            "Escribir una conclusión",
            "Ignorar las imágenes",
            "Memorizar el final"
        ],
        correcta: 0,
        explicacion: "Observar el título y otros elementos ayuda a anticipar el contenido."
    },

    {
        tema: "Lectura y comprensión",
        pregunta: "¿Qué es la idea principal de un texto?",
        opciones: [
            "Una palabra desconocida",
            "El asunto más importante que desarrolla",
            "La última oración",
            "El nombre del autor"
        ],
        correcta: 1,
        explicacion: "La idea principal expresa el contenido central del texto."
    },

    // TEMA 3: LITERATURA

    {
        tema: "Géneros literarios",
        pregunta: "¿Qué género literario expresa sentimientos y emociones?",
        opciones: [
            "Dramático",
            "Informativo",
            "Lírico",
            "Instructivo"
        ],
        correcta: 2,
        explicacion: "El género lírico se caracteriza por expresar emociones y pensamientos."
    },

    {
        tema: "Géneros literarios",
        pregunta: "¿Qué elemento cuenta los acontecimientos de una narración?",
        opciones: [
            "El narrador",
            "El escenario",
            "El título",
            "El lector"
        ],
        correcta: 0,
        explicacion: "El narrador es la voz que relata los acontecimientos de una historia."
    },

    {
        tema: "Géneros literarios",
        pregunta: "¿En qué parte de una narración aparece la solución del conflicto?",
        opciones: [
            "Introducción",
            "Desarrollo",
            "Desenlace",
            "Título"
        ],
        correcta: 2,
        explicacion: "El desenlace presenta el cierre de la historia y la resolución del conflicto."
    },

    // TEMA 4: TIPOS DE TEXTO

    {
        tema: "Tipos de texto",
        pregunta: "¿Qué tipo de texto explica un tema de manera objetiva?",
        opciones: [
            "Narrativo",
            "Expositivo",
            "Poético",
            "Dramático"
        ],
        correcta: 1,
        explicacion: "El texto expositivo presenta información para explicar un tema."
    },

    {
        tema: "Tipos de texto",
        pregunta: "Una receta de cocina es principalmente un texto...",
        opciones: [
            "Argumentativo",
            "Narrativo",
            "Instructivo",
            "Lírico"
        ],
        correcta: 2,
        explicacion: "Una receta contiene instrucciones ordenadas para preparar un alimento."
    },

    {
        tema: "Tipos de texto",
        pregunta: "¿Cuál es el propósito de un texto argumentativo?",
        opciones: [
            "Defender una opinión mediante razones",
            "Describir únicamente un paisaje",
            "Contar una historia fantástica",
            "Indicar pasos de una receta"
        ],
        correcta: 0,
        explicacion: "El texto argumentativo presenta razones y evidencias para defender una postura."
    },

    // TEMA 5: VOCABULARIO

    {
        tema: "Vocabulario",
        pregunta: "¿Cuál es un sinónimo de la palabra alegre?",
        opciones: [
            "Enojado",
            "Contento",
            "Cansado",
            "Serio"
        ],
        correcta: 1,
        explicacion: "Alegre y contento tienen significados similares."
    },

    {
        tema: "Vocabulario",
        pregunta: "¿Cuál es el antónimo de abundante?",
        opciones: [
            "Numeroso",
            "Extenso",
            "Escaso",
            "Suficiente"
        ],
        correcta: 2,
        explicacion: "Escaso expresa una cantidad reducida, opuesta a abundante."
    },

    {
        tema: "Vocabulario",
        pregunta: "¿Cuál pareja contiene palabras homófonas?",
        opciones: [
            "Casa y hogar",
            "Hola y ola",
            "Alto y bajo",
            "Grande y enorme"
        ],
        correcta: 1,
        explicacion: "Hola y ola suenan igual, pero tienen escritura y significados diferentes."
    },

    // TEMA 6: DIÁLOGO

    {
        tema: "Diálogo y escucha",
        pregunta: "¿Qué significa practicar la escucha activa?",
        opciones: [
            "Interrumpir constantemente",
            "Ignorar las opiniones",
            "Prestar atención y comprender al hablante",
            "Hablar más fuerte que los demás"
        ],
        correcta: 2,
        explicacion: "La escucha activa requiere atención, comprensión y respeto hacia quien habla."
    },

    {
        tema: "Diálogo y escucha",
        pregunta: "¿Qué acción favorece un diálogo respetuoso?",
        opciones: [
            "Burlarse de otras opiniones",
            "Respetar los turnos para hablar",
            "Cambiar de tema constantemente",
            "Interrumpir a los compañeros"
        ],
        correcta: 1,
        explicacion: "Respetar los turnos permite que todos participen y expresen sus ideas."
    },

    // TEMA 7: GRAMÁTICA

    {
        tema: "Gramática",
        pregunta: "¿Qué categoría gramatical nombra personas, animales y objetos?",
        opciones: [
            "Verbo",
            "Adverbio",
            "Sustantivo",
            "Conjunción"
        ],
        correcta: 2,
        explicacion: "Los sustantivos nombran seres, objetos, lugares, sentimientos e ideas."
    },

    {
        tema: "Gramática",
        pregunta: "En la oración 'María estudia español', ¿cuál es el verbo?",
        opciones: [
            "María",
            "Estudia",
            "Español",
            "La oración completa"
        ],
        correcta: 1,
        explicacion: "Estudia es el verbo porque expresa la acción realizada por María."
    },

    {
        tema: "Gramática",
        pregunta: "¿Qué función cumple el adjetivo?",
        opciones: [
            "Expresar una acción",
            "Unir dos oraciones",
            "Describir al sustantivo",
            "Sustituir siempre al verbo"
        ],
        correcta: 2,
        explicacion: "El adjetivo expresa cualidades o características de un sustantivo."
    },

    // TEMA 8: ORTOGRAFÍA

    {
        tema: "Ortografía",
        pregunta: "¿Cuál de las siguientes palabras es esdrújula?",
        opciones: [
            "Canción",
            "Árbol",
            "Música",
            "Papel"
        ],
        correcta: 2,
        explicacion: "Música tiene la sílaba tónica en la antepenúltima sílaba y lleva tilde."
    },

    {
        tema: "Ortografía",
        pregunta: "¿Qué signo se utiliza para hacer una pregunta directa?",
        opciones: [
            "Comillas",
            "Signos de interrogación",
            "Paréntesis",
            "Guion"
        ],
        correcta: 1,
        explicacion: "En español, las preguntas directas llevan signos de apertura y cierre: ¿?"
    },

    {
        tema: "Ortografía",
        pregunta: "¿Cuál oración utiliza correctamente las mayúsculas?",
        opciones: [
            "mi hermana vive en méxico.",
            "Mi hermana vive en México.",
            "Mi Hermana vive en méxico.",
            "mi Hermana vive en México."
        ],
        correcta: 1,
        explicacion: "La oración inicia con mayúscula y México es un nombre propio."
    },

    // TEMA 9: REDACCIÓN

    {
        tema: "Redacción",
        pregunta: "¿Cuál es la función de la introducción de un texto?",
        opciones: [
            "Presentar el tema",
            "Resolver todos los ejercicios",
            "Despedir al lector",
            "Repetir la conclusión"
        ],
        correcta: 0,
        explicacion: "La introducción presenta el tema y orienta al lector sobre el contenido."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué conector expresa una consecuencia?",
        opciones: [
            "Aunque",
            "Sin embargo",
            "Por lo tanto",
            "Mientras"
        ],
        correcta: 2,
        explicacion: "Por lo tanto introduce una consecuencia derivada de una idea anterior."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué es un párrafo?",
        opciones: [
            "Una sola letra",
            "Un conjunto de oraciones relacionadas",
            "Una lista de títulos",
            "Un signo de puntuación"
        ],
        correcta: 1,
        explicacion: "Un párrafo agrupa oraciones que desarrollan una idea relacionada."
    },

    // TEMA 10: EXPRESIÓN ORAL

    {
        tema: "Expresión oral",
        pregunta: "¿Cuál es una característica de una buena exposición?",
        opciones: [
            "Hablar sin organización",
            "Evitar explicar el tema",
            "Presentar ideas claras y ordenadas",
            "Leer sin comprender"
        ],
        correcta: 2,
        explicacion: "Una exposición debe organizar la información y comunicarla con claridad."
    },

    {
        tema: "Expresión oral",
        pregunta: "¿Cuáles son las partes básicas de una exposición?",
        opciones: [
            "Título, dibujo y firma",
            "Inicio, desarrollo y cierre",
            "Pregunta, respuesta y recreo",
            "Portada, índice y bibliografía"
        ],
        correcta: 1,
        explicacion: "La exposición se organiza en inicio, desarrollo y cierre."
    },

    // TEMA 11: INVESTIGACIÓN

    {
        tema: "Investigación",
        pregunta: "¿Cuál es un ejemplo de fuente primaria?",
        opciones: [
            "Una entrevista original",
            "Un resumen de enciclopedia",
            "Un artículo que analiza otros estudios",
            "Un índice de libros"
        ],
        correcta: 0,
        explicacion: "Una entrevista original ofrece información directa y puede funcionar como fuente primaria."
    },

    {
        tema: "Investigación",
        pregunta: "¿Qué es una paráfrasis?",
        opciones: [
            "Copiar exactamente un texto",
            "Explicar una idea con palabras propias",
            "Eliminar todas las ideas",
            "Cambiar únicamente el título"
        ],
        correcta: 1,
        explicacion: "La paráfrasis expresa el contenido de una fuente con palabras propias y conserva su significado."
    },

    {
        tema: "Investigación",
        pregunta: "¿Por qué es importante citar las fuentes?",
        opciones: [
            "Para hacer más largo el trabajo",
            "Para evitar leer otros textos",
            "Para reconocer la autoría de la información",
            "Para cambiar el contenido original"
        ],
        correcta: 2,
        explicacion: "Las citas reconocen el trabajo de los autores y permiten localizar el origen de la información."
    }

];
/* =====================================
   VARIABLES Y ELEMENTOS
   ===================================== */

const TOTAL_PREGUNTAS = 10;

let preguntasActuales = [];
let respuestasUsuario = [];
let preguntaActual = 0;
let actividadTerminada = false;

const contenidoPregunta =
    document.getElementById("contenido-pregunta");

const numeroPregunta =
    document.getElementById("numero-pregunta");

const contadorRespondidas =
    document.getElementById("contador-respondidas");

const porcentaje =
    document.getElementById("porcentaje");

const progresoBarra =
    document.getElementById("progreso-barra");

const btnComenzar =
    document.getElementById("btn-comenzar");

const btnAnterior =
    document.getElementById("btn-anterior");

const btnSiguiente =
    document.getElementById("btn-siguiente");

const btnReiniciar =
    document.getElementById("btn-reiniciar");

const btnRevisar =
    document.getElementById("btn-revisar");

const mensajeAyuda =
    document.getElementById("mensaje-ayuda");


/* =====================================
   MEZCLAR PREGUNTAS
   ===================================== */

function mezclarPreguntas(lista) {

    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] =
        [copia[j], copia[i]];

    }

    return copia;
}


/* =====================================
   INICIAR ACTIVIDAD
   ===================================== */

function iniciarActividad() {

    preguntasActuales = mezclarPreguntas(
        bancoPreguntas
    ).slice(0, TOTAL_PREGUNTAS);

    respuestasUsuario =
        Array(TOTAL_PREGUNTAS).fill(null);

    preguntaActual = 0;

    actividadTerminada = false;

    document.getElementById("resultados").style.display = "none";

    document.getElementById("revision").style.display = "none";

    document.querySelector(".zona-ejercicios").scrollIntoView({
        behavior: "smooth"
    });

    mostrarPregunta();

}


/* =====================================
   MOSTRAR PREGUNTA
   ===================================== */

function mostrarPregunta() {

    const pregunta =
        preguntasActuales[preguntaActual];

    const respuesta =
        respuestasUsuario[preguntaActual];

    numeroPregunta.textContent =
        `${preguntaActual + 1} / ${TOTAL_PREGUNTAS}`;

    contadorRespondidas.textContent =
        respuestasUsuario.filter(r => r !== null).length;

    const avance =
        (preguntaActual / TOTAL_PREGUNTAS) * 100;

    porcentaje.textContent =
        Math.round(avance) + "%";

    progresoBarra.style.width =
        avance + "%";


    let opcionesHTML = "";

    pregunta.opciones.forEach((opcion, indice) => {

        const letras = ["A", "B", "C", "D"];

        const seleccionada =
            respuesta === indice ? "seleccionada" : "";

        opcionesHTML += `

            <button
                type="button"
                class="opcion ${seleccionada}"
                data-opcion="${indice}">

                <span class="letra-opcion">
                    ${letras[indice]}
                </span>

                ${opcion}

            </button>

        `;

    });


    contenidoPregunta.innerHTML = `

        <span class="categoria-pregunta">
            ${pregunta.tema}
        </span>

        <h3 class="pregunta-titulo">
            ${pregunta.pregunta}
        </h3>

        <div class="opciones">
            ${opcionesHTML}
        </div>

    `;


    document.querySelectorAll(".opcion").forEach(boton => {

        boton.addEventListener("click", () => {

            if (actividadTerminada) return;

            const seleccion =
                Number(boton.dataset.opcion);

            respuestasUsuario[preguntaActual] =
                seleccion;

            mostrarPregunta();

            mensajeAyuda.textContent =
                "Respuesta seleccionada. Puedes continuar.";

        });

    });


    btnAnterior.disabled =
        preguntaActual === 0;

    btnSiguiente.disabled =
        respuesta === null;

    btnSiguiente.textContent =
        preguntaActual === TOTAL_PREGUNTAS - 1
            ? "FINALIZAR ACTIVIDAD ✓"
            : "SIGUIENTE →";

}


/* =====================================
   ACTUALIZAR PROGRESO
   ===================================== */

function actualizarProgreso() {

    const respondidas =
        respuestasUsuario.filter(r => r !== null).length;

    const avance =
        (respondidas / TOTAL_PREGUNTAS) * 100;

    contadorRespondidas.textContent =
        respondidas;

    porcentaje.textContent =
        Math.round(avance) + "%";

    progresoBarra.style.width =
        avance + "%";

}


/* =====================================
   BOTÓN ANTERIOR
   ===================================== */

btnAnterior.addEventListener("click", () => {

    if (preguntaActual > 0) {

        preguntaActual--;

        mostrarPregunta();

    }

});


/* =====================================
   BOTÓN SIGUIENTE
   ===================================== */

btnSiguiente.addEventListener("click", () => {

    if (respuestasUsuario[preguntaActual] === null) {

        mensajeAyuda.textContent =
            "Selecciona una respuesta antes de continuar.";

        return;

    }

    if (preguntaActual < TOTAL_PREGUNTAS - 1) {

        preguntaActual++;

        mostrarPregunta();

    } else {

        finalizarActividad();

    }

});


/* =====================================
   FINALIZAR ACTIVIDAD
   ===================================== */

function finalizarActividad() {

    actividadTerminada = true;

    let correctas = 0;

    preguntasActuales.forEach((pregunta, indice) => {

        if (
            respuestasUsuario[indice] ===
            pregunta.correcta
        ) {

            correctas++;

        }

    });

    const incorrectas =
        TOTAL_PREGUNTAS - correctas;

    const calificacion =
        (correctas / TOTAL_PREGUNTAS) * 10;

    document.getElementById("calificacion").textContent =
        calificacion.toFixed(1);

    document.getElementById("total-correctas").textContent =
        correctas;

    document.getElementById("total-incorrectas").textContent =
        incorrectas;

    document.getElementById("total-respondidas").textContent =
        respuestasUsuario.filter(r => r !== null).length;


    let titulo = "";
    let mensaje = "";
    let icono = "✦";

    if (correctas === 10) {

        titulo = "¡Excelente trabajo!";

        mensaje =
            "Has respondido correctamente todas las preguntas. Dominas muy bien estos temas.";

        icono = "🏆";

    } else if (correctas >= 8) {

        titulo = "¡Muy buen resultado!";

        mensaje =
            "Tienes un buen dominio de los contenidos. Sigue practicando.";

        icono = "✧";

    } else if (correctas >= 6) {

        titulo = "¡Buen esfuerzo!";

        mensaje =
            "Has logrado avanzar. Revisa las respuestas para reforzar lo aprendido.";

        icono = "📚";

    } else {

        titulo = "¡Sigue aprendiendo!";

        mensaje =
            "Cada intento es una oportunidad para mejorar. Repasa los temas y vuelve a practicar.";

        icono = "✎";

    }


    document.getElementById("resultado-titulo").textContent =
        titulo;

    document.getElementById("resultado-mensaje").textContent =
        mensaje;

    document.getElementById("resultado-icono").textContent =
        icono;


    document.getElementById("resultados").style.display =
        "block";

    document.getElementById("revision").style.display =
        "none";

    document.getElementById("resultados").scrollIntoView({
        behavior: "smooth"
    });

    btnAnterior.disabled = true;

    btnSiguiente.disabled = true;

    mensajeAyuda.textContent =
        "Actividad finalizada. Consulta tus resultados.";

}


/* =====================================
   REVISAR RESPUESTAS
   ===================================== */

btnRevisar.addEventListener("click", () => {

    if (!actividadTerminada) return;

    const listaRevision =
        document.getElementById("lista-revision");

    let html = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const respuesta =
            respuestasUsuario[indice];

        const acierto =
            respuesta === pregunta.correcta;

        const textoUsuario =
            respuesta === null
                ? "Sin responder"
                : pregunta.opciones[respuesta];

        const textoCorrecto =
            pregunta.opciones[pregunta.correcta];

        html += `

            <article class="revision-item">

                <h3>
                    ${indice + 1}. ${pregunta.pregunta}
                </h3>

                <p>
                    <strong>Tema:</strong>
                    ${pregunta.tema}
                </p>

                <p class="${acierto ? "estado-correcto" : "estado-incorrecto"}">

                    ${acierto ? "✓ Respuesta correcta" : "✗ Respuesta incorrecta"}

                </p>

                <p>
                    <strong>Tu respuesta:</strong>
                    ${textoUsuario}
                </p>

                <p>
                    <strong>Respuesta correcta:</strong>
                    ${textoCorrecto}
                </p>

                <div class="explicacion">

                    <strong>Explicación:</strong>
                    ${pregunta.explicacion}

                </div>

            </article>

        `;

    });

    listaRevision.innerHTML = html;

    const revision =
        document.getElementById("revision");

    revision.style.display = "block";

    revision.scrollIntoView({
        behavior: "smooth"
    });

});


/* =====================================
   REINICIAR CON PREGUNTAS NUEVAS
   ===================================== */

btnReiniciar.addEventListener("click", () => {

    iniciarActividad();

});


/* =====================================
   BOTÓN INICIAR
   ===================================== */

btnComenzar.addEventListener("click", () => {

    iniciarActividad();

});


/* =====================================
   ACTUALIZACIÓN INICIAL
   ===================================== */

actualizarProgreso();