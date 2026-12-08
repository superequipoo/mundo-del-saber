// ==========================================
// BANCO DE PREGUNTAS DE TRIGONOMETRÍA
// ==========================================

const bancoPreguntas = [

    {
        categoria: "CONCEPTOS BÁSICOS",
        pregunta: "¿Qué estudia principalmente la trigonometría?",
        opciones: [
            "La relación entre los lados y ángulos de los triángulos",
            "El comportamiento de los números negativos",
            "La clasificación de los polígonos",
            "Las operaciones con fracciones"
        ],
        correcta: 0,
        explicacion: "La trigonometría estudia las relaciones entre los lados y los ángulos de los triángulos."
    },

    {
        categoria: "TRIÁNGULOS",
        pregunta: "¿Cómo se llama el lado más largo de un triángulo rectángulo?",
        opciones: [
            "Cateto opuesto",
            "Hipotenusa",
            "Cateto adyacente",
            "Base"
        ],
        correcta: 1,
        explicacion: "La hipotenusa es el lado más largo y se encuentra frente al ángulo de 90 grados."
    },

    {
        categoria: "RAZONES TRIGONOMÉTRICAS",
        pregunta: "¿Qué lados se relacionan en el seno de un ángulo?",
        opciones: [
            "Cateto adyacente e hipotenusa",
            "Cateto opuesto y cateto adyacente",
            "Cateto opuesto e hipotenusa",
            "Los dos catetos"
        ],
        correcta: 2,
        explicacion: "El seno se calcula dividiendo el cateto opuesto entre la hipotenusa."
    },

    {
        categoria: "RAZONES TRIGONOMÉTRICAS",
        pregunta: "¿Cuál es la fórmula del coseno?",
        opciones: [
            "Cateto opuesto / hipotenusa",
            "Cateto adyacente / hipotenusa",
            "Cateto opuesto / cateto adyacente",
            "Hipotenusa / cateto opuesto"
        ],
        correcta: 1,
        explicacion: "El coseno es la razón entre el cateto adyacente y la hipotenusa."
    },

    {
        categoria: "RAZONES TRIGONOMÉTRICAS",
        pregunta: "¿Cuál es la fórmula de la tangente?",
        opciones: [
            "Cateto opuesto / cateto adyacente",
            "Cateto adyacente / hipotenusa",
            "Hipotenusa / cateto adyacente",
            "Cateto opuesto / hipotenusa"
        ],
        correcta: 0,
        explicacion: "La tangente relaciona el cateto opuesto con el cateto adyacente."
    },

    {
        categoria: "FÓRMULAS",
        pregunta: "¿Qué significa la abreviatura SOH en SOH-CAH-TOA?",
        opciones: [
            "Seno = Opuesto / Hipotenusa",
            "Seno = Adyacente / Hipotenusa",
            "Coseno = Opuesto / Hipotenusa",
            "Tangente = Opuesto / Adyacente"
        ],
        correcta: 0,
        explicacion: "SOH recuerda que el seno es igual al cateto opuesto dividido entre la hipotenusa."
    },

    {
        categoria: "TEOREMA DE PITÁGORAS",
        pregunta: "¿Cuál es la fórmula del teorema de Pitágoras?",
        opciones: [
            "a + b = c",
            "a² + b² = c²",
            "a² - b² = c",
            "a × b = c²"
        ],
        correcta: 1,
        explicacion: "En un triángulo rectángulo, la suma de los cuadrados de los catetos es igual al cuadrado de la hipotenusa."
    },

    {
        categoria: "CÁLCULO",
        pregunta: "Si el cateto opuesto mide 3 y la hipotenusa mide 5, ¿cuánto vale el seno?",
        opciones: [
            "3/5",
            "5/3",
            "3/4",
            "4/5"
        ],
        correcta: 0,
        explicacion: "El seno es opuesto entre hipotenusa: 3 dividido entre 5 es igual a 0.6."
    },

    {
        categoria: "CÁLCULO",
        pregunta: "En un triángulo rectángulo, si el cateto adyacente mide 4 y la hipotenusa 5, ¿cuánto vale el coseno?",
        opciones: [
            "3/5",
            "5/4",
            "4/5",
            "4/3"
        ],
        correcta: 2,
        explicacion: "El coseno es adyacente entre hipotenusa: 4 dividido entre 5 es igual a 0.8."
    },

    {
        categoria: "CÁLCULO",
        pregunta: "Si el cateto opuesto mide 6 y el adyacente mide 3, ¿cuánto vale la tangente?",
        opciones: [
            "1/2",
            "2",
            "3",
            "9"
        ],
        correcta: 1,
        explicacion: "La tangente es opuesto entre adyacente: 6 dividido entre 3 es igual a 2."
    },

    {
        categoria: "ÁNGULOS",
        pregunta: "¿Cuántos grados tiene un ángulo recto?",
        opciones: [
            "45°",
            "60°",
            "90°",
            "180°"
        ],
        correcta: 2,
        explicacion: "Un ángulo recto mide exactamente 90 grados."
    },

    {
        categoria: "ÁNGULOS",
        pregunta: "¿A cuántos grados equivale π radianes?",
        opciones: [
            "90°",
            "180°",
            "270°",
            "360°"
        ],
        correcta: 1,
        explicacion: "La equivalencia básica es π radianes = 180 grados."
    },

    {
        categoria: "IDENTIDADES",
        pregunta: "¿Cuál es la identidad trigonométrica fundamental?",
        opciones: [
            "sen²(θ) + cos²(θ) = 1",
            "sen(θ) + cos(θ) = 2",
            "tan²(θ) = 1",
            "sen(θ) × cos(θ) = 1"
        ],
        correcta: 0,
        explicacion: "La identidad fundamental establece que el seno al cuadrado más el coseno al cuadrado es igual a uno."
    },

    {
        categoria: "APLICACIONES",
        pregunta: "¿En cuál situación puede utilizarse la trigonometría?",
        opciones: [
            "Para medir la altura de un edificio usando ángulos",
            "Para cambiar el color de un objeto",
            "Para contar letras de una palabra",
            "Para ordenar nombres alfabéticamente"
        ],
        correcta: 0,
        explicacion: "La trigonometría permite calcular alturas y distancias mediante ángulos y medidas conocidas."
    },

    {
        categoria: "TRIÁNGULOS",
        pregunta: "¿Cuánto suman los ángulos interiores de cualquier triángulo?",
        opciones: [
            "90°",
            "180°",
            "270°",
            "360°"
        ],
        correcta: 1,
        explicacion: "Los tres ángulos interiores de cualquier triángulo siempre suman 180 grados."
    }

];

// ==========================================
// VARIABLES Y ELEMENTOS
// ==========================================

const panelInicio = document.getElementById("panelInicio");
const panelPreguntas = document.getElementById("panelPreguntas");
const panelResultados = document.getElementById("panelResultados");
const panelRevision = document.getElementById("panelRevision");

const btnComenzar = document.getElementById("btnComenzar");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnRevisar = document.getElementById("btnRevisar");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnVolverResultado = document.getElementById("btnVolverResultado");

const numeroPregunta = document.getElementById("numeroPregunta");
const contador = document.getElementById("contador");
const progreso = document.getElementById("progreso");
const categoria = document.getElementById("categoria");
const textoPregunta = document.getElementById("textoPregunta");
const opciones = document.getElementById("opciones");

const retroalimentacion = document.getElementById("retroalimentacion");
const tituloRetroalimentacion = document.getElementById("tituloRetroalimentacion");
const textoRetroalimentacion = document.getElementById("textoRetroalimentacion");

const calificacion = document.getElementById("calificacion");
const totalCorrectas = document.getElementById("totalCorrectas");
const totalIncorrectas = document.getElementById("totalIncorrectas");
const porcentaje = document.getElementById("porcentaje");
const mensajeResultado = document.getElementById("mensajeResultado");
const listaRevision = document.getElementById("listaRevision");

// ==========================================
// ESTADO DEL CUESTIONARIO
// ==========================================

let preguntasActuales = [];
let indiceActual = 0;
let respuestasUsuario = [];
let preguntaRespondida = false;

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function mezclarArray(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function ocultarPaneles() {
    panelInicio.classList.add("oculto");
    panelPreguntas.classList.add("oculto");
    panelResultados.classList.add("oculto");
    panelRevision.classList.add("oculto");
}

// ==========================================
// INICIAR CUESTIONARIO
// ==========================================

function iniciarCuestionario() {

    preguntasActuales = mezclarArray(bancoPreguntas)
        .slice(0, 10)
        .map(pregunta => {

            const opcionesMezcladas = mezclarArray(
                pregunta.opciones.map((texto, indice) => ({
                    texto: texto,
                    correcta: indice === pregunta.correcta
                }))
            );

            return {
                ...pregunta,
                opcionesMezcladas: opcionesMezcladas,
                respuestaCorrecta: pregunta.opciones[pregunta.correcta]
            };
        });

    indiceActual = 0;
    respuestasUsuario = [];
    preguntaRespondida = false;

    ocultarPaneles();
    panelPreguntas.classList.remove("oculto");

    mostrarPregunta();
}
// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    const pregunta = preguntasActuales[indiceActual];

    preguntaRespondida = false;

    numeroPregunta.textContent =
        `Pregunta ${indiceActual + 1} de ${preguntasActuales.length}`;

    contador.textContent =
        `${respuestasUsuario.length} / ${preguntasActuales.length}`;

    progreso.style.width =
        `${(indiceActual / preguntasActuales.length) * 100}%`;

    categoria.textContent = pregunta.categoria;
    textoPregunta.textContent = pregunta.pregunta;

    opciones.innerHTML = "";

    retroalimentacion.classList.add("oculto");
    btnSiguiente.classList.add("oculto");

    pregunta.opcionesMezcladas.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent =
            `${String.fromCharCode(65 + indice)}. ${opcion.texto}`;

        boton.addEventListener("click", () => {
            seleccionarRespuesta(indice);
        });

        opciones.appendChild(boton);
    });
}

// ==========================================
// SELECCIONAR RESPUESTA
// ==========================================

function seleccionarRespuesta(indiceSeleccionado) {

    if (preguntaRespondida) return;

    preguntaRespondida = true;

    const pregunta = preguntasActuales[indiceActual];

    const botones = opciones.querySelectorAll(".opcion");

    const opcionSeleccionada =
        pregunta.opcionesMezcladas[indiceSeleccionado];

    const esCorrecta = opcionSeleccionada.correcta;

    respuestasUsuario.push({
        pregunta: pregunta.pregunta,
        categoria: pregunta.categoria,
        respuestaUsuario: opcionSeleccionada.texto,
        respuestaCorrecta: pregunta.respuestaCorrecta,
        correcta: esCorrecta,
        explicacion: pregunta.explicacion
    });

    botones.forEach((boton, indice) => {

        boton.disabled = true;

        const opcion = pregunta.opcionesMezcladas[indice];

        if (opcion.correcta) {
            boton.classList.add("correcta");
        }

        if (indice === indiceSeleccionado && !esCorrecta) {
            boton.classList.add("incorrecta");
        }
    });

    retroalimentacion.classList.remove("oculto");

    if (esCorrecta) {

        tituloRetroalimentacion.textContent = "¡Respuesta correcta! ✦";
        textoRetroalimentacion.textContent =
            pregunta.explicacion;

    } else {

        tituloRetroalimentacion.textContent = "Respuesta incorrecta";

        textoRetroalimentacion.textContent =
            `La respuesta correcta es: ${pregunta.respuestaCorrecta}. ${pregunta.explicacion}`;
    }

    contador.textContent =
        `${respuestasUsuario.length} / ${preguntasActuales.length}`;

    btnSiguiente.classList.remove("oculto");

    if (indiceActual === preguntasActuales.length - 1) {
        btnSiguiente.textContent = "Ver resultados ✦";
    } else {
        btnSiguiente.textContent = "Siguiente pregunta →";
    }
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function siguientePregunta() {

    if (!preguntaRespondida) return;

    indiceActual++;

    if (indiceActual < preguntasActuales.length) {

        mostrarPregunta();

    } else {

        mostrarResultados();
    }
}

// ==========================================
// MOSTRAR RESULTADOS
// ==========================================

function mostrarResultados() {

    ocultarPaneles();

    panelResultados.classList.remove("oculto");

    const correctas = respuestasUsuario.filter(
        respuesta => respuesta.correcta
    ).length;

    const incorrectas =
        respuestasUsuario.length - correctas;

    const porcentajeFinal =
        Math.round((correctas / respuestasUsuario.length) * 100);

    calificacion.textContent =
        `${correctas}/${respuestasUsuario.length}`;

    totalCorrectas.textContent = correctas;
    totalIncorrectas.textContent = incorrectas;
    porcentaje.textContent = `${porcentajeFinal}%`;

    if (porcentajeFinal === 100) {

        mensajeResultado.textContent =
            "¡Excelente trabajo! Dominas muy bien la trigonometría.";

    } else if (porcentajeFinal >= 80) {

        mensajeResultado.textContent =
            "¡Muy bien! Tienes un gran dominio del tema.";

    } else if (porcentajeFinal >= 60) {

        mensajeResultado.textContent =
            "¡Buen esfuerzo! Sigue practicando para mejorar.";

    } else {

        mensajeResultado.textContent =
            "Continúa estudiando. Cada intento es una oportunidad para aprender.";
    }

    progreso.style.width = "100%";
}

// ==========================================
// REVISAR RESPUESTAS
// ==========================================

function revisarRespuestas() {

    ocultarPaneles();

    panelRevision.classList.remove("oculto");

    listaRevision.innerHTML = "";

    respuestasUsuario.forEach((respuesta, indice) => {

        const tarjeta = document.createElement("div");

        tarjeta.className = "revision-item";

        const titulo = document.createElement("h4");

        titulo.textContent =
            `${indice + 1}. ${respuesta.pregunta}`;

        const estado = document.createElement("p");

        estado.className = respuesta.correcta
            ? "estado-correcto"
            : "estado-incorrecto";

        estado.textContent = respuesta.correcta
            ? "✓ Respuesta correcta"
            : "✗ Respuesta incorrecta";

        const tuRespuesta = document.createElement("p");

        tuRespuesta.textContent =
            `Tu respuesta: ${respuesta.respuestaUsuario}`;

        const respuestaCorrecta = document.createElement("p");

        respuestaCorrecta.textContent =
            `Respuesta correcta: ${respuesta.respuestaCorrecta}`;

        const explicacion = document.createElement("p");

        explicacion.className = "explicacion";

        explicacion.textContent =
            `Explicación: ${respuesta.explicacion}`;

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(estado);
        tarjeta.appendChild(tuRespuesta);
        tarjeta.appendChild(respuestaCorrecta);
        tarjeta.appendChild(explicacion);

        listaRevision.appendChild(tarjeta);
    });
}

// ==========================================
// VOLVER A RESULTADOS
// ==========================================

function volverAResultados() {

    ocultarPaneles();

    panelResultados.classList.remove("oculto");
}

// ==========================================
// REINICIAR CUESTIONARIO
// ==========================================

function reiniciarCuestionario() {

    iniciarCuestionario();
}

// ==========================================
// EVENTOS DE LOS BOTONES
// ==========================================

btnComenzar.addEventListener("click", iniciarCuestionario);

btnSiguiente.addEventListener("click", siguientePregunta);

btnRevisar.addEventListener("click", revisarRespuestas);

btnVolverResultado.addEventListener("click", volverAResultados);

btnReiniciar.addEventListener("click", reiniciarCuestionario);