/* =====================================
   MUNDO DEL SABER
   ALGEBRA - EJERCICIOS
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

/* ESTADÍSTICAS GUARDADAS */

let estadisticas = JSON.parse(
    localStorage.getItem("algebra_estadisticas_v1")
) || {
    aciertos: 0,
    sesiones: 0
};

/* EJERCICIOS UTILIZADOS */

let ejerciciosUsados = JSON.parse(
    localStorage.getItem("algebra_ejercicios_usados_v1")
) || [];

/* NOMBRES DE TEMAS */

const temas = {
    todos: {
        titulo: "Todos los temas",
        descripcion: "Resuelve ejercicios variados de álgebra."
    },

    lenguaje: {
        titulo: "Lenguaje algebraico",
        descripcion: "Traduce expresiones y representa cantidades."
    },

    expresiones: {
        titulo: "Expresiones algebraicas",
        descripcion: "Identifica términos, variables y constantes."
    },

    operaciones: {
        titulo: "Operaciones algebraicas",
        descripcion: "Practica operaciones con términos algebraicos."
    },

    exponentes: {
        titulo: "Leyes de exponentes",
        descripcion: "Simplifica potencias mediante sus propiedades."
    },

    productos: {
        titulo: "Productos notables",
        descripcion: "Aplica fórmulas de multiplicación algebraica."
    },

    factorizacion: {
        titulo: "Factorización",
        descripcion: "Descompón expresiones en factores."
    },

    ecuaciones: {
        titulo: "Ecuaciones",
        descripcion: "Encuentra el valor de las incógnitas."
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

function guardarUsados() {
    localStorage.setItem(
        "algebra_ejercicios_usados_v1",
        JSON.stringify(ejerciciosUsados)
    );
}

function guardarEstadisticas() {
    localStorage.setItem(
        "algebra_estadisticas_v1",
        JSON.stringify(estadisticas)
    );
}

/* CREAR OPCIONES */

function crearOpciones(respuesta, distractores) {

    let respuestas = [
        String(respuesta),
        ...distractores.map(String)
    ];

    respuestas = [...new Set(respuestas)];

    let intentos = 0;

    while (respuestas.length < 4 && intentos < 20) {

        let valor = aleatorio(1, 30);

        if (!respuestas.includes(String(valor))) {
            respuestas.push(String(valor));
        }

        intentos++;
    }

    return mezclar(respuestas.slice(0, 4));
}

/* ESTRUCTURA DE PREGUNTA */

function crearPregunta(
    tipo,
    id,
    pregunta,
    expresion,
    respuesta,
    distractores,
    explicacionTexto,
    dificultad = "BÁSICO"
) {

    return {
        id: tipo + "_" + id,
        tipo,
        pregunta,
        expresion,
        respuesta: String(respuesta),
        opciones: crearOpciones(respuesta, distractores),
        explicacion: explicacionTexto,
        dificultad
    };
}

/* =====================================
   GENERADORES DE EJERCICIOS
===================================== */

/* 1. LENGUAJE ALGEBRAICO */

function ejercicioLenguaje() {

    const x = aleatorio(2, 15);

    const modelos = [

        {
            pregunta: "¿Cómo se representa el doble de un número?",
            expresion: "El doble de x",
            respuesta: "2x",
            distractores: ["x + 2", "x²", "x / 2"],
            explicacion: "El doble significa multiplicar una cantidad por 2."
        },

        {
            pregunta: "¿Cómo se representa un número aumentado en " + x + "?",
            expresion: "Un número más " + x,
            respuesta: "x + " + x,
            distractores: ["x - " + x, x + "x", "x × " + x],
            explicacion: "Aumentar una cantidad significa sumarle otro valor."
        },

        {
            pregunta: "¿Cómo se representa el triple de un número?",
            expresion: "El triple de x",
            respuesta: "3x",
            distractores: ["x + 3", "x³", "x / 3"],
            explicacion: "El triple se obtiene multiplicando la variable por 3."
        },

        {
            pregunta: "¿Cómo se representa la mitad de un número?",
            expresion: "La mitad de x",
            respuesta: "x / 2",
            distractores: ["2x", "x - 2", "x²"],
            explicacion: "La mitad de una cantidad se obtiene dividiéndola entre 2."
        },

        {
            pregunta: "¿Cómo se representa un número disminuido en " + x + "?",
            expresion: "Un número menos " + x,
            respuesta: "x - " + x,
            distractores: ["x + " + x, x + "x", "x × " + x],
            explicacion: "Disminuir una cantidad significa restarle un valor."
        },

        {
            pregunta: "¿Cómo se representa el cuadrado de un número?",
            expresion: "El cuadrado de x",
            respuesta: "x²",
            distractores: ["2x", "x + 2", "x³"],
            explicacion: "Elevar al cuadrado significa multiplicar x por sí misma."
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

function ejercicioExpresiones() {

    let a = aleatorio(2, 12);
    let b = aleatorio(1, 10);

    let modelos = [

        {
            pregunta: "¿Cuál es el coeficiente de la expresión?",
            expresion: a + "x + " + b,
            respuesta: a,
            distractores: [b, a + b, 1],
            explicacion: "El coeficiente es el número que multiplica a la variable x."
        },

        {
            pregunta: "¿Cuál es el término constante?",
            expresion: a + "x + " + b,
            respuesta: b,
            distractores: [a, a + b, 0],
            explicacion: "El término constante es el número que no contiene variables."
        },

        {
            pregunta: "¿Cuántos términos tiene esta expresión?",
            expresion: a + "x + " + b + "y - 4",
            respuesta: 3,
            distractores: [2, 4, 5],
            explicacion: "Los términos se separan mediante los signos de suma y resta."
        },

        {
            pregunta: "¿Cuál es el grado del monomio?",
            expresion: "7x³",
            respuesta: 3,
            distractores: [7, 2, 1],
            explicacion: "El grado de un monomio es la suma de los exponentes de sus variables."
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

function ejercicioOperaciones() {

    let a = aleatorio(2, 12);
    let b = aleatorio(2, 12);

    let tipo = aleatorio(1, 4);

    if (tipo === 1) {

        return crearPregunta(
            "operaciones",
            "suma_" + a + "_" + b,
            "Simplifica la siguiente expresión.",
            a + "x + " + b + "x",
            (a + b) + "x",
            [(a + b + 2) + "x", Math.abs(a - b) + "x", (a * b) + "x"],
            "Se suman los coeficientes porque ambos términos contienen la misma variable."
        );

    }

    if (tipo === 2) {

        let mayor = Math.max(a, b);
        let menor = Math.min(a, b);

        return crearPregunta(
            "operaciones",
            "resta_" + mayor + "_" + menor,
            "Simplifica la siguiente expresión.",
            mayor + "x - " + menor + "x",
            (mayor - menor) + "x",
            [(mayor + menor) + "x", mayor + "x", menor + "x"],
            "Se restan los coeficientes de los términos semejantes."
        );

    }

    if (tipo === 3) {

        return crearPregunta(
            "operaciones",
            "multiplicacion_" + a + "_" + b,
            "Resuelve la multiplicación algebraica.",
            a + "x × " + b + "x",
            (a * b) + "x²",
            [(a + b) + "x", (a * b) + "x", (a + b) + "x²"],
            "Multiplicamos los coeficientes y sumamos los exponentes de las variables iguales."
        );

    }

    let producto = a * b;

    return crearPregunta(
        "operaciones",
        "division_" + producto + "_" + a,
        "Resuelve la división algebraica.",
        producto + "x³ ÷ " + a + "x",
        b + "x²",
        [b + "x³", (producto + a) + "x²", a + "x²"],
        "Dividimos los coeficientes y restamos los exponentes: x³ ÷ x = x²."
    );
}

/* 4. LEYES DE EXPONENTES */

function ejercicioExponentes() {

    let a = aleatorio(2, 9);
    let m = aleatorio(2, 5);
    let n = aleatorio(1, 4);

    let tipo = aleatorio(1, 3);

    if (tipo === 1) {

        return crearPregunta(
            "exponentes",
            "producto_" + a + "_" + m + "_" + n,
            "Simplifica aplicando la ley de exponentes.",
            "x" + m + " × x" + n,
            "x" + (m + n),
            ["x" + (m * n), "x" + Math.abs(m - n), "x" + m],
            "Cuando multiplicamos potencias de la misma base, sumamos los exponentes."
        );

    }

    if (tipo === 2) {

        let mayor = Math.max(m, n);
        let menor = Math.min(m, n);

        return crearPregunta(
            "exponentes",
            "division_" + a + "_" + mayor + "_" + menor,
            "Simplifica la división de potencias.",
            "x" + mayor + " ÷ x" + menor,
            "x" + (mayor - menor),
            ["x" + (mayor + menor), "x" + (mayor * menor), "x" + mayor],
            "En una división de potencias con la misma base, restamos los exponentes."
        );

    }

    return crearPregunta(
        "exponentes",
        "potencia_" + m + "_" + n,
        "Resuelve la potencia de una potencia.",
        "(x" + m + ")" + n,
        "x" + (m * n),
        ["x" + (m + n), "x" + m, "x" + (m + n + 1)],
        "Al elevar una potencia a otra potencia, multiplicamos los exponentes."
    );
}
/* 5. PRODUCTOS NOTABLES */

function ejercicioProductos() {

    let a = aleatorio(2, 9);
    let b = aleatorio(2, 9);

    let tipo = aleatorio(1, 3);

    if (tipo === 1) {

        return crearPregunta(
            "productos",
            "suma_" + a + "_" + b,
            "Desarrolla el cuadrado de la suma.",
            "(x + " + b + ")²",
            "x² + " + (2 * b) + "x + " + (b * b),
            [
                "x² + " + b + "x + " + (b * b),
                "x² + " + (b * b),
                "x² - " + (2 * b) + "x + " + (b * b)
            ],
            "Aplicamos (x + b)² = x² + 2bx + b²."
        );

    }

    if (tipo === 2) {

        return crearPregunta(
            "productos",
            "resta_" + a + "_" + b,
            "Desarrolla el cuadrado de la diferencia.",
            "(x - " + b + ")²",
            "x² - " + (2 * b) + "x + " + (b * b),
            [
                "x² + " + (2 * b) + "x + " + (b * b),
                "x² - " + b + "x + " + (b * b),
                "x² - " + (b * b)
            ],
            "Aplicamos (x - b)² = x² - 2bx + b²."
        );

    }

    return crearPregunta(
        "productos",
        "diferencia_" + a + "_" + b,
        "Resuelve el producto de suma por diferencia.",
        "(x + " + b + ")(x - " + b + ")",
        "x² - " + (b * b),
        [
            "x² + " + (b * b),
            "x² - " + (2 * b) + "x + " + (b * b),
            "x² + " + b + "x"
        ],
        "La suma por diferencia se resuelve con a² - b²."
    );
}

/* 6. FACTORIZACIÓN */

function ejercicioFactorizacion() {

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
            "El máximo factor común de ambos términos es " + a + "."
        );

    }

    return crearPregunta(
        "factorizacion",
        "cuadrados_" + a + "_" + b,
        "Factoriza la diferencia de cuadrados.",
        "x² - " + (b * b),
        "(x + " + b + ")(x - " + b + ")",
        [
            "(x + " + b + ")²",
            "(x - " + b + ")²",
            "(x + " + (b * 2) + ")(x - " + b + ")"
        ],
        "La diferencia de cuadrados se factoriza como (x + b)(x - b)."
    );
}

/* 7. ECUACIONES */

function ejercicioEcuaciones() {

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
        [x + 1, x + 2, Math.max(0, x - 2)],
        "Restamos " + b + " en ambos lados: " +
        a + "x = " + (resultado - b) +
        ". Después dividimos entre " + a + ". Por eso x = " + x + ".",
        "INTERMEDIO"
    );
}

/* GENERADOR PRINCIPAL */

const generadores = {
    lenguaje: ejercicioLenguaje,
    expresiones: ejercicioExpresiones,
    operaciones: ejercicioOperaciones,
    exponentes: ejercicioExponentes,
    productos: ejercicioProductos,
    factorizacion: ejercicioFactorizacion,
    ecuaciones: ejercicioEcuaciones
};

function generarEjercicio(tema) {

    if (tema === "todos") {
        tema = elegir(Object.keys(generadores));
    }

    return generadores[tema]();
}

/* GENERAR UNA SESIÓN */

function generarSesion() {

    preguntas = [];

    let intentos = 0;

    while (
        preguntas.length < TOTAL_PREGUNTAS &&
        intentos < 3000
    ) {

        let ejercicio = generarEjercicio(temaSeleccionado);

        if (
            !ejerciciosUsados.includes(ejercicio.id) &&
            !preguntas.some(p => p.id === ejercicio.id)
        ) {

            preguntas.push(ejercicio);
            ejerciciosUsados.push(ejercicio.id);

        }

        intentos++;
    }

    guardarUsados();

    if (preguntas.length < TOTAL_PREGUNTAS) {

        alert(
            "Se agotaron algunas combinaciones disponibles. " +
            "Puedes borrar el historial del navegador para reiniciar los ejercicios."
        );

        return false;
    }

    return true;
}

/* INICIAR SESIÓN */

function iniciarSesion() {

    if (!generarSesion()) {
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

    comenzarBtn.textContent = "REINICIAR SESIÓN";

    cargarPregunta();

    document.getElementById("ejercicioCard").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* CARGAR PREGUNTA */

function cargarPregunta() {

    const ejercicio = preguntas[indiceActual];

    respuestaSeleccionada = null;
    respuestaComprobada = false;

    preguntaTexto.textContent = ejercicio.pregunta;
    operacion.textContent = ejercicio.expresion;

    numeroPregunta.textContent =
        "PREGUNTA " + String(indiceActual + 1).padStart(2, "0");

    dificultadPregunta.textContent = ejercicio.dificultad;

    contadorPreguntas.textContent =
        indiceActual + " / " + TOTAL_PREGUNTAS;

    barraProgreso.style.width =
        (indiceActual / TOTAL_PREGUNTAS * 100) + "%";

    nivelActual.textContent = ejercicio.dificultad;

    mensaje.textContent = "";
    mensaje.className = "mensaje";

    explicacion.classList.remove("visible");
    explicacionTexto.textContent = "";

    opciones.innerHTML = "";

    ejercicio.opciones.forEach((opcion, index) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent =
            String.fromCharCode(65 + index) + ". " + opcion;

        boton.dataset.valor = opcion;

        boton.addEventListener("click", () => {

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

    const ejercicio = preguntas[indiceActual];

    respuestaComprobada = true;

    const esCorrecta =
        respuestaSeleccionada === ejercicio.respuesta;

    if (esCorrecta) {

        aciertos++;

        mensaje.textContent = "¡Correcto! Has resuelto el ejercicio.";
        mensaje.className = "mensaje correcto";

    } else {

        errores++;

        mensaje.textContent =
            "Respuesta incorrecta. La respuesta correcta es: " +
            ejercicio.respuesta;

        mensaje.className = "mensaje incorrecto";

    }

    document.querySelectorAll(".opcion").forEach(boton => {

        boton.disabled = true;

        if (boton.dataset.valor === ejercicio.respuesta) {
            boton.classList.add("correcta");
        }

        if (
            boton.classList.contains("seleccionada") &&
            !esCorrecta
        ) {
            boton.classList.add("incorrecta");
        }

    });

    explicacionTexto.textContent = ejercicio.explicacion;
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

        finalizarSesion();

    }

}

/* FINALIZAR SESIÓN */

function finalizarSesion() {

    sesionActiva = false;

    const porcentaje = Math.round(
        (aciertos / TOTAL_PREGUNTAS) * 100
    );

    estadisticas.aciertos += aciertos;
    estadisticas.sesiones++;

    guardarEstadisticas();

    document.getElementById("resultadoAciertos").textContent = aciertos;
    document.getElementById("resultadoErrores").textContent = errores;

    document.getElementById("resultadoPorcentaje").textContent =
        porcentaje + "%";

    document.getElementById("aciertosTotales").textContent =
        estadisticas.aciertos;

    document.getElementById("sesionesTotales").textContent =
        estadisticas.sesiones;

    barraProgreso.style.width = "100%";

    let titulo = "";
    let texto = "";

    if (porcentaje === 100) {

        titulo = "¡Excelente trabajo!";

        texto =
            "Has respondido correctamente todas las preguntas. " +
            "Tu comprensión de los temas de álgebra es muy buena.";

    } else if (porcentaje >= 70) {

        titulo = "¡Vas por muy buen camino!";

        texto =
            "Has demostrado un buen dominio de los ejercicios. " +
            "Continúa practicando para fortalecer tus conocimientos.";

    } else if (porcentaje >= 50) {

        titulo = "¡Buen esfuerzo!";

        texto =
            "Has conseguido resolver varios ejercicios. " +
            "Revisa las explicaciones y continúa practicando.";

    } else {

        titulo = "Cada intento es una oportunidad.";

        texto =
            "Vuelve a estudiar los temas y practica nuevamente. " +
            "Con paciencia podrás comprender mejor los procedimientos.";

    }

    document.getElementById("mensajeFinalTitulo").textContent = titulo;

    document.getElementById("mensajeFinalTexto").textContent = texto;

    preguntaTexto.textContent = "¡Has terminado tu sesión!";
    operacion.textContent = "✦ " + porcentaje + "%";

    opciones.innerHTML = "";
    mensaje.textContent = "Sesión completada.";
    mensaje.className = "mensaje correcto";

    explicacion.classList.remove("visible");

    comprobarBtn.disabled = true;
    siguienteBtn.disabled = true;

    comenzarBtn.textContent = "COMENZAR OTRA SESIÓN";

    document.getElementById("resultados").scrollIntoView({
        behavior: "smooth"
    });

}

/* CAMBIAR TEMA */

categorias.forEach(boton => {

    boton.addEventListener("click", () => {

        categorias.forEach(categoria => {
            categoria.classList.remove("activa");
        });

        boton.classList.add("activa");

        temaSeleccionado = boton.dataset.tema;

        tituloTema.textContent =
            temas[temaSeleccionado].titulo;

        descripcionTema.textContent =
            temas[temaSeleccionado].descripcion;

        if (sesionActiva) {
            mensaje.textContent =
                "Has seleccionado otro tema. Inicia una nueva sesión para aplicarlo.";
        }

    });

});

/* BOTONES */

comenzarBtn.addEventListener("click", iniciarSesion);

nuevosBtn.addEventListener("click", iniciarSesion);

comprobarBtn.addEventListener("click", comprobarRespuesta);

siguienteBtn.addEventListener("click", siguientePregunta);

/* ESTADÍSTICAS AL CARGAR */

document.getElementById("aciertosTotales").textContent =
    estadisticas.aciertos;

document.getElementById("sesionesTotales").textContent =
    estadisticas.sesiones;