const bancoPreguntas = [

    {
        tema: "Elementos de la comunicación",
        pregunta: "¿Qué elemento de la comunicación transmite el mensaje?",
        opciones: [
            "Receptor",
            "Emisor",
            "Canal",
            "Contexto"
        ],
        correcta: 1,
        explicacion: "El emisor es quien produce y transmite el mensaje."
    },

    {
        tema: "Elementos de la comunicación",
        pregunta: "¿Cuál es la función principal del receptor?",
        opciones: [
            "Crear el código",
            "Enviar el mensaje",
            "Recibir e interpretar el mensaje",
            "Elegir el canal"
        ],
        correcta: 2,
        explicacion: "El receptor recibe el mensaje y le da una interpretación."
    },

    {
        tema: "Medios de comunicación",
        pregunta: "¿Cuál es un ejemplo de medio de comunicación masiva?",
        opciones: [
            "Una conversación privada",
            "Un periódico",
            "Una nota personal",
            "Un diálogo entre dos personas"
        ],
        correcta: 1,
        explicacion: "El periódico difunde información para un público amplio."
    },

    {
        tema: "Medios digitales",
        pregunta: "¿Qué debemos hacer antes de compartir una noticia en internet?",
        opciones: [
            "Compartirla inmediatamente",
            "Revisar únicamente el título",
            "Comprobar su fuente y veracidad",
            "Modificar su contenido"
        ],
        correcta: 2,
        explicacion: "Verificar la fuente ayuda a evitar la difusión de información falsa."
    },

    {
        tema: "Textos argumentativos",
        pregunta: "¿Cuál es el propósito principal de un texto argumentativo?",
        opciones: [
            "Contar una historia ficticia",
            "Defender una postura con razones",
            "Describir un paisaje",
            "Dar instrucciones"
        ],
        correcta: 1,
        explicacion: "Un texto argumentativo presenta razones y evidencias para defender una opinión."
    },

    {
        tema: "Textos argumentativos",
        pregunta: "¿Qué es una tesis dentro de un texto argumentativo?",
        opciones: [
            "La idea o postura que se defiende",
            "El título del texto",
            "Una lista de personajes",
            "La conclusión de una historia"
        ],
        correcta: 0,
        explicacion: "La tesis expresa la postura central que el autor busca defender."
    },

    {
        tema: "Argumentación",
        pregunta: "¿Qué función cumplen los argumentos?",
        opciones: [
            "Decorar el texto",
            "Repetir el título",
            "Respaldar una postura",
            "Cambiar el tema"
        ],
        correcta: 2,
        explicacion: "Los argumentos ofrecen razones o evidencias que apoyan la tesis."
    },

    {
        tema: "Redacción",
        pregunta: "¿Qué característica debe tener un texto bien organizado?",
        opciones: [
            "Ideas sin relación",
            "Coherencia y orden",
            "Párrafos repetidos",
            "Ausencia de conectores"
        ],
        correcta: 1,
        explicacion: "La coherencia permite que las ideas mantengan una relación lógica."
    },

    {
        tema: "Redacción",
        pregunta: "¿Para qué sirven los conectores textuales?",
        opciones: [
            "Unir y relacionar ideas",
            "Eliminar los párrafos",
            "Sustituir todos los verbos",
            "Cambiar el significado de las palabras"
        ],
        correcta: 0,
        explicacion: "Los conectores relacionan las ideas y facilitan la comprensión."
    },

    {
        tema: "Comunicación digital",
        pregunta: "¿Qué significa tener una comunicación digital responsable?",
        opciones: [
            "Publicar datos privados",
            "Compartir cualquier contenido",
            "Respetar a los demás y cuidar la información",
            "Utilizar internet sin verificar fuentes"
        ],
        correcta: 2,
        explicacion: "La responsabilidad digital implica respeto, privacidad y pensamiento crítico."
    },

    {
        tema: "Comunicación digital",
        pregunta: "¿Qué es la huella digital?",
        opciones: [
            "Una contraseña",
            "El rastro de actividad que dejamos en internet",
            "Un programa de computadora",
            "Una aplicación de mensajes"
        ],
        correcta: 1,
        explicacion: "La huella digital es el registro de acciones e información que dejamos al usar internet."
    },

    {
        tema: "Expresión oral",
        pregunta: "¿Qué elemento ayuda a que una exposición sea clara?",
        opciones: [
            "Hablar sin pausas",
            "Leer sin comprender",
            "Organizar las ideas previamente",
            "Evitar mirar al público"
        ],
        correcta: 2,
        explicacion: "Organizar las ideas permite presentar la información de forma ordenada."
    },

    {
        tema: "Expresión oral",
        pregunta: "¿Qué es el lenguaje corporal?",
        opciones: [
            "La comunicación mediante gestos y movimientos",
            "El uso exclusivo de palabras escritas",
            "Una regla ortográfica",
            "La estructura de un párrafo"
        ],
        correcta: 0,
        explicacion: "El lenguaje corporal comunica mediante posturas, gestos y movimientos."
    },

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué es la idea principal de un texto?",
        opciones: [
            "Un ejemplo secundario",
            "La información central que desarrolla",
            "La última palabra del texto",
            "Una opinión ajena al tema"
        ],
        correcta: 1,
        explicacion: "La idea principal expresa el contenido más importante del texto."
    },

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué significa inferir información al leer?",
        opciones: [
            "Copiar cada oración",
            "Leer únicamente el título",
            "Deducir información a partir de pistas del texto",
            "Ignorar los detalles"
        ],
        correcta: 2,
        explicacion: "Inferir consiste en obtener conclusiones usando pistas e información del texto."
    }
];
let preguntasActuales = [];
let indiceActual = 0;
let aciertos = 0;
let respondida = false;

const totalPreguntas = 10;

const preguntaElemento = document.getElementById("pregunta");
const temaElemento = document.getElementById("temaPregunta");
const opcionesElemento = document.getElementById("opciones");
const retroElemento = document.getElementById("retroalimentacion");

const numeroElemento = document.getElementById("numeroPregunta");
const porcentajeElemento = document.getElementById("porcentaje");
const barraElemento = document.getElementById("barraProgreso");

const btnSiguiente = document.getElementById("btnSiguiente");
const zonaPreguntas = document.getElementById("zonaPreguntas");
const resultado = document.getElementById("resultado");

function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function iniciarEvaluacion() {
    preguntasActuales = mezclar(bancoPreguntas).slice(0, totalPreguntas);

    indiceActual = 0;
    aciertos = 0;
    respondida = false;

    resultado.classList.remove("visible");
    zonaPreguntas.style.display = "block";

    btnSiguiente.style.display = "inline-block";
    btnSiguiente.disabled = true;

    mostrarPregunta();
}

function mostrarPregunta() {
    respondida = false;

    const actual = preguntasActuales[indiceActual];

    preguntaElemento.textContent = actual.pregunta;
    temaElemento.textContent = actual.tema;

    numeroElemento.textContent =
        `Pregunta ${indiceActual + 1} de ${totalPreguntas}`;

    const avance = (indiceActual / totalPreguntas) * 100;

    porcentajeElemento.textContent = `${Math.round(avance)}% completado`;
    barraElemento.style.width = `${avance}%`;

    opcionesElemento.innerHTML = "";
    retroElemento.innerHTML = "";
    retroElemento.classList.remove("visible");

    btnSiguiente.disabled = true;

    actual.opciones.forEach((opcion, index) => {
        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent = `${String.fromCharCode(65 + index)}. ${opcion}`;

        boton.addEventListener("click", () => {
            seleccionarRespuesta(index);
        });

        opcionesElemento.appendChild(boton);
    });
}

function seleccionarRespuesta(indice) {
    if (respondida) return;

    respondida = true;

    const actual = preguntasActuales[indiceActual];
    const botones = document.querySelectorAll(".opcion");

    botones.forEach((boton, index) => {
        boton.disabled = true;

        if (index === actual.correcta) {
            boton.classList.add("correcta");
        }
    });

    if (indice === actual.correcta) {
        aciertos++;

        retroElemento.innerHTML =
            `<strong>¡Correcto!</strong><br>${actual.explicacion}`;
    } else {
        botones[indice].classList.add("incorrecta");

        retroElemento.innerHTML =
            `<strong>Respuesta incorrecta.</strong><br>
            La respuesta correcta es:
            ${actual.opciones[actual.correcta]}.<br>
            ${actual.explicacion}`;
    }

    retroElemento.classList.add("visible");
    btnSiguiente.disabled = false;
}

btnSiguiente.addEventListener("click", () => {
    if (!respondida) return;

    indiceActual++;

    if (indiceActual < totalPreguntas) {
        mostrarPregunta();
    } else {
        mostrarResultado();
    }
});

function mostrarResultado() {
    zonaPreguntas.style.display = "none";
    btnSiguiente.style.display = "none";

    barraElemento.style.width = "100%";
    porcentajeElemento.textContent = "100% completado";
    numeroElemento.textContent = "Evaluación finalizada";

    const calificacion = (aciertos / totalPreguntas) * 10;

    document.getElementById("calificacion").textContent =
        `${aciertos} / ${totalPreguntas}`;

    let mensaje = "";
    let consejo = "";

    if (aciertos >= 9) {
        mensaje = "¡Excelente trabajo!";
        consejo = "Demostraste un gran dominio de los temas del parcial.";
    } else if (aciertos >= 7) {
        mensaje = "¡Muy buen resultado!";
        consejo = "Vas por buen camino. Repasa algunos conceptos para mejorar.";
    } else if (aciertos >= 5) {
        mensaje = "¡Buen esfuerzo!";
        consejo = "Te recomendamos repasar los temas y volver a intentarlo.";
    } else {
        mensaje = "Sigue aprendiendo.";
        consejo = "Revisa la sección de información y practica nuevamente.";
    }

    document.getElementById("mensajeResultado").textContent = mensaje;

    document.getElementById("consejoResultado").textContent = consejo;

    resultado.classList.add("visible");
}

document.getElementById("btnReiniciar").addEventListener("click", () => {
    iniciarEvaluacion();
});

iniciarEvaluacion();