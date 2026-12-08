/* =====================================
   MUNDO DEL SABER
   ALGEBRA - PREGUNTAS
===================================== */

/* ELEMENTOS */

const categorias = document.querySelectorAll(".categoria");

const tituloTema = document.getElementById("tituloTema");
const descripcionTema = document.getElementById("descripcionTema");
const nivelActual = document.getElementById("nivelActual");

const preguntaTexto = document.getElementById("preguntaTexto");
const operacion = document.getElementById("operacion");
const opciones = document.getElementById("opciones");

const numeroPregunta = document.getElementById("numeroPregunta");
const dificultadPregunta = document.getElementById("dificultadPregunta");

const contadorPreguntas = document.getElementById("contadorPreguntas");
const barraProgreso = document.getElementById("barraProgreso");

const mensaje = document.getElementById("mensaje");
const explicacion = document.getElementById("explicacion");
const explicacionTexto = document.getElementById("explicacionTexto");

const comprobarBtn = document.getElementById("comprobarBtn");
const siguienteBtn = document.getElementById("siguienteBtn");
const comenzarBtn = document.getElementById("comenzarBtn");
const nuevosBtn = document.getElementById("nuevosBtn");

/* CONFIGURACIÓN */

const TOTAL_PREGUNTAS = 10;

let temaSeleccionado = "todos";
let preguntas = [];
let indiceActual = 0;

let respuestaSeleccionada = null;
let respuestaComprobada = false;

let aciertos = 0;
let errores = 0;
let sesionActiva = false;

/* ESTADÍSTICAS */

let estadisticas = JSON.parse(
    localStorage.getItem("algebra_preguntas_estadisticas")
) || {
    aciertos: 0,
    sesiones: 0
};

/* HISTORIAL DE PREGUNTAS */

let preguntasUsadas = JSON.parse(
    localStorage.getItem("algebra_preguntas_historial")
) || [];

/* TEMAS */

const temas = {

    todos: {
        titulo: "Todos los temas",
        descripcion: "Preguntas variadas de álgebra.",
        nivel: "MIXTO"
    },

    lenguaje: {
        titulo: "Lenguaje algebraico",
        descripcion: "Traducción de expresiones y cantidades.",
        nivel: "BÁSICO"
    },

    expresiones: {
        titulo: "Expresiones algebraicas",
        descripcion: "Variables, coeficientes y términos.",
        nivel: "BÁSICO"
    },

    operaciones: {
        titulo: "Operaciones algebraicas",
        descripcion: "Operaciones con términos semejantes.",
        nivel: "BÁSICO"
    },

    exponentes: {
        titulo: "Leyes de exponentes",
        descripcion: "Propiedades y simplificación de potencias.",
        nivel: "INTERMEDIO"
    },

    productos: {
        titulo: "Productos notables",
        descripcion: "Fórmulas y desarrollos algebraicos.",
        nivel: "INTERMEDIO"
    },

    factorizacion: {
        titulo: "Factorización",
        descripcion: "Factores comunes y diferencia de cuadrados.",
        nivel: "INTERMEDIO"
    },

    ecuaciones: {
        titulo: "Ecuaciones",
        descripcion: "Resolución de incógnitas.",
        nivel: "INTERMEDIO"
    }

};

/* FUNCIONES GENERALES */

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
    return lista[aleatorio(0, lista.length - 1)];
}

function mezclar(lista) {
    return [...lista].sort(() => Math.random() - 0.5);
}

function guardarHistorial() {

    localStorage.setItem(
        "algebra_preguntas_historial",
        JSON.stringify(preguntasUsadas)
    );

}

function guardarEstadisticas() {

    localStorage.setItem(
        "algebra_preguntas_estadisticas",
        JSON.stringify(estadisticas)
    );

}

/* CREAR PREGUNTA */

function crearPregunta(
    tema,
    id,
    pregunta,
    expresion,
    respuesta,
    distractores,
    explicacion,
    dificultad = "BÁSICO"
) {

    let respuestas = [
        String(respuesta),
        ...distractores.map(String)
    ];

    respuestas = [...new Set(respuestas)];

    while (respuestas.length < 4) {

        let alternativa = String(aleatorio(1, 30));

        if (!respuestas.includes(alternativa)) {
            respuestas.push(alternativa);
        }

    }

    return {

        id: tema + "_" + id,

        tema,
        pregunta,
        expresion,

        respuesta: String(respuesta),

        opciones: mezclar(respuestas.slice(0, 4)),

        explicacion,
        dificultad

    };

}

/* =====================================
   GENERADORES DE PREGUNTAS
===================================== */

/* 1. LENGUAJE ALGEBRAICO */

function preguntaLenguaje() {

    let numero = aleatorio(2, 15);

    let modelos = [

        {
            pregunta: "¿Cómo se representa el doble de un número?",
            expresion: "El doble de x",
            respuesta: "2x",
            distractores: ["x + 2", "x²", "x / 2"],
            explicacion: "El doble de una cantidad se obtiene multiplicándola por 2."
        },

        {
            pregunta: "¿Cómo se representa el triple de un número?",
            expresion: "El triple de x",
            respuesta: "3x",
            distractores: ["x + 3", "x³", "x / 3"],
            explicacion: "El triple significa multiplicar la variable por 3."
        },

        {
            pregunta: "¿Cómo se representa la mitad de un número?",
            expresion: "La mitad de x",
            respuesta: "x / 2",
            distractores: ["2x", "x - 2", "x²"],
            explicacion: "La mitad se obtiene dividiendo la cantidad entre 2."
        },

        {
            pregunta: "¿Cómo se expresa un número aumentado en " + numero + "?",
            expresion: "Un número más " + numero,
            respuesta: "x + " + numero,
            distractores: [
                "x - " + numero,
                numero + "x",
                "x × " + numero
            ],
            explicacion: "Aumentar una cantidad significa sumarle otro valor."
        },

        {
            pregunta: "¿Cómo se expresa un número disminuido en " + numero + "?",
            expresion: "Un número menos " + numero,
            respuesta: "x - " + numero,
            distractores: [
                "x + " + numero,
                numero + "x",
                "x × " + numero
            ],
            explicacion: "Disminuir una cantidad significa restarle un valor."
        },

        {
            pregunta: "¿Cómo se representa el cuadrado de un número?",
            expresion: "El cuadrado de x",
            respuesta: "x²",
            distractores: ["2x", "x + 2", "x³"],
            explicacion: "El cuadrado de x es x multiplicado por sí mismo."
        }

    ];

    let modelo = elegir(modelos);

    return crearPregunta(
        "lenguaje",
        modelo.respuesta + "_" + modelo.expresion,
        modelo.pregunta,
        modelo.expresion,
        modelo.respuesta,
        modelo.distractores,
        modelo.explicacion
    );

}

/* 2. EXPRESIONES ALGEBRAICAS */

function preguntaExpresiones() {

    let a = aleatorio(2, 15);
    let b = aleatorio(1, 12);

    let modelos = [

        {
            pregunta: "¿Cuál es el coeficiente de la expresión?",
            expresion: a + "x + " + b,
            respuesta: a,
            distractores: [b, a + b, 1],
            explicacion: "El coeficiente es el número que multiplica a la variable."
        },

        {
            pregunta: "¿Cuál es el término independiente?",
            expresion: a + "x + " + b,
            respuesta: b,
            distractores: [a, a + b, 0],
            explicacion: "El término independiente es el número que no tiene variable."
        },

        {
            pregunta: "¿Cuántos términos tiene esta expresión?",
            expresion: a + "x + " + b + "y - 4",
            respuesta: 3,
            distractores: [2, 4, 5],
            explicacion: "Los términos se identifican por los signos de suma y resta."
        },

        {
            pregunta: "¿Cuál es el grado del monomio?",
            expresion: a + "x³",
            respuesta: 3,
            distractores: [a, 2, 1],
            explicacion: "El grado del monomio es el exponente de su variable."
        }

    ];

    let modelo = elegir(modelos);

    return crearPregunta(
        "expresiones",
        modelo.pregunta + "_" + modelo.expresion,
        modelo.pregunta,
        modelo.expresion,
        modelo.respuesta,
        modelo.distractores,
        modelo.explicacion
    );

}

/* 3. OPERACIONES ALGEBRAICAS */

function preguntaOperaciones() {

    let a = aleatorio(2, 12);
    let b = aleatorio(2, 12);

    let tipo = aleatorio(1, 3);

    if (tipo === 1) {

        return crearPregunta(
            "operaciones",
            "suma_" + a + "_" + b,
            "Simplifica los términos semejantes.",
            a + "x + " + b + "x",
            (a + b) + "x",
            [
                (a + b + 2) + "x",
                Math.abs(a - b) + "x",
                (a * b) + "x"
            ],
            "Se suman los coeficientes y se conserva la variable."
        );

    }

    if (tipo === 2) {

        let mayor = Math.max(a, b);
        let menor = Math.min(a, b);

        return crearPregunta(
            "operaciones",
            "resta_" + mayor + "_" + menor,
            "Simplifica los términos semejantes.",
            mayor + "x - " + menor + "x",
            (mayor - menor) + "x",
            [
                (mayor + menor) + "x",
                mayor + "x",
                menor + "x"
            ],
            "Se restan los coeficientes y se conserva la variable."
        );

    }

    return crearPregunta(
        "operaciones",
        "multiplicacion_" + a + "_" + b,
        "Resuelve la multiplicación algebraica.",
        a + "x × " + b + "x",
        (a * b) + "x²",
        [
            (a + b) + "x",
            (a * b) + "x",
            (a + b) + "x²"
        ],
        "Multiplicamos los coeficientes y sumamos los exponentes de x."
    );

}

/* 4. LEYES DE EXPONENTES */

function preguntaExponentes() {

    let m = aleatorio(2, 5);
    let n = aleatorio(1, 4);

    let tipo = aleatorio(1, 3);

    if (tipo === 1) {

        return crearPregunta(
            "exponentes",
            "producto_" + m + "_" + n,
            "Simplifica la multiplicación de potencias.",
            "x" + m + " × x" + n,
            "x" + (m + n),
            [
                "x" + (m * n),
                "x" + Math.abs(m - n),
                "x" + m
            ],
            "Al multiplicar potencias de la misma base, se suman los exponentes.",
            "INTERMEDIO"
        );

    }

    if (tipo === 2) {

        let mayor = Math.max(m, n);
        let menor = Math.min(m, n);

        return crearPregunta(
            "exponentes",
            "division_" + mayor + "_" + menor,
            "Simplifica la división de potencias.",
            "x" + mayor + " ÷ x" + menor,
            "x" + (mayor - menor),
            [
                "x" + (mayor + menor),
                "x" + (mayor * menor),
                "x" + mayor
            ],
            "Al dividir potencias de la misma base, se restan los exponentes.",
            "INTERMEDIO"
        );

    }

    return crearPregunta(
        "exponentes",
        "potencia_" + m + "_" + n,
        "Resuelve la potencia de una potencia.",
        "(x" + m + ")" + n,
        "x" + (m * n),
        [
            "x" + (m + n),
            "x" + m,
            "x" + (m + n + 1)
        ],
        "En una potencia elevada a otra potencia, se multiplican los exponentes.",
        "INTERMEDIO"
    );

}
/* 5. PRODUCTOS NOTABLES */

function preguntaProductos() {

    let b = aleatorio(2, 9);
    let tipo = aleatorio(1, 3);

    if (tipo === 1) {

        return crearPregunta(
            "productos",
            "suma_" + b,
            "Desarrolla el cuadrado de la suma.",
            "(x + " + b + ")²",
            "x² + " + (2 * b) + "x + " + (b * b),
            [
                "x² + " + b + "x + " + (b * b),
                "x² + " + (b * b),
                "x² - " + (2 * b) + "x + " + (b * b)
            ],
            "Se utiliza la fórmula (a + b)² = a² + 2ab + b².",
            "INTERMEDIO"
        );

    }

    if (tipo === 2) {

        return crearPregunta(
            "productos",
            "resta_" + b,
            "Desarrolla el cuadrado de la diferencia.",
            "(x - " + b + ")²",
            "x² - " + (2 * b) + "x + " + (b * b),
            [
                "x² + " + (2 * b) + "x + " + (b * b),
                "x² - " + b + "x + " + (b * b),
                "x² - " + (b * b)
            ],
            "Se utiliza la fórmula (a - b)² = a² - 2ab + b².",
            "INTERMEDIO"
        );

    }

    return crearPregunta(
        "productos",
        "diferencia_" + b,
        "Resuelve el producto de suma por diferencia.",
        "(x + " + b + ")(x - " + b + ")",
        "x² - " + (b * b),
        [
            "x² + " + (b * b),
            "x² - " + (2 * b) + "x + " + (b * b),
            "x² + " + b + "x"
        ],
        "La suma por diferencia se resuelve con a² - b².",
        "INTERMEDIO"
    );

}

/* 6. FACTORIZACIÓN */

function preguntaFactorizacion() {

    let a = aleatorio(2, 10);
    let b = aleatorio(2, 10);

    let tipo = aleatorio(1, 2);

    if (tipo === 1) {

        return crearPregunta(
            "factorizacion",
            "comun_" + a + "_" + b,
            "Encuentra el factor común.",
            (a * b) + "x + " + (a * 2),
            a + "( " + b + "x + 2 )",
            [
                b + "( " + a + "x + 2 )",
                a + "( " + b + "x + 1 )",
                "2( " + a + "x + " + b + " )"
            ],
            "El factor común es " + a + ", porque divide a ambos términos.",
            "INTERMEDIO"
        );

    }

    return crearPregunta(
        "factorizacion",
        "cuadrados_" + b,
        "Factoriza la diferencia de cuadrados.",
        "x² - " + (b * b),
        "(x + " + b + ")(x - " + b + ")",
        [
            "(x + " + b + ")²",
            "(x - " + b + ")²",
            "(x + " + (b * 2) + ")(x - " + b + ")"
        ],
        "La diferencia de cuadrados se expresa como (a + b)(a - b).",
        "INTERMEDIO"
    );

}

/* 7. ECUACIONES */

function preguntaEcuaciones() {

    let x = aleatorio(2, 12);
    let a = aleatorio(2, 8);
    let b = aleatorio(1, 15);

    let resultado = (a * x) + b;

    return crearPregunta(
        "ecuaciones",
        "ecuacion_" + a + "_" + x + "_" + b,
        "Encuentra el valor de la incógnita x.",
        a + "x + " + b + " = " + resultado,
        x,
        [
            x + 1,
            x + 2,
            Math.max(0, x - 2)
        ],
        "Primero restamos " + b + " en ambos lados. " +
        "Después dividimos entre " + a + ". " +
        "El resultado es x = " + x + ".",
        "INTERMEDIO"
    );

}

/* GENERADORES */

const generadores = {

    lenguaje: preguntaLenguaje,
    expresiones: preguntaExpresiones,
    operaciones: preguntaOperaciones,
    exponentes: preguntaExponentes,
    productos: preguntaProductos,
    factorizacion: preguntaFactorizacion,
    ecuaciones: preguntaEcuaciones

};

/* GENERAR UNA PREGUNTA */

function generarPregunta(tema) {

    if (tema === "todos") {

        tema = elegir(Object.keys(generadores));

    }

    return generadores[tema]();

}

/* CREAR CUESTIONARIO */

function generarCuestionario() {

    preguntas = [];

    let intentos = 0;

    while (
        preguntas.length < TOTAL_PREGUNTAS &&
        intentos < 3000
    ) {

        let pregunta = generarPregunta(temaSeleccionado);

        let yaExiste = preguntasUsadas.includes(pregunta.id);

        let repetidaEnSesion = preguntas.some(
            p => p.id === pregunta.id
        );

        if (!yaExiste && !repetidaEnSesion) {

            preguntas.push(pregunta);
            preguntasUsadas.push(pregunta.id);

        }

        intentos++;

    }

    guardarHistorial();

    if (preguntas.length < TOTAL_PREGUNTAS) {

        alert(
            "No hay suficientes preguntas nuevas disponibles " +
            "para este tema. Puedes reiniciar el historial " +
            "de preguntas desde el navegador."
        );

        return false;

    }

    return true;

}

/* INICIAR CUESTIONARIO */

function iniciarCuestionario() {

    if (!generarCuestionario()) {
        return;
    }

    indiceActual = 0;

    aciertos = 0;
    errores = 0;

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    sesionActiva = true;

    document.getElementById("resultadoAciertos").textContent = "0";
    document.getElementById("resultadoErrores").textContent = "0";
    document.getElementById("resultadoPorcentaje").textContent = "0%";

    comenzarBtn.textContent = "REINICIAR CUESTIONARIO";

    cargarPregunta();

    document.getElementById("preguntaCard").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

/* MOSTRAR PREGUNTA */

function cargarPregunta() {

    let actual = preguntas[indiceActual];

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    preguntaTexto.textContent = actual.pregunta;

    operacion.textContent = actual.expresion;

    numeroPregunta.textContent =
        "PREGUNTA " + String(indiceActual + 1).padStart(2, "0");

    dificultadPregunta.textContent = actual.dificultad;

    nivelActual.textContent = actual.dificultad;

    contadorPreguntas.textContent =
        indiceActual + " / " + TOTAL_PREGUNTAS;

    barraProgreso.style.width =
        (indiceActual / TOTAL_PREGUNTAS * 100) + "%";

    mensaje.textContent = "";
    mensaje.className = "mensaje";

    explicacion.classList.remove("visible");
    explicacionTexto.textContent = "";

    opciones.innerHTML = "";

    actual.opciones.forEach((opcion, index) => {

        let boton = document.createElement("button");

        boton.className = "opcion";

        boton.textContent =
            String.fromCharCode(65 + index) + ". " + opcion;

        boton.dataset.valor = opcion;

        boton.addEventListener("click", function () {

            if (respuestaComprobada) return;

            respuestaSeleccionada = opcion;

            document.querySelectorAll(".opcion").forEach(btn => {

                btn.classList.remove("seleccionada");

            });

            boton.classList.add("seleccionada");

            comprobarBtn.disabled = false;

        });

        opciones.appendChild(boton);

    });

    comprobarBtn.disabled = true;
    siguienteBtn.disabled = true;

}

/* COMPROBAR RESPUESTA */

function comprobarRespuesta() {

    if (
        respuestaSeleccionada === null ||
        respuestaComprobada
    ) {
        return;
    }

    let actual = preguntas[indiceActual];

    respuestaComprobada = true;

    let correcta =
        respuestaSeleccionada === actual.respuesta;

    if (correcta) {

        aciertos++;

        mensaje.textContent =
            "¡Respuesta correcta! Excelente trabajo.";

        mensaje.className = "mensaje correcto";

    } else {

        errores++;

        mensaje.textContent =
            "Respuesta incorrecta. La respuesta correcta es: " +
            actual.respuesta;

        mensaje.className = "mensaje incorrecto";

    }

    document.querySelectorAll(".opcion").forEach(boton => {

        boton.disabled = true;

        if (boton.dataset.valor === actual.respuesta) {

            boton.classList.add("correcta");

        }

        if (
            boton.classList.contains("seleccionada") &&
            !correcta
        ) {

            boton.classList.add("incorrecta");

        }

    });

    explicacionTexto.textContent = actual.explicacion;

    explicacion.classList.add("visible");

    comprobarBtn.disabled = true;
    siguienteBtn.disabled = false;

    contadorPreguntas.textContent =
        (indiceActual + 1) + " / " + TOTAL_PREGUNTAS;

    barraProgreso.style.width =
        ((indiceActual + 1) / TOTAL_PREGUNTAS * 100) + "%";

}

/* SIGUIENTE PREGUNTA */

function siguientePregunta() {

    if (!respuestaComprobada) return;

    indiceActual++;

    if (indiceActual < TOTAL_PREGUNTAS) {

        cargarPregunta();

    } else {

        finalizarCuestionario();

    }

}

/* FINALIZAR CUESTIONARIO */

function finalizarCuestionario() {

    sesionActiva = false;

    let porcentaje = Math.round(
        (aciertos / TOTAL_PREGUNTAS) * 100
    );

    estadisticas.aciertos += aciertos;
    estadisticas.sesiones++;

    guardarEstadisticas();

    document.getElementById("resultadoAciertos").textContent =
        aciertos;

    document.getElementById("resultadoErrores").textContent =
        errores;

    document.getElementById("resultadoPorcentaje").textContent =
        porcentaje + "%";

    document.getElementById("aciertosTotales").textContent =
        estadisticas.aciertos;

    document.getElementById("sesionesTotales").textContent =
        estadisticas.sesiones;

    barraProgreso.style.width = "100%";

    let titulo;
    let texto;

    if (porcentaje === 100) {

        titulo = "¡Dominio excelente!";

        texto =
            "Respondiste correctamente todas las preguntas. " +
            "Has demostrado un gran conocimiento de álgebra.";

    } else if (porcentaje >= 70) {

        titulo = "¡Muy buen resultado!";

        texto =
            "Tienes una buena comprensión de los temas. " +
            "Continúa repasando para mejorar todavía más.";

    } else if (porcentaje >= 50) {

        titulo = "¡Vas avanzando!";

        texto =
            "Has comprendido varios conceptos. " +
            "Revisa las explicaciones de las preguntas incorrectas.";

    } else {

        titulo = "¡Sigue aprendiendo!";

        texto =
            "Repasa los temas y vuelve a intentarlo. " +
            "Cada cuestionario te ayuda a reforzar tus conocimientos.";

    }

    document.getElementById("mensajeFinalTitulo").textContent =
        titulo;

    document.getElementById("mensajeFinalTexto").textContent =
        texto;

    preguntaTexto.textContent = "¡Cuestionario terminado!";

    operacion.textContent = "✦ " + porcentaje + "%";

    opciones.innerHTML = "";

    mensaje.textContent = "Has completado las 10 preguntas.";

    mensaje.className = "mensaje correcto";

    explicacion.classList.remove("visible");

    comprobarBtn.disabled = true;
    siguienteBtn.disabled = true;

    comenzarBtn.textContent = "COMENZAR OTRO CUESTIONARIO";

    document.getElementById("resultados").scrollIntoView({
        behavior: "smooth"
    });

}

/* CAMBIAR CATEGORÍA */

categorias.forEach(boton => {

    boton.addEventListener("click", function () {

        categorias.forEach(categoria => {

            categoria.classList.remove("activa");

        });

        boton.classList.add("activa");

        temaSeleccionado = boton.dataset.tema;

        tituloTema.textContent =
            temas[temaSeleccionado].titulo;

        descripcionTema.textContent =
            temas[temaSeleccionado].descripcion;

        nivelActual.textContent =
            temas[temaSeleccionado].nivel;

        if (sesionActiva) {

            mensaje.textContent =
                "Has seleccionado otro tema. Inicia un nuevo cuestionario para aplicarlo.";

        }

    });

});

/* BOTONES */

comenzarBtn.addEventListener(
    "click",
    iniciarCuestionario
);

nuevosBtn.addEventListener(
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

/* CARGAR ESTADÍSTICAS */

document.getElementById("aciertosTotales").textContent =
    estadisticas.aciertos;

document.getElementById("sesionesTotales").textContent =
    estadisticas.sesiones;