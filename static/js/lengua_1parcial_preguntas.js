document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // BANCO DE 15 PREGUNTAS
    // =====================================

    const bancoPreguntas = [

        {
            pregunta: "¿Cuál es el propósito principal de la comunicación?",
            opciones: [
                "Transmitir e intercambiar información",
                "Memorizar palabras",
                "Escribir únicamente textos largos",
                "Evitar expresar opiniones"
            ],
            correcta: 0,
            explicacion: "La comunicación permite transmitir e intercambiar información, ideas, sentimientos y conocimientos."
        },

        {
            pregunta: "¿Qué elemento de la comunicación recibe el mensaje?",
            opciones: [
                "Emisor",
                "Receptor",
                "Canal",
                "Código"
            ],
            correcta: 1,
            explicacion: "El receptor es quien recibe e interpreta el mensaje enviado por el emisor."
        },

        {
            pregunta: "¿Qué es el lenguaje?",
            opciones: [
                "Un conjunto de reglas matemáticas",
                "La capacidad humana de comunicarse mediante signos",
                "Una forma exclusiva de escribir",
                "Un tipo de lectura"
            ],
            correcta: 1,
            explicacion: "El lenguaje es la capacidad humana de expresar y comunicar ideas mediante diferentes sistemas de signos."
        },

        {
            pregunta: "¿Cuál es la diferencia entre lengua y habla?",
            opciones: [
                "Son exactamente lo mismo",
                "La lengua es individual y el habla es universal",
                "La lengua es un sistema compartido y el habla es su uso individual",
                "El habla solamente existe por escrito"
            ],
            correcta: 2,
            explicacion: "La lengua es el sistema de signos compartido por una comunidad; el habla es la manera particular en que cada persona lo utiliza."
        },

        {
            pregunta: "¿Qué función del lenguaje se utiliza para expresar emociones?",
            opciones: [
                "Referencial",
                "Apelativa",
                "Expresiva",
                "Fática"
            ],
            correcta: 2,
            explicacion: "La función expresiva o emotiva comunica sentimientos, emociones y opiniones del emisor."
        },

        {
            pregunta: "¿Qué es el emisor en el proceso comunicativo?",
            opciones: [
                "Quien recibe la información",
                "Quien produce y transmite el mensaje",
                "El medio utilizado",
                "El conjunto de reglas"
            ],
            correcta: 1,
            explicacion: "El emisor es la persona o entidad que elabora y transmite un mensaje."
        },

        {
            pregunta: "¿Qué significa comprender un texto?",
            opciones: [
                "Leer rápidamente sin detenerse",
                "Reconocer únicamente las palabras",
                "Interpretar y construir el significado de lo leído",
                "Copiar todo el contenido"
            ],
            correcta: 2,
            explicacion: "La comprensión lectora consiste en interpretar la información, relacionarla con conocimientos previos y reconocer su significado."
        },

        {
            pregunta: "¿Cuál es una característica de un buen texto escrito?",
            opciones: [
                "Presentar ideas desordenadas",
                "Tener claridad y coherencia",
                "Repetir constantemente las mismas palabras",
                "No utilizar signos de puntuación"
            ],
            correcta: 1,
            explicacion: "Un texto claro y coherente presenta ideas relacionadas y organizadas de manera comprensible."
        },

        {
            pregunta: "¿Qué es la coherencia textual?",
            opciones: [
                "La correcta escritura de cada palabra",
                "La relación lógica entre las ideas de un texto",
                "La cantidad de párrafos",
                "El uso exclusivo de palabras difíciles"
            ],
            correcta: 1,
            explicacion: "La coherencia permite que las ideas mantengan una relación lógica y desarrollen un mismo sentido."
        },

        {
            pregunta: "¿Para qué sirven los signos de puntuación?",
            opciones: [
                "Para decorar los textos",
                "Para sustituir todas las palabras",
                "Para organizar las ideas y facilitar la comprensión",
                "Para aumentar la extensión de un escrito"
            ],
            correcta: 2,
            explicacion: "Los signos de puntuación organizan las oraciones, indican pausas y ayudan a interpretar correctamente un mensaje."
        },

        {
            pregunta: "¿Qué es la lectura crítica?",
            opciones: [
                "Leer sin cuestionar la información",
                "Analizar, interpretar y valorar lo que se lee",
                "Memorizar todas las páginas",
                "Leer solamente los títulos"
            ],
            correcta: 1,
            explicacion: "La lectura crítica permite analizar argumentos, identificar intenciones y valorar la confiabilidad de la información."
        },

        {
            pregunta: "¿Qué se realiza durante la planificación de un texto?",
            opciones: [
                "Se organiza lo que se desea comunicar",
                "Se eliminan todas las ideas",
                "Se publica directamente el escrito",
                "Se corrigen únicamente las comas"
            ],
            correcta: 0,
            explicacion: "La planificación consiste en definir el propósito, el destinatario y las ideas que se desarrollarán."
        },

        {
            pregunta: "¿Qué función cumple el código en la comunicación?",
            opciones: [
                "Es el lugar donde ocurre el diálogo",
                "Es el sistema de signos compartido para construir el mensaje",
                "Es quien recibe el mensaje",
                "Es el ruido que interrumpe la conversación"
            ],
            correcta: 1,
            explicacion: "El código es el sistema de signos y reglas que permite elaborar e interpretar un mensaje."
        },

        {
            pregunta: "¿Cuál es un ejemplo de comunicación no verbal?",
            opciones: [
                "Enviar un correo electrónico",
                "Escribir una carta",
                "Realizar un gesto con la mano",
                "Leer un libro"
            ],
            correcta: 2,
            explicacion: "Los gestos, las expresiones faciales y los movimientos corporales transmiten información sin utilizar palabras."
        },

        {
            pregunta: "¿Por qué es importante revisar un texto después de escribirlo?",
            opciones: [
                "Para hacerlo más complicado",
                "Para detectar errores y mejorar su claridad",
                "Para eliminar su propósito",
                "Para cambiar todas las palabras"
            ],
            correcta: 1,
            explicacion: "La revisión permite corregir errores, mejorar la organización y comprobar que el mensaje se comprenda."
        }

    ];

    // =====================================
    // ELEMENTOS HTML
    // =====================================

    const preguntaTexto = document.getElementById("preguntaTexto");
    const opcionesContenedor = document.getElementById("opciones");
    const numeroPregunta = document.getElementById("numeroPregunta");

    const progresoTexto = document.getElementById("progresoTexto");
    const barraProgreso = document.getElementById("barraProgreso");

    const retroalimentacion = document.getElementById("retroalimentacion");

    const botonAnterior = document.getElementById("anterior");
    const botonSiguiente = document.getElementById("siguiente");
    const botonFinalizar = document.getElementById("finalizar");
    const botonReiniciar = document.getElementById("reiniciar");

    const seccionEvaluacion = document.getElementById("evaluacion");
    const seccionResultados = document.getElementById("resultados");

    // =====================================
    // VARIABLES
    // =====================================

    let preguntas = [];
    let indiceActual = 0;
    let respuestas = [];

    // =====================================
    // MEZCLAR ELEMENTOS
    // =====================================

    function mezclar(array) {

        const copia = [...array];

        for (let i = copia.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [copia[i], copia[j]] = [copia[j], copia[i]];

        }

        return copia;
    }

    function prepararEvaluacion() {

        preguntas = mezclar(bancoPreguntas).map(p => {

            const opcionesMezcladas = mezclar(
                p.opciones.map((texto, indice) => ({
                    texto,
                    correcta: indice === p.correcta
                }))
            );

            return {
                pregunta: p.pregunta,
                opciones: opcionesMezcladas,
                explicacion: p.explicacion
            };

        });

        indiceActual = 0;

        respuestas = new Array(preguntas.length).fill(null);

    }

    // =====================================
    // MOSTRAR PREGUNTA
    // =====================================

    function mostrarPregunta() {

        const actual = preguntas[indiceActual];

        preguntaTexto.textContent = actual.pregunta;

        numeroPregunta.textContent =
            `PREGUNTA ${String(indiceActual + 1).padStart(2, "0")}`;

        opcionesContenedor.innerHTML = "";

        retroalimentacion.className = "retroalimentacion";
        retroalimentacion.textContent = "";

        actual.opciones.forEach((opcion, indice) => {

            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "opcion";
            boton.textContent =
                `${String.fromCharCode(65 + indice)}. ${opcion.texto}`;

            boton.addEventListener("click", () => {
                seleccionarRespuesta(indice);
            });

            opcionesContenedor.appendChild(boton);

        });

        if (respuestas[indiceActual] !== null) {

            mostrarRespuestaGuardada();

        }

        actualizarProgreso();
        actualizarBotones();

    }

    // =====================================
    // SELECCIONAR RESPUESTA
    // =====================================

    function seleccionarRespuesta(indice) {

        if (respuestas[indiceActual] !== null) return;

        respuestas[indiceActual] = indice;

        mostrarRespuestaGuardada();

        actualizarProgreso();
        actualizarBotones();

    }

    // =====================================
    // MOSTRAR RESULTADO DE RESPUESTA
    // =====================================

    function mostrarRespuestaGuardada() {

        const actual = preguntas[indiceActual];
        const respuesta = respuestas[indiceActual];

        if (respuesta === null) return;

        const botones = opcionesContenedor.querySelectorAll(".opcion");

        const acierto = actual.opciones[respuesta].correcta;

        botones.forEach((boton, indice) => {

            boton.disabled = true;

            if (actual.opciones[indice].correcta) {
                boton.classList.add("correcta");
            }

            if (indice === respuesta && !acierto) {
                boton.classList.add("incorrecta");
            }

        });

        if (acierto) {

            retroalimentacion.className =
                "retroalimentacion correcta";

            retroalimentacion.textContent =
                "✓ ¡Respuesta correcta! " + actual.explicacion;

        } else {

            retroalimentacion.className =
                "retroalimentacion incorrecta";

            retroalimentacion.textContent =
                "✗ Respuesta incorrecta. " + actual.explicacion;

        }

    }
    // =====================================
    // ACTUALIZAR PROGRESO
    // =====================================

    function actualizarProgreso() {

        const respondidas = respuestas.filter(
            respuesta => respuesta !== null
        ).length;

        progresoTexto.textContent =
            `${respondidas} de ${preguntas.length}`;

        const porcentaje =
            (respondidas / preguntas.length) * 100;

        barraProgreso.style.width = porcentaje + "%";

    }

    // =====================================
    // BOTONES DE NAVEGACIÓN
    // =====================================

    function actualizarBotones() {

        botonAnterior.disabled = indiceActual === 0;

        const esUltima =
            indiceActual === preguntas.length - 1;

        botonSiguiente.hidden = esUltima;
        botonFinalizar.hidden = !esUltima;

        botonSiguiente.disabled =
            respuestas[indiceActual] === null;

        botonFinalizar.disabled =
            respuestas[indiceActual] === null;

    }

    botonAnterior.addEventListener("click", () => {

        if (indiceActual > 0) {

            indiceActual--;

            mostrarPregunta();

        }

    });

    botonSiguiente.addEventListener("click", () => {

        if (
            indiceActual < preguntas.length - 1 &&
            respuestas[indiceActual] !== null
        ) {

            indiceActual++;

            mostrarPregunta();

        }

    });

    // =====================================
    // FINALIZAR EVALUACIÓN
    // =====================================

    botonFinalizar.addEventListener("click", finalizarEvaluacion);

    function finalizarEvaluacion() {

        if (respuestas.includes(null)) {

            alert("Debes responder todas las preguntas antes de finalizar.");

            return;

        }

        let correctas = 0;

        preguntas.forEach((pregunta, indice) => {

            if (pregunta.opciones[respuestas[indice]].correcta) {
                correctas++;
            }

        });

        const incorrectas = preguntas.length - correctas;

        const porcentaje = Math.round(
            (correctas / preguntas.length) * 100
        );

        // RESULTADO GENERAL

        document.getElementById("calificacion").textContent =
            porcentaje + "%";

        document.getElementById("correctas").textContent =
            correctas;

        document.getElementById("incorrectas").textContent =
            incorrectas;

        document.getElementById("totalRespondidas").textContent =
            respuestas.length;

        const mensajeResultado =
            document.getElementById("mensajeResultado");

        const detalleResultado =
            document.getElementById("detalleResultado");

        if (porcentaje >= 90) {

            mensajeResultado.textContent =
                "¡Excelente trabajo!";

            detalleResultado.textContent =
                "Demostraste un gran dominio de los temas de Lengua y Comunicación I. Continúa desarrollando tus habilidades.";

        } else if (porcentaje >= 70) {

            mensajeResultado.textContent =
                "¡Muy buen esfuerzo!";

            detalleResultado.textContent =
                "Tienes buenos conocimientos. Repasa los temas en los que tuviste dificultades para seguir mejorando.";

        } else if (porcentaje >= 50) {

            mensajeResultado.textContent =
                "¡Vas por buen camino!";

            detalleResultado.textContent =
                "Has comprendido algunos conceptos importantes. Continúa estudiando y practicando.";

        } else {

            mensajeResultado.textContent =
                "¡Es momento de seguir aprendiendo!";

            detalleResultado.textContent =
                "No te desanimes. Revisa nuevamente la información y vuelve a intentarlo.";

        }

        // =====================================
        // REVISIÓN DE RESPUESTAS
        // =====================================

        const listaRevision =
            document.getElementById("listaRevision");

        listaRevision.innerHTML = "";

        preguntas.forEach((pregunta, indice) => {

            const respuestaElegida =
                pregunta.opciones[respuestas[indice]];

            const respuestaCorrecta =
                pregunta.opciones.find(opcion => opcion.correcta);

            const acierto = respuestaElegida.correcta;

            const elemento = document.createElement("article");

            elemento.className =
                "revision-item " +
                (acierto ? "acierto" : "error");

            const titulo = document.createElement("h4");

            titulo.textContent =
                `${indice + 1}. ${pregunta.pregunta}`;

            const tuRespuesta = document.createElement("p");

            tuRespuesta.textContent =
                "Tu respuesta: " + respuestaElegida.texto;

            const respuestaBuena = document.createElement("p");

            respuestaBuena.textContent =
                "Respuesta correcta: " + respuestaCorrecta.texto;

            const explicacion = document.createElement("p");

            explicacion.textContent =
                "Explicación: " + pregunta.explicacion;

            const estado = document.createElement("p");

            estado.className = "revision-estado";

            estado.textContent = acierto
                ? "✓ RESPUESTA CORRECTA"
                : "✗ RESPUESTA INCORRECTA";

            elemento.appendChild(titulo);
            elemento.appendChild(tuRespuesta);

            if (!acierto) {
                elemento.appendChild(respuestaBuena);
            }

            elemento.appendChild(explicacion);
            elemento.appendChild(estado);

            listaRevision.appendChild(elemento);

        });

        // MOSTRAR RESULTADOS

        seccionEvaluacion.hidden = true;
        seccionResultados.hidden = false;

        seccionResultados.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

    // =====================================
    // VOLVER A INTENTAR
    // =====================================

    botonReiniciar.addEventListener("click", () => {

        prepararEvaluacion();

        seccionResultados.hidden = true;
        seccionEvaluacion.hidden = false;

        mostrarPregunta();

        seccionEvaluacion.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    // =====================================
    // INICIAR EVALUACIÓN
    // =====================================

    prepararEvaluacion();

    mostrarPregunta();

});