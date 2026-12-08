const bancoEjercicios = [

    {
        tema: "Comprensión lectora",
        pregunta: "Lee el texto y selecciona su idea principal.",
        texto: "La lectura permite adquirir nuevos conocimientos, desarrollar la imaginación y mejorar la capacidad de comprender diferentes situaciones. Por eso, leer con frecuencia favorece el aprendizaje.",
        opciones: [
            "La lectura solo sirve para entretener.",
            "La lectura contribuye al aprendizaje y al desarrollo personal.",
            "Leer evita tener que estudiar.",
            "La lectura no necesita comprensión."
        ],
        correcta: 1,
        explicacion: "El texto destaca que leer ayuda a aprender, comprender y desarrollar la imaginación."
    },

    {
        tema: "Comprensión lectora",
        pregunta: "¿Qué se puede inferir del siguiente texto?",
        texto: "Mariana revisó varias páginas, comparó sus datos y consultó quién había publicado la información antes de escribir su trabajo.",
        opciones: [
            "Mariana copió la primera página.",
            "Mariana evitó investigar.",
            "Mariana verificó la información antes de utilizarla.",
            "Mariana escribió sin consultar fuentes."
        ],
        correcta: 2,
        explicacion: "Comparar datos y revisar las fuentes demuestra que Mariana investigó y verificó la información."
    },

    {
        tema: "Elementos de la comunicación",
        pregunta: "Identifica el canal en esta situación: Luis llama por teléfono a su compañero para darle un aviso.",
        opciones: [
            "Luis",
            "Su compañero",
            "El aviso",
            "El teléfono"
        ],
        correcta: 3,
        explicacion: "El teléfono funciona como canal porque permite transmitir el mensaje."
    },

    {
        tema: "Elementos de la comunicación",
        pregunta: "En una conversación, dos personas utilizan palabras en español. ¿Qué elemento comparten?",
        opciones: [
            "El código",
            "El ruido",
            "El contexto físico",
            "El canal"
        ],
        correcta: 0,
        explicacion: "El código es el sistema de signos utilizado para construir y comprender los mensajes."
    },

    {
        tema: "Textos argumentativos",
        pregunta: "Selecciona la tesis de un texto sobre el cuidado ambiental.",
        opciones: [
            "Ayer llovió durante la tarde.",
            "Los árboles tienen hojas.",
            "Es necesario reducir los residuos para proteger el ambiente.",
            "El parque está cerca de mi casa."
        ],
        correcta: 2,
        explicacion: "La tesis presenta una postura que puede defenderse mediante argumentos."
    },

    {
        tema: "Textos argumentativos",
        pregunta: "¿Cuál de las siguientes opciones es un argumento?",
        opciones: [
            "Debemos fomentar la lectura porque mejora el vocabulario y la comprensión.",
            "La lectura.",
            "Un libro sobre historia.",
            "Leer es una palabra."
        ],
        correcta: 0,
        explicacion: "La opción presenta una razón que respalda la postura de fomentar la lectura."
    },

    {
        tema: "Redacción",
        pregunta: "Elige el conector que completa correctamente la oración: 'Estudié para el examen; ________, pude responder las preguntas'.",
        opciones: [
            "Sin embargo",
            "Por lo tanto",
            "Aunque",
            "Mientras"
        ],
        correcta: 1,
        explicacion: "'Por lo tanto' expresa una consecuencia relacionada con haber estudiado."
    },

    {
        tema: "Redacción",
        pregunta: "¿Cuál oración tiene una redacción más clara?",
        opciones: [
            "El alumno tarea hizo ayer la.",
            "Ayer hizo la tarea el alumno porque.",
            "El alumno realizó la tarea ayer.",
            "Tarea ayer alumno realizó la."
        ],
        correcta: 2,
        explicacion: "La oración presenta un orden lógico y permite comprender fácilmente la idea."
    },

    {
        tema: "Ortografía y puntuación",
        pregunta: "Selecciona la oración que utiliza correctamente los signos de puntuación.",
        opciones: [
            "Hola cómo estás.",
            "Hola, ¿cómo estás?",
            "Hola ¿cómo estás.",
            "Hola cómo, estás?"
        ],
        correcta: 1,
        explicacion: "La coma separa el saludo y los signos de interrogación delimitan la pregunta."
    },

    {
        tema: "Comunicación digital",
        pregunta: "Encuentras dos noticias con información diferente sobre el mismo tema. ¿Qué deberías hacer?",
        opciones: [
            "Compartir ambas sin revisarlas.",
            "Elegir la que tenga más comentarios.",
            "Comparar sus fuentes y buscar información confiable.",
            "Creer únicamente la primera noticia."
        ],
        correcta: 2,
        explicacion: "Comparar fuentes confiables permite evaluar la veracidad de la información."
    },

    {
        tema: "Comunicación digital",
        pregunta: "¿Cuál es una práctica adecuada al participar en un foro escolar?",
        opciones: [
            "Insultar a quienes piensan diferente.",
            "Compartir información privada de otros.",
            "Escribir con respeto y aportar ideas relacionadas con el tema.",
            "Publicar mensajes sin leer las indicaciones."
        ],
        correcta: 2,
        explicacion: "La comunicación digital responsable requiere respeto y participación constructiva."
    },

    {
        tema: "Expresión oral",
        pregunta: "¿Qué debería hacer un estudiante antes de exponer un tema?",
        opciones: [
            "Improvisar toda la información.",
            "Investigar y organizar sus ideas.",
            "Evitar conocer el tema.",
            "Memorizar palabras sin comprenderlas."
        ],
        correcta: 1,
        explicacion: "Investigar y organizar las ideas ayuda a realizar una exposición clara."
    },

    {
        tema: "Expresión oral",
        pregunta: "Durante una exposición, ¿qué función cumple el contacto visual?",
        opciones: [
            "Ayuda a mantener la atención y conexión con el público.",
            "Sustituye toda la información.",
            "Evita que el expositor hable.",
            "Hace innecesaria la preparación."
        ],
        correcta: 0,
        explicacion: "El contacto visual favorece la interacción entre el expositor y su audiencia."
    },

    {
        tema: "Organización textual",
        pregunta: "¿Qué parte de un texto suele presentar el tema y su propósito?",
        opciones: [
            "La conclusión",
            "La introducción",
            "El ejemplo final",
            "La bibliografía"
        ],
        correcta: 1,
        explicacion: "La introducción presenta el tema y orienta al lector sobre el contenido."
    },

    {
        tema: "Organización textual",
        pregunta: "¿Cuál es la función de la conclusión?",
        opciones: [
            "Introducir un tema completamente distinto.",
            "Repetir todo el texto palabra por palabra.",
            "Cerrar el contenido y recuperar sus ideas principales.",
            "Presentar información sin relación."
        ],
        correcta: 2,
        explicacion: "La conclusión cierra el texto y retoma los aspectos más importantes."
    }
];
let ejerciciosActuales = [];
let indiceActual = 0;
let aciertos = 0;
let respondida = false;

const totalEjercicios = 10;

const preguntaElemento = document.getElementById("pregunta");
const temaElemento = document.getElementById("temaEjercicio");
const textoElemento = document.getElementById("textoApoyo");
const opcionesElemento = document.getElementById("opciones");
const retroElemento = document.getElementById("retroalimentacion");

const numeroElemento = document.getElementById("numeroEjercicio");
const porcentajeElemento = document.getElementById("porcentaje");
const barraElemento = document.getElementById("barraProgreso");

const btnSiguiente = document.getElementById("btnSiguiente");
const zonaEjercicios = document.getElementById("zonaEjercicios");
const resultado = document.getElementById("resultado");

function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function iniciarEjercicios() {
    ejerciciosActuales = mezclar(bancoEjercicios).slice(0, totalEjercicios);

    indiceActual = 0;
    aciertos = 0;
    respondida = false;

    resultado.classList.remove("visible");
    zonaEjercicios.style.display = "block";

    btnSiguiente.style.display = "inline-block";
    btnSiguiente.disabled = true;

    mostrarEjercicio();
}

function mostrarEjercicio() {
    respondida = false;

    const actual = ejerciciosActuales[indiceActual];

    temaElemento.textContent = actual.tema;
    preguntaElemento.textContent = actual.pregunta;

    if (actual.texto) {
        textoElemento.hidden = false;
        textoElemento.textContent = actual.texto;
    } else {
        textoElemento.hidden = true;
        textoElemento.textContent = "";
    }

    numeroElemento.textContent =
        `Ejercicio ${indiceActual + 1} de ${totalEjercicios}`;

    const avance = (indiceActual / totalEjercicios) * 100;

    porcentajeElemento.textContent =
        `${Math.round(avance)}% completado`;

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

    const actual = ejerciciosActuales[indiceActual];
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
            `<strong>¡Muy bien! Respuesta correcta.</strong><br>
            ${actual.explicacion}`;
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

    if (indiceActual < totalEjercicios) {
        mostrarEjercicio();
    } else {
        mostrarResultado();
    }
});

function mostrarResultado() {
    zonaEjercicios.style.display = "none";
    btnSiguiente.style.display = "none";

    barraElemento.style.width = "100%";
    porcentajeElemento.textContent = "100% completado";
    numeroElemento.textContent = "Práctica finalizada";

    const calificacion = (aciertos / totalEjercicios) * 10;

    document.getElementById("calificacion").textContent =
        `${aciertos} / ${totalEjercicios}`;

    let mensaje = "";
    let consejo = "";

    if (aciertos >= 9) {
        mensaje = "¡Excelente dominio de los temas!";
        consejo = "Tus respuestas demuestran que comprendiste muy bien los contenidos.";
    } else if (aciertos >= 7) {
        mensaje = "¡Muy buen trabajo!";
        consejo = "Continúa practicando para fortalecer tus conocimientos.";
    } else if (aciertos >= 5) {
        mensaje = "¡Vas avanzando!";
        consejo = "Repasa los temas donde tuviste dificultades y vuelve a practicar.";
    } else {
        mensaje = "¡No te rindas!";
        consejo = "Consulta la información del parcial y realiza nuevamente los ejercicios.";
    }

    document.getElementById("mensajeResultado").textContent = mensaje;
    document.getElementById("consejoResultado").textContent = consejo;

    resultado.classList.add("visible");
}

document.getElementById("btnReiniciar").addEventListener("click", () => {
    iniciarEjercicios();
});

iniciarEjercicios();