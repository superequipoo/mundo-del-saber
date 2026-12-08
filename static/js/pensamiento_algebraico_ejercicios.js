// ==========================================
// PENSAMIENTO ALGEBRAICO - EJERCICIOS
// MUNDO DEL SABER
// PARTE 1 DE 2
// ==========================================

// ELEMENTOS HTML

const panelInicio = document.getElementById("panelInicio");
const panelPregunta = document.getElementById("panelPregunta");
const panelResultados = document.getElementById("panelResultados");

const temaSeleccionado = document.getElementById("temaSeleccionado");

const comenzarBtn = document.getElementById("comenzarBtn");
const comprobarBtn = document.getElementById("comprobarBtn");
const siguienteBtn = document.getElementById("siguienteBtn");
const repetirBtn = document.getElementById("repetirBtn");

const numeroPregunta = document.getElementById("numeroPregunta");
const temaPregunta = document.getElementById("temaPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const operacion = document.getElementById("operacion");
const opciones = document.getElementById("opciones");

const mensaje = document.getElementById("mensaje");
const explicacion = document.getElementById("explicacion");
const textoExplicacion = document.getElementById("textoExplicacion");

const barraProgreso = document.getElementById("barraProgreso");

// VARIABLES GENERALES

let cuestionario = [];
let preguntaActual = 0;
let respuestaSeleccionada = null;
let aciertos = 0;
let errores = 0;

// ==========================================
// ESTADÍSTICAS
// ==========================================

const CLAVE_HISTORIAL = "pensamientoAlgebraicoHistorial";
const CLAVE_ESTADISTICAS = "pensamientoAlgebraicoEstadisticas";

let historial = JSON.parse(
    localStorage.getItem(CLAVE_HISTORIAL) || "[]"
);

let estadisticas = JSON.parse(
    localStorage.getItem(CLAVE_ESTADISTICAS) ||
    '{"contestadas":0,"aciertos":0}'
);

function guardarDatos() {
    localStorage.setItem(
        CLAVE_HISTORIAL,
        JSON.stringify(historial)
    );

    localStorage.setItem(
        CLAVE_ESTADISTICAS,
        JSON.stringify(estadisticas)
    );
}

function actualizarEstadisticas() {

    document.getElementById("totalRespuestas").textContent =
        estadisticas.contestadas;

    document.getElementById("totalAciertos").textContent =
        estadisticas.aciertos;

    let porcentaje = estadisticas.contestadas > 0
        ? Math.round(
            estadisticas.aciertos /
            estadisticas.contestadas * 100
        )
        : 0;

    document.getElementById("porcentaje").textContent =
        porcentaje + "%";
}

actualizarEstadisticas();

// ==========================================
// FUNCIONES GENERALES
// ==========================================

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function mezclar(lista) {

    let copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function crearOpciones(respuesta, distractores) {

    let valores = [
        String(respuesta),
        ...distractores.map(String)
    ];

    valores = [...new Set(valores)];

    let intentos = 0;

    while (valores.length < 4 && intentos < 30) {

        let numero = aleatorio(-20, 30);

        if (!valores.includes(String(numero))) {
            valores.push(String(numero));
        }

        intentos++;
    }

    return mezclar(valores.slice(0, 4));
}

function crearPregunta(
    id,
    categoria,
    enunciado,
    expresion,
    respuesta,
    distractores,
    explicacionTexto
) {

    return {
        id,
        categoria,
        enunciado,
        expresion,
        respuesta: String(respuesta),
        opciones: crearOpciones(respuesta, distractores),
        explicacion: explicacionTexto
    };
}

// ==========================================
// 1. LENGUAJE ALGEBRAICO
// ==========================================

function preguntaLenguaje() {

    let modelos = [

        {
            frase: "El doble de un número.",
            expresion: "2x",
            respuesta: "2x",
            explicacion: "El doble significa multiplicar una cantidad por 2."
        },

        {
            frase: "El triple de un número.",
            expresion: "3x",
            respuesta: "3x",
            explicacion: "El triple se representa multiplicando por 3."
        },

        {
            frase: "Un número aumentado en 8.",
            expresion: "x + 8",
            respuesta: "x + 8",
            explicacion: "Aumentar significa sumar."
        },

        {
            frase: "Un número disminuido en 6.",
            expresion: "x - 6",
            respuesta: "x - 6",
            explicacion: "Disminuir significa restar."
        },

        {
            frase: "La mitad de un número.",
            expresion: "x / 2",
            respuesta: "x / 2",
            explicacion: "La mitad se obtiene dividiendo entre 2."
        },

        {
            frase: "El cuadrado de un número.",
            expresion: "x²",
            respuesta: "x²",
            explicacion: "Elevar al cuadrado significa multiplicar el número por sí mismo."
        },

        {
            frase: "La suma de dos números.",
            expresion: "x + y",
            respuesta: "x + y",
            explicacion: "Se utilizan dos variables para representar los números."
        },

        {
            frase: "El producto de dos números.",
            expresion: "xy",
            respuesta: "xy",
            explicacion: "Producto significa multiplicación."
        }
    ];

    let m = modelos[aleatorio(0, modelos.length - 1)];

    return crearPregunta(
        "lenguaje_" + m.respuesta + "_" + m.frase,
        "Lenguaje algebraico",
        "¿Cómo se representa algebraicamente: " + m.frase,
        "Selecciona la expresión correcta",
        m.respuesta,
        [
            m.respuesta + " + 3",
            "x - y",
            "3x + 2"
        ],
        m.explicacion
    );
}

// ==========================================
// 2. VARIABLES Y COEFICIENTES
// ==========================================

function preguntaElementos() {

    let tipo = aleatorio(1, 4);
    let numero = aleatorio(2, 12);
    let letra = ["x", "y", "a", "b"][aleatorio(0, 3)];

    if (tipo === 1) {

        return crearPregunta(
            "elemento_coef_" + numero + letra,
            "Variables y coeficientes",
            "En la expresión, ¿cuál es el coeficiente?",
            numero + letra + " + 5",
            numero,
            [numero + 1, numero - 1, 5],
            "El coeficiente es el número que multiplica a la variable. En este caso es " + numero + "."
        );
    }

    if (tipo === 2) {

        return crearPregunta(
            "elemento_variable_" + numero + letra,
            "Variables y coeficientes",
            "¿Cuál es la variable de esta expresión?",
            numero + letra + " - 4",
            letra,
            ["4", String(numero), "z"],
            "La variable es la letra que representa un valor. Aquí es " + letra + "."
        );
    }

    if (tipo === 3) {

        return crearPregunta(
            "elemento_constante_" + numero + letra,
            "Variables y coeficientes",
            "Identifica la constante de la expresión.",
            "3" + letra + " + " + numero,
            numero,
            [3, numero + 2, numero - 2],
            "La constante es el número que no está acompañado por una variable."
        );
    }

    return crearPregunta(
        "elemento_exponente_" + numero + letra,
        "Variables y coeficientes",
        "¿Cuál es el exponente de la variable?",
        letra + "^" + numero,
        numero,
        [numero + 1, 1, 2],
        "El exponente indica cuántas veces se multiplica una base por sí misma."
    );
}

// ==========================================
// 3. EVALUACIÓN DE EXPRESIONES
// ==========================================

function preguntaEvaluacion() {

    let a = aleatorio(2, 9);
    let b = aleatorio(1, 10);
    let x = aleatorio(1, 8);

    let tipo = aleatorio(1, 4);

    let respuesta;
    let expresion;
    let procedimiento;

    if (tipo === 1) {

        respuesta = a * x + b;
        expresion = a + "x + " + b;

        procedimiento =
            a + "(" + x + ") + " + b +
            " = " + (a * x) + " + " + b +
            " = " + respuesta;
    }

    if (tipo === 2) {

        respuesta = a * x - b;
        expresion = a + "x - " + b;

        procedimiento =
            a + "(" + x + ") - " + b +
            " = " + (a * x) + " - " + b +
            " = " + respuesta;
    }

    if (tipo === 3) {

        respuesta = x * x + b;
        expresion = "x² + " + b;

        procedimiento =
            x + "² + " + b +
            " = " + (x * x) + " + " + b +
            " = " + respuesta;
    }

    if (tipo === 4) {

        respuesta = (a + b) * x;
        expresion = "(" + a + " + " + b + ")x";

        procedimiento =
            "(" + a + " + " + b + ")(" + x + ")" +
            " = " + (a + b) + " × " + x +
            " = " + respuesta;
    }

    return crearPregunta(
        "evaluacion_" + expresion + "_x" + x,
        "Evaluación de expresiones",
        "Si x = " + x + ", ¿cuál es el resultado?",
        expresion,
        respuesta,
        [
            respuesta + 2,
            respuesta - 3,
            respuesta + 5
        ],
        "Sustituye x por " + x + " y realiza las operaciones: " +
        procedimiento + "."
    );
}

// ==========================================
// 4. REDUCCIÓN DE TÉRMINOS SEMEJANTES
// ==========================================

function preguntaReduccion() {

    let a = aleatorio(2, 9);
    let b = aleatorio(1, 8);
    let c = aleatorio(1, 8);

    let x = ["x", "y", "a"][aleatorio(0, 2)];

    let tipo = aleatorio(1, 3);

    let respuesta;
    let expresion;
    let pasos;

    if (tipo === 1) {

        respuesta = a + b;
        expresion = a + x + " + " + b + x;

        pasos =
            a + " + " + b + " = " + respuesta +
            ", por lo tanto queda " + respuesta + x + ".";
    }

    if (tipo === 2) {

        respuesta = a - b;
        expresion = a + x + " - " + b + x;

        pasos =
            a + " - " + b + " = " + respuesta +
            ", por lo tanto queda " + respuesta + x + ".";
    }

    if (tipo === 3) {

        respuesta = a + b + c;

        expresion =
            a + x + " + " + b + x + " + " + c + x;

        pasos =
            a + " + " + b + " + " + c +
            " = " + respuesta +
            ", por lo tanto queda " + respuesta + x + ".";
    }

    let respuestaFinal = respuesta + x;

    return crearPregunta(
        "reduccion_" + expresion,
        "Términos semejantes",
        "Simplifica la siguiente expresión:",
        expresion,
        respuestaFinal,
        [
            (respuesta + 1) + x,
            (respuesta - 1) + x,
            respuesta + " + " + x
        ],
        "Se suman o restan los coeficientes y se conserva la variable. " +
        pasos
    );
}

// ==========================================
// 5. PATRONES Y SUCESIONES
// ==========================================

function preguntaSucesiones() {

    let inicio = aleatorio(1, 15);
    let diferencia = aleatorio(2, 7);

    let sucesion = [];

    for (let i = 0; i < 4; i++) {

        sucesion.push(inicio + diferencia * i);
    }

    let respuesta = inicio + diferencia * 4;

    return crearPregunta(
        "sucesion_" + inicio + "_" + diferencia,
        "Patrones y sucesiones",
        "Observa la sucesión. ¿Qué número continúa?",
        sucesion.join(", ") + ", ...",
        respuesta,
        [
            respuesta + diferencia,
            respuesta - 1,
            respuesta + 2
        ],
        "La sucesión aumenta de " + diferencia +
        " en " + diferencia + ". Por eso, " +
        sucesion[3] + " + " + diferencia + " = " + respuesta + "."
    );
}
// ==========================================
// PENSAMIENTO ALGEBRAICO - EJERCICIOS
// PARTE 2 DE 2
// ==========================================

// ==========================================
// 6. ECUACIONES
// ==========================================

function preguntaEcuaciones() {

    let x = aleatorio(2, 15);
    let a = aleatorio(2, 8);
    let b = aleatorio(1, 12);

    let tipo = aleatorio(1, 3);

    let expresion;
    let procedimiento;

    if (tipo === 1) {

        expresion = "x + " + b + " = " + (x + b);

        procedimiento =
            "x = " + (x + b) + " - " + b +
            " = " + x;
    }

    if (tipo === 2) {

        expresion = "x - " + b + " = " + (x - b);

        procedimiento =
            "x = " + (x - b) + " + " + b +
            " = " + x;
    }

    if (tipo === 3) {

        expresion = a + "x = " + (a * x);

        procedimiento =
            "x = " + (a * x) + " ÷ " + a +
            " = " + x;
    }

    return crearPregunta(
        "ecuacion_" + expresion,
        "Ecuaciones",
        "Encuentra el valor de x:",
        expresion,
        x,
        [x + 1, x - 1, x + 2],
        "Despejamos la incógnita realizando la operación contraria. " +
        procedimiento + "."
    );
}

// ==========================================
// 7. EXPONENTES
// ==========================================

function preguntaPotencias() {

    let base = aleatorio(2, 5);
    let exponente = aleatorio(2, 4);

    let respuesta = Math.pow(base, exponente);

    return crearPregunta(
        "potencia_" + base + "_" + exponente,
        "Exponentes",
        "Resuelve la siguiente potencia:",
        base + "^" + exponente,
        respuesta,
        [
            respuesta + base,
            respuesta - 2,
            base * exponente
        ],
        "Una potencia representa una multiplicación repetida: " +
        Array(exponente).fill(base).join(" × ") +
        " = " + respuesta + "."
    );
}

// ==========================================
// GENERADOR DE PREGUNTAS
// ==========================================

const generadores = {

    lenguaje: preguntaLenguaje,
    elementos: preguntaElementos,
    evaluacion: preguntaEvaluacion,
    reduccion: preguntaReduccion,
    sucesiones: preguntaSucesiones,
    ecuaciones: preguntaEcuaciones,
    potencias: preguntaPotencias

};

function generarPregunta(tema) {

    if (tema === "todos") {

        let claves = Object.keys(generadores);

        let categoria =
            claves[aleatorio(0, claves.length - 1)];

        return generadores[categoria]();
    }

    return generadores[tema]();
}

// ==========================================
// CREAR CUESTIONARIO SIN REPETICIONES
// ==========================================

function generarCuestionario() {

    let tema = temaSeleccionado.value;

    let nuevasPreguntas = [];
    let idsTemporales = new Set();

    let intentos = 0;

    const MAXIMO = 10;

    while (
        nuevasPreguntas.length < MAXIMO &&
        intentos < 3000
    ) {

        intentos++;

        let pregunta = generarPregunta(tema);

        if (
            !historial.includes(pregunta.id) &&
            !idsTemporales.has(pregunta.id)
        ) {

            nuevasPreguntas.push(pregunta);
            idsTemporales.add(pregunta.id);
        }
    }

    if (nuevasPreguntas.length < MAXIMO) {

        alert(
            "Ya se han utilizado muchas preguntas de este tema. " +
            "Puedes elegir otro tema o borrar el historial de este navegador."
        );

        return false;
    }

    historial.push(...idsTemporales);

    historial = historial.slice(-250);

    guardarDatos();

    return nuevasPreguntas;
}

// ==========================================
// INICIAR CUESTIONARIO
// ==========================================

function iniciarCuestionario() {

    let nuevas = generarCuestionario();

    if (!nuevas) return;

    cuestionario = nuevas;

    preguntaActual = 0;
    aciertos = 0;
    errores = 0;

    panelInicio.classList.add("oculto");
    panelResultados.classList.add("oculto");

    panelPregunta.classList.remove("oculto");

    mostrarPregunta();

    panelPregunta.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    let pregunta = cuestionario[preguntaActual];

    respuestaSeleccionada = null;

    numeroPregunta.textContent =
        "Pregunta " + (preguntaActual + 1) +
        " de " + cuestionario.length;

    temaPregunta.textContent = pregunta.categoria;

    textoPregunta.textContent = pregunta.enunciado;
    operacion.textContent = pregunta.expresion;

    barraProgreso.style.width =
        (preguntaActual / cuestionario.length * 100) + "%";

    mensaje.textContent = "";
    mensaje.className = "mensaje";

    explicacion.classList.add("oculto");

    comprobarBtn.classList.remove("oculto");
    siguienteBtn.classList.add("oculto");

    opciones.innerHTML = "";

    let respuestas = mezclar(pregunta.opciones);

    respuestas.forEach((respuesta) => {

        let boton = document.createElement("button");

        boton.type = "button";
        boton.className = "opcion";
        boton.textContent = respuesta;

        boton.addEventListener("click", () => {

            if (comprobarBtn.classList.contains("oculto")) {
                return;
            }

            respuestaSeleccionada = respuesta;

            document.querySelectorAll(".opcion").forEach(opcion => {
                opcion.classList.remove("seleccionada");
            });

            boton.classList.add("seleccionada");
        });

        opciones.appendChild(boton);
    });
}

// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta() {

    if (respuestaSeleccionada === null) {

        mensaje.textContent =
            "Selecciona una respuesta primero.";

        mensaje.className = "mensaje error";

        return;
    }

    let pregunta = cuestionario[preguntaActual];

    let correcta =
        respuestaSeleccionada === pregunta.respuesta;

    let botones = document.querySelectorAll(".opcion");

    botones.forEach(boton => {

        boton.disabled = true;

        if (boton.textContent === pregunta.respuesta) {
            boton.classList.add("correcta");
        }

        if (
            boton.textContent === respuestaSeleccionada &&
            !correcta
        ) {
            boton.classList.add("incorrecta");
        }
    });

    estadisticas.contestadas++;

    if (correcta) {

        aciertos++;
        estadisticas.aciertos++;

        mensaje.textContent =
            "¡Correcto! Excelente trabajo.";

        mensaje.className = "mensaje acierto";

    } else {

        errores++;

        mensaje.textContent =
            "Respuesta incorrecta. La respuesta correcta es: " +
            pregunta.respuesta;

        mensaje.className = "mensaje error";
    }

    guardarDatos();
    actualizarEstadisticas();

    textoExplicacion.textContent =
        pregunta.explicacion;

    explicacion.classList.remove("oculto");

    comprobarBtn.classList.add("oculto");
    siguienteBtn.classList.remove("oculto");
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function siguientePregunta() {

    preguntaActual++;

    if (preguntaActual < cuestionario.length) {

        mostrarPregunta();

        panelPregunta.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } else {

        finalizarCuestionario();
    }
}

// ==========================================
// RESULTADOS FINALES
// ==========================================

function finalizarCuestionario() {

    panelPregunta.classList.add("oculto");

    panelResultados.classList.remove("oculto");

    let total = cuestionario.length;

    let porcentaje = Math.round(
        (aciertos / total) * 100
    );

    document.getElementById("calificacion").textContent =
        porcentaje + "%";

    document.getElementById("resultadoAciertos").textContent =
        aciertos;

    document.getElementById("resultadoErrores").textContent =
        errores;

    document.getElementById("resultadoTotal").textContent =
        total;

    let mensajeFinal =
        document.getElementById("mensajeFinal");

    if (porcentaje >= 90) {

        mensajeFinal.textContent =
            "¡Excelente! Dominas muy bien estos conceptos algebraicos.";

    } else if (porcentaje >= 70) {

        mensajeFinal.textContent =
            "¡Muy bien! Tienes una buena comprensión. Sigue practicando.";

    } else if (porcentaje >= 50) {

        mensajeFinal.textContent =
            "Vas por buen camino. Repasa los ejercicios que te resultaron difíciles.";

    } else {

        mensajeFinal.textContent =
            "No te desanimes. Revisa la información y vuelve a intentarlo.";
    }

    barraProgreso.style.width = "100%";

    panelResultados.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ==========================================
// VOLVER A EMPEZAR
// ==========================================

function volverAEmpezar() {

    panelResultados.classList.add("oculto");
    panelPregunta.classList.add("oculto");

    panelInicio.classList.remove("oculto");

    panelInicio.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ==========================================
// EVENTOS DE LOS BOTONES
// ==========================================

comenzarBtn.addEventListener(
    "click",
    iniciarCuestionario
);

comprobarBtn.addEventListener(
    "click",
    comprobarRespuesta
);

siguienteBtn.addEventListener(
    "click",
    siguientePregunta
);

repetirBtn.addEventListener(
    "click",
    iniciarCuestionario
);