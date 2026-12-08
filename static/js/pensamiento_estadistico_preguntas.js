/* =====================================
   PENSAMIENTO ESTADISTICO - PREGUNTAS
   BANCO DE PREGUNTAS TEORICAS
===================================== */

const bancoPreguntas = [

    {
        categoria: "Conceptos básicos",
        pregunta: "¿Qué es la estadística?",
        opciones: [
            "Una rama que estudia únicamente figuras",
            "Una disciplina que recopila, organiza y analiza datos",
            "Un método para realizar dibujos",
            "Una operación de multiplicación"
        ],
        respuesta: 1,
        explicacion: "La estadística es una disciplina que permite recopilar, organizar, analizar e interpretar datos para obtener conclusiones."
    },

    {
        categoria: "Conceptos básicos",
        pregunta: "¿Cuál es uno de los principales objetivos de la estadística?",
        opciones: [
            "Eliminar todos los datos",
            "Crear información sin comprobarla",
            "Facilitar la interpretación de información",
            "Evitar las investigaciones"
        ],
        respuesta: 2,
        explicacion: "La estadística ayuda a comprender información y tomar decisiones mediante el análisis de datos."
    },

    {
        categoria: "Población",
        pregunta: "¿Qué es una población estadística?",
        opciones: [
            "El conjunto total de elementos que se estudian",
            "Un grupo de resultados incorrectos",
            "Una gráfica de barras",
            "Una operación matemática"
        ],
        respuesta: 0,
        explicacion: "La población es el conjunto completo de personas, objetos o elementos que forman parte de una investigación."
    },

    {
        categoria: "Muestra",
        pregunta: "¿Qué representa una muestra estadística?",
        opciones: [
            "Todos los datos posibles",
            "Una parte de la población seleccionada para estudiar",
            "El resultado de una división",
            "Una categoría de una gráfica"
        ],
        respuesta: 1,
        explicacion: "Una muestra es una parte de la población que se selecciona para obtener información sobre el conjunto."
    },

    {
        categoria: "Variables",
        pregunta: "¿Qué es una variable estadística?",
        opciones: [
            "Un dato que nunca cambia",
            "Una operación para sumar valores",
            "Una característica que puede tomar diferentes valores",
            "Una representación gráfica"
        ],
        respuesta: 2,
        explicacion: "Una variable es una característica que puede cambiar entre los individuos o elementos estudiados."
    },

    {
        categoria: "Variables",
        pregunta: "¿Qué caracteriza a una variable cualitativa?",
        opciones: [
            "Describe cualidades o categorías",
            "Siempre representa cantidades",
            "Solo utiliza números decimales",
            "Mide distancias"
        ],
        respuesta: 0,
        explicacion: "Las variables cualitativas expresan características o categorías, como el color, la nacionalidad o el tipo de música."
    },

    {
        categoria: "Variables",
        pregunta: "¿Qué caracteriza a una variable cuantitativa?",
        opciones: [
            "Describe únicamente colores",
            "Representa cantidades numéricas",
            "No puede medirse",
            "Solo expresa opiniones"
        ],
        respuesta: 1,
        explicacion: "Las variables cuantitativas representan cantidades que pueden contarse o medirse, como la edad o la estatura."
    },

    {
        categoria: "Frecuencia",
        pregunta: "¿Qué es la frecuencia absoluta?",
        opciones: [
            "El promedio de los datos",
            "La diferencia entre el mayor y el menor",
            "El número de veces que aparece un dato",
            "El valor central"
        ],
        respuesta: 2,
        explicacion: "La frecuencia absoluta indica cuántas veces se repite un valor dentro de un conjunto de datos."
    },

    {
        categoria: "Frecuencia",
        pregunta: "¿Para qué sirve una tabla de frecuencias?",
        opciones: [
            "Para organizar y resumir datos",
            "Para cambiar los resultados",
            "Para eliminar categorías",
            "Para sustituir una investigación"
        ],
        respuesta: 0,
        explicacion: "Una tabla de frecuencias organiza los valores y muestra cuántas veces aparece cada uno."
    },

    {
        categoria: "Gráficas",
        pregunta: "¿Cuál es la función principal de una gráfica estadística?",
        opciones: [
            "Decorar una página",
            "Representar visualmente los datos",
            "Cambiar las cantidades",
            "Ocultar información"
        ],
        respuesta: 1,
        explicacion: "Las gráficas permiten visualizar y comparar información de una manera más clara."
    },

    {
        categoria: "Gráficas",
        pregunta: "¿Qué representa una gráfica circular?",
        opciones: [
            "La evolución de un dato en el tiempo",
            "La relación entre dos variables",
            "Las partes de un total",
            "Únicamente valores negativos"
        ],
        respuesta: 2,
        explicacion: "Una gráfica circular divide un círculo en sectores para representar proporciones de un total."
    },

    {
        categoria: "Gráficas",
        pregunta: "¿Para qué se utiliza principalmente una gráfica lineal?",
        opciones: [
            "Para mostrar cambios o tendencias",
            "Para representar únicamente categorías",
            "Para calcular la moda",
            "Para ordenar nombres"
        ],
        respuesta: 0,
        explicacion: "La gráfica lineal permite observar cómo cambian los datos, especialmente a través del tiempo."
    },

    {
        categoria: "Media",
        pregunta: "¿Qué representa la media aritmética?",
        opciones: [
            "El dato que más se repite",
            "El promedio de un conjunto de datos",
            "El valor más pequeño",
            "La diferencia entre dos valores"
        ],
        respuesta: 1,
        explicacion: "La media se obtiene sumando todos los valores y dividiendo el resultado entre la cantidad de datos."
    },

    {
        categoria: "Mediana",
        pregunta: "¿Qué es la mediana?",
        opciones: [
            "El valor que más se repite",
            "La suma de todos los valores",
            "El valor central de los datos ordenados",
            "El valor más grande"
        ],
        respuesta: 2,
        explicacion: "La mediana es el valor que ocupa la posición central cuando los datos se encuentran ordenados."
    },

    {
        categoria: "Moda",
        pregunta: "¿Qué identifica la moda en un conjunto de datos?",
        opciones: [
            "El valor que aparece con mayor frecuencia",
            "El promedio de todos los valores",
            "La diferencia entre los extremos",
            "El número de categorías"
        ],
        respuesta: 0,
        explicacion: "La moda es el dato que se presenta más veces. Un conjunto puede tener una moda, varias o ninguna."
    },

    {
        categoria: "Dispersión",
        pregunta: "¿Qué indica el rango estadístico?",
        opciones: [
            "El valor central",
            "La diferencia entre el valor máximo y el mínimo",
            "La cantidad de categorías",
            "El promedio de los datos"
        ],
        respuesta: 1,
        explicacion: "El rango es una medida de dispersión que se calcula restando el valor mínimo al valor máximo."
    },

    {
        categoria: "Probabilidad",
        pregunta: "¿Qué estudia la probabilidad?",
        opciones: [
            "La organización de textos",
            "La clasificación de colores",
            "La posibilidad de que ocurra un evento",
            "La cantidad de personas de una población"
        ],
        respuesta: 2,
        explicacion: "La probabilidad estudia qué tan posible es que ocurra un evento determinado."
    },

    {
        categoria: "Probabilidad",
        pregunta: "¿Qué significa que un evento tenga una probabilidad de 100%?",
        opciones: [
            "Que es imposible",
            "Que es seguro que ocurra",
            "Que tiene pocas posibilidades",
            "Que no puede calcularse"
        ],
        respuesta: 1,
        explicacion: "Una probabilidad del 100% representa un evento seguro dentro de las condiciones establecidas."
    },

    {
        categoria: "Investigación",
        pregunta: "¿Cuál es una forma de recopilar datos en una investigación?",
        opciones: [
            "Inventar resultados",
            "Ignorar a los participantes",
            "Eliminar las respuestas",
            "Aplicar encuestas"
        ],
        respuesta: 3,
        explicacion: "Las encuestas son una técnica de recolección de datos que permite obtener respuestas de los participantes."
    },

    {
        categoria: "Interpretación",
        pregunta: "¿Por qué es importante interpretar correctamente los datos?",
        opciones: [
            "Para obtener conclusiones fundamentadas",
            "Para modificar los resultados",
            "Para evitar analizar información",
            "Para garantizar cualquier resultado"
        ],
        respuesta: 0,
        explicacion: "Una interpretación adecuada permite obtener conclusiones basadas en la información recopilada y evitar conclusiones equivocadas."
    }

];

/* =====================================
   VARIABLES DEL CUESTIONARIO
===================================== */

let preguntasActuales = [];
let respuestasUsuario = [];
let calificado = false;

const TOTAL_PREGUNTAS = 10;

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
   GENERAR PREGUNTAS ALEATORIAS
===================================== */

function generarPreguntas() {

    const preguntasMezcladas = mezclarArray(bancoPreguntas);

    preguntasActuales = preguntasMezcladas
        .slice(0, TOTAL_PREGUNTAS)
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

    respuestasUsuario = new Array(TOTAL_PREGUNTAS).fill(null);

    calificado = false;
}
/* =====================================
   MOSTRAR PREGUNTAS
===================================== */

function mostrarPreguntas() {

    const contenedor = document.getElementById("contenedorPreguntas");

    contenedor.innerHTML = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "pregunta";

        let opcionesHTML = "";

        pregunta.opciones.forEach((opcion, numero) => {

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
                    ${pregunta.categoria}
                </span>

            </div>

            <h3>${pregunta.pregunta}</h3>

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
        `${contestadas} / ${TOTAL_PREGUNTAS}`;

    const porcentaje =
        (contestadas / TOTAL_PREGUNTAS) * 100;

    document.getElementById("barraProgreso").style.width =
        `${porcentaje}%`;

    document.getElementById("btnCalificar").disabled =
        contestadas !== TOTAL_PREGUNTAS || calificado;
}

/* =====================================
   CALIFICAR CUESTIONARIO
===================================== */

function calificarPreguntas() {

    if (calificado) return;

    const contestadas = respuestasUsuario.filter(
        respuesta => respuesta !== null
    ).length;

    if (contestadas !== TOTAL_PREGUNTAS) {

        alert("Debes responder todas las preguntas antes de finalizar.");

        return;
    }

    calificado = true;

    let aciertos = 0;

    preguntasActuales.forEach((pregunta, indice) => {

        if (
            respuestasUsuario[indice] ===
            pregunta.respuestaCorrecta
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

    calificacion.textContent =
        `${aciertos} / ${TOTAL_PREGUNTAS}`;

    if (aciertos === 10) {

        mensaje.textContent = "¡Excelente dominio del tema!";

        resumen.textContent =
            "Respondiste correctamente todas las preguntas. Demostraste un gran conocimiento de los conceptos estadísticos.";

    } else if (aciertos >= 8) {

        mensaje.textContent = "¡Muy buen trabajo!";

        resumen.textContent =
            "Comprendes muy bien los conceptos principales. Sigue reforzando tus conocimientos.";

    } else if (aciertos >= 6) {

        mensaje.textContent = "¡Buen esfuerzo!";

        resumen.textContent =
            "Tienes una buena base de conocimientos. Repasa las preguntas que se te dificultaron.";

    } else if (aciertos >= 4) {

        mensaje.textContent = "Puedes mejorar.";

        resumen.textContent =
            "Es recomendable estudiar nuevamente algunos conceptos y volver a intentarlo.";

    } else {

        mensaje.textContent = "¡Sigue aprendiendo!";

        resumen.textContent =
            "No te preocupes por el resultado. Revisa las explicaciones y realiza otra ronda para practicar.";

    }

    revision.innerHTML = "";

    preguntasActuales.forEach((pregunta, indice) => {

        const respuestaElegida = respuestasUsuario[indice];

        const respuestaCorrecta = pregunta.respuestaCorrecta;

        const fueCorrecta =
            respuestaElegida === respuestaCorrecta;

        const textoElegido =
            pregunta.opciones[respuestaElegida].texto;

        const textoCorrecto =
            pregunta.opciones[respuestaCorrecta].texto;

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
                ${pregunta.pregunta}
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
                ${pregunta.explicacion}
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
            preguntasActuales[pregunta].respuestaCorrecta === opcion
        ) {
            boton.classList.add("seleccionada");
        }

    });
}

/* =====================================
   INICIAR NUEVA RONDA
===================================== */

function iniciarRonda() {

    generarPreguntas();

    mostrarPreguntas();

    document.getElementById("zona-preguntas").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =====================================
   EVENTOS DE LAS OPCIONES
===================================== */

document.addEventListener("click", function(event) {

    const boton = event.target.closest(".opcion");

    if (boton) {

        const pregunta = Number(boton.dataset.pregunta);

        const opcion = Number(boton.dataset.opcion);

        seleccionarRespuesta(pregunta, opcion);
    }

});

/* =====================================
   BOTON COMENZAR
===================================== */

document.getElementById("btnComenzar").addEventListener(
    "click",
    iniciarRonda
);

/* =====================================
   BOTON CALIFICAR
===================================== */

document.getElementById("btnCalificar").addEventListener(
    "click",
    calificarPreguntas
);

/* =====================================
   BOTON NUEVA RONDA
===================================== */

document.getElementById("btnNuevo").addEventListener(
    "click",
    iniciarRonda
);