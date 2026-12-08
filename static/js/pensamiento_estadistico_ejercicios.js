/* =====================================
   PENSAMIENTO ESTADISTICO - EJERCICIOS
   BANCO DE PREGUNTAS
===================================== */

const bancoPreguntas = [

    {
        categoria: "Media aritmética",
        pregunta: "¿Cuál es la media de los números 4, 6 y 8?",
        opciones: ["5", "6", "7", "8"],
        respuesta: 1,
        explicacion: "Se suman los valores (4 + 6 + 8 = 18) y se divide entre 3. El resultado es 6."
    },

    {
        categoria: "Media aritmética",
        pregunta: "¿Cuál es el promedio de 10, 20, 30 y 40?",
        opciones: ["20", "25", "30", "35"],
        respuesta: 1,
        explicacion: "La suma es 100. Al dividir entre los cuatro datos obtenemos 25."
    },

    {
        categoria: "Mediana",
        pregunta: "¿Cuál es la mediana de 2, 5, 7, 9 y 12?",
        opciones: ["5", "7", "9", "12"],
        respuesta: 1,
        explicacion: "La mediana es el dato central cuando los valores están ordenados. En este caso es 7."
    },

    {
        categoria: "Mediana",
        pregunta: "¿Cuál es la mediana de 3, 5, 8 y 10?",
        opciones: ["5", "6.5", "8", "7"],
        respuesta: 1,
        explicacion: "Hay dos valores centrales: 5 y 8. Se suman y se dividen entre 2: 13 / 2 = 6.5."
    },

    {
        categoria: "Moda",
        pregunta: "En los datos 2, 3, 3, 4, 5, 3, ¿cuál es la moda?",
        opciones: ["2", "3", "4", "5"],
        respuesta: 1,
        explicacion: "La moda es el valor que más veces aparece. El número 3 aparece tres veces."
    },

    {
        categoria: "Rango",
        pregunta: "¿Cuál es el rango de los datos 5, 9, 12 y 18?",
        opciones: ["9", "12", "13", "18"],
        respuesta: 2,
        explicacion: "El rango se obtiene restando el dato menor al mayor: 18 - 5 = 13."
    },

    {
        categoria: "Probabilidad",
        pregunta: "Al lanzar una moneda, ¿cuál es la probabilidad de obtener cara?",
        opciones: ["25%", "50%", "75%", "100%"],
        respuesta: 1,
        explicacion: "Hay dos resultados igualmente posibles. La probabilidad de cara es 1/2, equivalente al 50%."
    },

    {
        categoria: "Probabilidad",
        pregunta: "En una bolsa hay 3 bolas rojas y 2 azules. ¿Cuál es la probabilidad de sacar una roja?",
        opciones: ["20%", "40%", "60%", "80%"],
        respuesta: 2,
        explicacion: "Hay 3 bolas rojas de un total de 5. La probabilidad es 3/5 = 60%."
    },

    {
        categoria: "Población",
        pregunta: "¿Qué representa la población en un estudio estadístico?",
        opciones: [
            "Una parte de los datos",
            "El conjunto total de elementos estudiados",
            "Solo los resultados",
            "Una gráfica"
        ],
        respuesta: 1,
        explicacion: "La población es el conjunto completo de individuos o elementos que se desean estudiar."
    },

    {
        categoria: "Muestra",
        pregunta: "¿Qué es una muestra estadística?",
        opciones: [
            "Una parte representativa de la población",
            "Todos los resultados posibles",
            "El promedio de los datos",
            "Una tabla de frecuencias"
        ],
        respuesta: 0,
        explicacion: "Una muestra es un subconjunto de la población que se utiliza para realizar un estudio."
    },

    {
        categoria: "Variables",
        pregunta: "¿Cuál de los siguientes ejemplos es una variable cualitativa?",
        opciones: [
            "Edad",
            "Estatura",
            "Color de ojos",
            "Peso"
        ],
        respuesta: 2,
        explicacion: "El color de ojos describe una característica o categoría, no una cantidad numérica."
    },

    {
        categoria: "Variables",
        pregunta: "¿Cuál es un ejemplo de variable cuantitativa?",
        opciones: [
            "Tipo de música",
            "Nacionalidad",
            "Número de hermanos",
            "Color favorito"
        ],
        respuesta: 2,
        explicacion: "El número de hermanos se expresa mediante una cantidad numérica."
    },

    {
        categoria: "Frecuencia",
        pregunta: "¿Qué indica la frecuencia absoluta?",
        opciones: [
            "El valor más grande",
            "Cuántas veces aparece un dato",
            "El promedio",
            "La diferencia entre datos"
        ],
        respuesta: 1,
        explicacion: "La frecuencia absoluta cuenta el número de veces que aparece un valor."
    },

    {
        categoria: "Gráficas",
        pregunta: "¿Qué tipo de gráfica utiliza barras para comparar categorías?",
        opciones: [
            "Gráfica de barras",
            "Gráfica circular",
            "Histograma",
            "Gráfica lineal"
        ],
        respuesta: 0,
        explicacion: "La gráfica de barras permite comparar cantidades entre diferentes categorías."
    },

    {
        categoria: "Gráficas",
        pregunta: "¿Qué gráfica es útil para mostrar partes de un total?",
        opciones: [
            "Gráfica lineal",
            "Gráfica circular",
            "Histograma",
            "Diagrama de dispersión"
        ],
        respuesta: 1,
        explicacion: "La gráfica circular representa las proporciones de cada categoría respecto al total."
    },

    {
        categoria: "Estadística",
        pregunta: "¿Para qué sirve principalmente la estadística?",
        opciones: [
            "Para decorar documentos",
            "Para recopilar, organizar y analizar datos",
            "Para inventar resultados",
            "Para eliminar información"
        ],
        respuesta: 1,
        explicacion: "La estadística permite estudiar datos y obtener conclusiones útiles."
    },

    {
        categoria: "Rango",
        pregunta: "Si el valor menor es 8 y el mayor es 21, ¿cuál es el rango?",
        opciones: ["11", "12", "13", "14"],
        respuesta: 2,
        explicacion: "Se resta el valor menor al mayor: 21 - 8 = 13."
    },

    {
        categoria: "Media aritmética",
        pregunta: "Un estudiante obtuvo 8, 9 y 10. ¿Cuál es su promedio?",
        opciones: ["8", "9", "9.5", "10"],
        respuesta: 1,
        explicacion: "Se suman las calificaciones (8 + 9 + 10 = 27) y se divide entre 3. El promedio es 9."
    },

    {
        categoria: "Probabilidad",
        pregunta: "¿Cuál es la probabilidad de obtener un número par al lanzar un dado común?",
        opciones: ["1/6", "2/6", "3/6", "5/6"],
        respuesta: 2,
        explicacion: "Los resultados pares son 2, 4 y 6. Son 3 resultados de 6 posibles: 3/6."
    },

    {
        categoria: "Medidas estadísticas",
        pregunta: "¿Qué medida representa el valor que aparece con mayor frecuencia?",
        opciones: ["Media", "Mediana", "Moda", "Rango"],
        respuesta: 2,
        explicacion: "La moda identifica el dato que se repite más veces en un conjunto."
    }

];

/* =====================================
   VARIABLES DEL JUEGO
===================================== */

let ejerciciosActuales = [];
let respuestasUsuario = [];
let calificado = false;

const TOTAL_EJERCICIOS = 10;

/* =====================================
   MEZCLAR ELEMENTOS
===================================== */

function mezclarArray(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

/* =====================================
   GENERAR EJERCICIOS
===================================== */

function generarEjercicios() {

    const preguntasMezcladas = mezclarArray(bancoPreguntas);

    ejerciciosActuales = preguntasMezcladas
        .slice(0, TOTAL_EJERCICIOS)
        .map(pregunta => {

            const opcionesMezcladas = mezclarArray(
                pregunta.opciones.map((texto, indice) => ({
                    texto: texto,
                    esCorrecta: indice === pregunta.respuesta
                }))
            );

            return {
                categoria: pregunta.categoria,
                pregunta: pregunta.pregunta,
                opciones: opcionesMezcladas,
                explicacion: pregunta.explicacion,
                respuestaCorrecta: opcionesMezcladas.findIndex(
                    opcion => opcion.esCorrecta
                )
            };
        });

    respuestasUsuario = new Array(TOTAL_EJERCICIOS).fill(null);

    calificado = false;
}
/* =====================================
   MOSTRAR EJERCICIOS
===================================== */

function mostrarEjercicios() {

    const contenedor = document.getElementById("contenedorPreguntas");

    contenedor.innerHTML = "";

    ejerciciosActuales.forEach((ejercicio, indice) => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "pregunta";

        let opcionesHTML = "";

        ejercicio.opciones.forEach((opcion, numero) => {

            const letra = String.fromCharCode(65 + numero);

            opcionesHTML += `
                <button
                    type="button"
                    class="opcion"
                    data-pregunta="${indice}"
                    data-opcion="${numero}">

                    <span class="letra-opcion">${letra}</span>

                    <span>${opcion.texto}</span>

                </button>
            `;
        });

        tarjeta.innerHTML = `
            <div class="pregunta-cabecera">

                <span class="numero-pregunta">
                    PREGUNTA ${indice + 1}
                </span>

                <span class="categoria-pregunta">
                    ${ejercicio.categoria}
                </span>

            </div>

            <h3>${ejercicio.pregunta}</h3>

            <div class="opciones">
                ${opcionesHTML}
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });

    document.getElementById("btnCalificar").disabled = true;
    document.getElementById("btnCalificar").hidden = false;
    document.getElementById("btnNuevo").hidden = true;

    document.getElementById("resultado").hidden = true;

    actualizarProgreso();
}

/* =====================================
   SELECCIONAR RESPUESTA
===================================== */

function seleccionarRespuesta(pregunta, opcion) {

    if (calificado) return;

    respuestasUsuario[pregunta] = opcion;

    const botones = document.querySelectorAll(
        `.opcion[data-pregunta="${pregunta}"]`
    );

    botones.forEach(boton => {

        boton.classList.remove("seleccionada");

        if (Number(boton.dataset.opcion) === opcion) {
            boton.classList.add("seleccionada");
        }
    });

    actualizarProgreso();
}

/* =====================================
   ACTUALIZAR PROGRESO
===================================== */

function actualizarProgreso() {

    const contestadas = respuestasUsuario.filter(
        respuesta => respuesta !== null
    ).length;

    document.getElementById("progreso").textContent =
        `${contestadas} / ${TOTAL_EJERCICIOS}`;

    const porcentaje = (
        contestadas / TOTAL_EJERCICIOS
    ) * 100;

    document.getElementById("barraProgreso").style.width =
        `${porcentaje}%`;

    document.getElementById("btnCalificar").disabled =
        contestadas !== TOTAL_EJERCICIOS || calificado;
}

/* =====================================
   CALIFICAR RESPUESTAS
===================================== */

function calificarEjercicios() {

    if (calificado) return;

    const contestadas = respuestasUsuario.filter(
        respuesta => respuesta !== null
    ).length;

    if (contestadas !== TOTAL_EJERCICIOS) {
        alert("Contesta todos los ejercicios antes de calificar.");
        return;
    }

    calificado = true;

    let aciertos = 0;

    ejerciciosActuales.forEach((ejercicio, indice) => {

        if (
            respuestasUsuario[indice] ===
            ejercicio.respuestaCorrecta
        ) {
            aciertos++;
        }
    });

    mostrarResultado(aciertos);
    bloquearRespuestas();
}

/* =====================================
   MOSTRAR RESULTADOS
===================================== */

function mostrarResultado(aciertos) {

    const resultado = document.getElementById("resultado");

    const calificacion = document.getElementById("calificacion");
    const mensaje = document.getElementById("mensajeResultado");
    const resumen = document.getElementById("resumenResultado");
    const revision = document.getElementById("revision");

    calificacion.textContent = `${aciertos} / ${TOTAL_EJERCICIOS}`;

    const porcentaje = aciertos * 10;

    if (aciertos === 10) {

        mensaje.textContent = "¡Excelente trabajo!";

        resumen.textContent =
            "Respondiste correctamente todos los ejercicios. Dominas muy bien estos temas.";

    } else if (aciertos >= 8) {

        mensaje.textContent = "¡Muy buen resultado!";

        resumen.textContent =
            "Tienes un gran dominio de los conceptos estadísticos. Sigue practicando.";

    } else if (aciertos >= 6) {

        mensaje.textContent = "¡Vas por buen camino!";

        resumen.textContent =
            "Comprendes varios conceptos, pero todavía puedes reforzar algunos temas.";

    } else if (aciertos >= 4) {

        mensaje.textContent = "Puedes mejorar.";

        resumen.textContent =
            "Repasa los conceptos y vuelve a intentarlo. Cada práctica ayuda a aprender.";

    } else {

        mensaje.textContent = "¡No te rindas!";

        resumen.textContent =
            "Te recomendamos revisar la información antes de realizar otra ronda.";

    }

    revision.innerHTML = "";

    ejerciciosActuales.forEach((ejercicio, indice) => {

        const respuestaElegida = respuestasUsuario[indice];

        const correcta = ejercicio.respuestaCorrecta;

        const fueCorrecta = respuestaElegida === correcta;

        const textoElegido =
            ejercicio.opciones[respuestaElegida].texto;

        const textoCorrecto =
            ejercicio.opciones[correcta].texto;

        const tarjeta = document.createElement("article");

        tarjeta.className = fueCorrecta
            ? "revision-item correcta"
            : "revision-item incorrecta";

        tarjeta.innerHTML = `
            <h4>
                ${fueCorrecta ? "✓ Correcta" : "✗ Incorrecta"}
                — Pregunta ${indice + 1}
            </h4>

            <p>
                <strong>Pregunta:</strong>
                ${ejercicio.pregunta}
            </p>

            <p>
                <strong>Tu respuesta:</strong>
                ${textoElegido}
            </p>

            <p>
                <strong>Respuesta correcta:</strong>
                ${textoCorrecto}
            </p>

            <p>
                <strong>Explicación:</strong>
                ${ejercicio.explicacion}
            </p>
        `;

        revision.appendChild(tarjeta);
    });

    resultado.hidden = false;

    document.getElementById("btnCalificar").hidden = true;
    document.getElementById("btnNuevo").hidden = false;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =====================================
   BLOQUEAR RESPUESTAS
===================================== */

function bloquearRespuestas() {

    document.querySelectorAll(".opcion").forEach(boton => {

        boton.disabled = true;

        const pregunta = Number(boton.dataset.pregunta);
        const opcion = Number(boton.dataset.opcion);

        if (
            ejerciciosActuales[pregunta].respuestaCorrecta === opcion
        ) {
            boton.classList.add("seleccionada");
        }
    });
}

/* =====================================
   INICIAR UNA RONDA
===================================== */

function iniciarRonda() {

    generarEjercicios();

    mostrarEjercicios();

    document.getElementById("zona-ejercicios").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =====================================
   EVENTOS
===================================== */

document.addEventListener("click", function(event) {

    const botonOpcion = event.target.closest(".opcion");

    if (botonOpcion) {

        const pregunta = Number(botonOpcion.dataset.pregunta);
        const opcion = Number(botonOpcion.dataset.opcion);

        seleccionarRespuesta(pregunta, opcion);
    }

});

/* COMENZAR */

document.getElementById("btnComenzar").addEventListener(
    "click",
    iniciarRonda
);

/* CALIFICAR */

document.getElementById("btnCalificar").addEventListener(
    "click",
    calificarEjercicios
);

/* NUEVA RONDA */

document.getElementById("btnNuevo").addEventListener(
    "click",
    iniciarRonda
);