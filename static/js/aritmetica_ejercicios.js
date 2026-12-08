// ==========================================
// MUNDO DEL SABER
// ARITMETICA - GENERADOR DE EJERCICIOS
// ==========================================


// ELEMENTOS HTML

const categorias = document.querySelectorAll(".categoria");

const tituloCategoria = document.getElementById("tituloCategoria");
const descripcionCategoria = document.getElementById("descripcionCategoria");

const pregunta = document.getElementById("preguntaEjercicio");
const operacion = document.getElementById("operacionEjercicio");

const numeroEjercicio = document.getElementById("numeroEjercicio");
const dificultad = document.getElementById("dificultadEjercicio");

const respuesta = document.getElementById("respuestaUsuario");
const mensaje = document.getElementById("mensajeResultado");

const comprobarBtn = document.getElementById("comprobarBtn");
const siguienteBtn = document.getElementById("siguienteBtn");
const comenzarBtn = document.getElementById("comenzarBtn");
const nuevosBtn = document.getElementById("nuevosBtn");

const barraProgreso = document.getElementById("barraProgreso");
const progresoTexto = document.getElementById("progresoTexto");


// ==========================================
// CONFIGURACIÓN
// ==========================================

const TOTAL_EJERCICIOS = 10;

const nombres = {
    todos: "Todos los temas",
    suma: "Sumas",
    resta: "Restas",
    multiplicacion: "Multiplicaciones",
    division: "Divisiones",
    fracciones: "Fracciones",
    porcentajes: "Porcentajes",
    potencias: "Potencias y raíces",
    jerarquia: "Jerarquía de operaciones"
};

const descripciones = {
    todos: "Una combinación de diferentes desafíos matemáticos.",
    suma: "Practica la adición de diferentes cantidades.",
    resta: "Resuelve diferencias entre números.",
    multiplicacion: "Calcula productos de diferentes cantidades.",
    division: "Resuelve divisiones exactas.",
    fracciones: "Practica operaciones con fracciones.",
    porcentajes: "Calcula porcentajes y cantidades.",
    potencias: "Resuelve potencias y raíces.",
    jerarquia: "Aplica correctamente el orden de las operaciones."
};


// ==========================================
// ALMACENAMIENTO
// ==========================================

const CLAVE_USADOS = "aritmetica_ejercicios_usados_v1";
const CLAVE_ESTADISTICAS = "aritmetica_estadisticas_v1";

let usados = new Set(
    JSON.parse(localStorage.getItem(CLAVE_USADOS) || "[]")
);

let estadisticas = JSON.parse(
    localStorage.getItem(CLAVE_ESTADISTICAS) ||
    '{"resueltos":0,"correctos":0,"incorrectos":0}'
);

function guardarDatos() {

    localStorage.setItem(
        CLAVE_USADOS,
        JSON.stringify([...usados])
    );

    localStorage.setItem(
        CLAVE_ESTADISTICAS,
        JSON.stringify(estadisticas)
    );

}


// ==========================================
// VARIABLES DE SESIÓN
// ==========================================

let categoriaActual = "todos";

let ejercicios = [];

let indiceActual = 0;

let ejercicioActual = null;

let comprobado = false;

let sesionActiva = false;


// ==========================================
// FUNCIONES ALEATORIAS
// ==========================================

function aleatorio(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}

function mezclar(lista) {

    const resultado = [...lista];

    for (let i = resultado.length - 1; i > 0; i--) {

        const j = aleatorio(0, i);

        [resultado[i], resultado[j]] =
        [resultado[j], resultado[i]];

    }

    return resultado;

}


// ==========================================
// CREAR EJERCICIO
// ==========================================

function crearEjercicio(tipo) {

    let a, b, c;
    let resultado;
    let expresion;
    let enunciado;
    let clave;

    switch (tipo) {


        // SUMAS

        case "suma":

            a = aleatorio(10, 9999);
            b = aleatorio(10, 9999);

            resultado = a + b;

            expresion = `${a} + ${b}`;

            enunciado = "Resuelve la siguiente suma.";

            break;


        // RESTAS

        case "resta":

            a = aleatorio(10, 9999);
            b = aleatorio(1, a);

            resultado = a - b;

            expresion = `${a} − ${b}`;

            enunciado = "Calcula la diferencia.";

            break;


        // MULTIPLICACIONES

        case "multiplicacion":

            a = aleatorio(2, 150);
            b = aleatorio(2, 100);

            resultado = a * b;

            expresion = `${a} × ${b}`;

            enunciado = "Encuentra el producto.";

            break;


        // DIVISIONES

        case "division":

            b = aleatorio(2, 30);
            resultado = aleatorio(2, 200);

            a = b * resultado;

            expresion = `${a} ÷ ${b}`;

            enunciado = "Calcula el cociente.";

            break;


        // FRACCIONES

        case "fracciones": {

            a = aleatorio(1, 12);
            b = aleatorio(2, 15);

            c = aleatorio(1, 12);

            const d = aleatorio(2, 15);

            const operacionFraccion = aleatorio(1, 2);

            let numerador;
            let denominador;

            if (operacionFraccion === 1) {

                numerador = a * d + c * b;
                denominador = b * d;

                enunciado = "Suma las siguientes fracciones.";

                expresion = `${a}/${b} + ${c}/${d}`;

            } else {

                numerador = a * d;
                denominador = b * c;

                enunciado = "Multiplica las siguientes fracciones.";

                expresion = `${a}/${b} × ${c}/${d}`;

            }

            const divisor = mcd(numerador, denominador);

            numerador /= divisor;
            denominador /= divisor;

            resultado = numerador === denominador
                ? "1"
                : `${numerador}/${denominador}`;

            break;
        }


        // PORCENTAJES

        case "porcentajes":

            a = aleatorio(1, 99);
            b = aleatorio(10, 100) * 10;

            resultado = (a * b) / 100;

            expresion = `${a}% de ${b}`;

            enunciado = "Calcula el porcentaje indicado.";

            break;


        // POTENCIAS Y RAÍCES

        case "potencias":

            if (Math.random() < 0.5) {

                a = aleatorio(2, 12);
                b = aleatorio(2, 4);

                resultado = Math.pow(a, b);

                expresion = `${a}^${b}`;

                enunciado = "Calcula la potencia.";

            } else {

                a = aleatorio(2, 20);

                resultado = a;

                expresion = `√${a * a}`;

                enunciado = "Encuentra la raíz cuadrada.";

            }

            break;


        // JERARQUÍA

        case "jerarquia":

            a = aleatorio(2, 30);
            b = aleatorio(2, 20);
            c = aleatorio(2, 20);

            if (Math.random() < 0.5) {

                resultado = a + b * c;

                expresion = `${a} + ${b} × ${c}`;

            } else {

                resultado = (a + b) * c;

                expresion = `(${a} + ${b}) × ${c}`;

            }

            enunciado = "Resuelve respetando la jerarquía de operaciones.";

            break;

    }


    // CLAVE ÚNICA DEL EJERCICIO

    clave = `${tipo}|${expresion}`;

    return {

        tipo: tipo,

        clave: clave,

        pregunta: enunciado,

        expresion: expresion,

        respuesta: String(resultado),

        dificultad: resultado > 1000 ? "AVANZADO" : "BÁSICO"

    };

}


// ==========================================
// MÁXIMO COMÚN DIVISOR
// ==========================================

function mcd(a, b) {

    while (b !== 0) {

        const temporal = b;

        b = a % b;

        a = temporal;

    }

    return Math.abs(a);

}


// ==========================================
// SELECCIONAR CATEGORÍA ALEATORIA
// ==========================================

function seleccionarTipo() {

    if (categoriaActual !== "todos") {

        return categoriaActual;

    }

    const opciones = [
        "suma",
        "resta",
        "multiplicacion",
        "division",
        "fracciones",
        "porcentajes",
        "potencias",
        "jerarquia"
    ];

    return opciones[aleatorio(0, opciones.length - 1)];

}


// ==========================================
// GENERADOR SIN REPETICIONES
// ==========================================

function generarEjercicioUnico() {

    const MAX_INTENTOS = 2000;

    for (let i = 0; i < MAX_INTENTOS; i++) {

        const tipo = seleccionarTipo();

        const nuevo = crearEjercicio(tipo);

        if (!usados.has(nuevo.clave)) {

            usados.add(nuevo.clave);

            guardarDatos();

            return nuevo;

        }

    }

    return null;

}


// ==========================================
// CREAR SESIÓN
// ==========================================

function iniciarSesion() {

    ejercicios = [];

    indiceActual = 0;

    comprobado = false;

    sesionActiva = true;

    const tiposDisponibles = categoriaActual === "todos"
        ? [
            "suma",
            "resta",
            "multiplicacion",
            "division",
            "fracciones",
            "porcentajes",
            "potencias",
            "jerarquia"
        ]
        : [categoriaActual];

    for (let i = 0; i < TOTAL_EJERCICIOS; i++) {

        const ejercicio = generarEjercicioUnico();

        if (ejercicio === null) {
            break;
        }

        ejercicios.push(ejercicio);

    }

    if (ejercicios.length === 0) {

        alert(
            "No se encontraron ejercicios nuevos. " +
            "Se ha agotado la variedad disponible."
        );

        return;

    }

    if (ejercicios.length < TOTAL_EJERCICIOS) {

        alert(
            "Se generaron " + ejercicios.length +
            " ejercicios nuevos. No se repitieron ejercicios anteriores."
        );

    }

    mostrarEjercicio();

    actualizarProgreso();

}


// ==========================================
// MOSTRAR EJERCICIO
// ==========================================

function mostrarEjercicio() {

    ejercicioActual = ejercicios[indiceActual];

    comprobado = false;

    pregunta.textContent = ejercicioActual.pregunta;

    operacion.textContent = ejercicioActual.expresion;

    numeroEjercicio.textContent =
        `EJERCICIO ${String(indiceActual + 1).padStart(2, "0")}`;

    dificultad.textContent = ejercicioActual.dificultad;

    respuesta.value = "";

    respuesta.disabled = false;

    comprobarBtn.disabled = false;

    siguienteBtn.disabled = true;

    mensaje.textContent = "";

    mensaje.className = "mensaje";

    actualizarProgreso();

}


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta() {

    if (!ejercicioActual || comprobado) {
        return;
    }

    const valor = respuesta.value.trim();

    if (valor === "") {

        mensaje.textContent =
            "Escribe una respuesta antes de comprobar.";

        mensaje.className = "mensaje incorrecto";

        return;

    }

    const correcto = normalizar(valor) ===
        normalizar(ejercicioActual.respuesta);

    comprobado = true;

    estadisticas.resueltos++;

    if (correcto) {

        estadisticas.correctos++;

        mensaje.textContent =
            "¡Excelente! Tu respuesta es correcta. ✦";

        mensaje.className = "mensaje correcto";

    } else {

        estadisticas.incorrectos++;

        mensaje.textContent =
            `Respuesta incorrecta. La respuesta correcta es: ${ejercicioActual.respuesta}`;

        mensaje.className = "mensaje incorrecto";

    }

    respuesta.disabled = true;

    comprobarBtn.disabled = true;

    siguienteBtn.disabled = false;

    guardarDatos();

    actualizarEstadisticas();

}


// ==========================================
// NORMALIZAR RESPUESTAS
// ==========================================

function normalizar(valor) {

    return String(valor)
        .replace(/\s+/g, "")
        .replace(",", ".")
        .toLowerCase();

}


// ==========================================
// SIGUIENTE EJERCICIO
// ==========================================

function siguienteEjercicio() {

    if (!comprobado) {
        return;
    }

    indiceActual++;

    if (indiceActual >= ejercicios.length) {

        finalizarSesion();

        return;

    }

    mostrarEjercicio();

}


// ==========================================
// FINALIZAR SESIÓN
// ==========================================

function finalizarSesion() {

    sesionActiva = false;

    pregunta.textContent =
        "¡Has terminado esta sesión!";

    operacion.textContent = "✦";

    numeroEjercicio.textContent = "SESIÓN COMPLETADA";

    dificultad.textContent = "FINALIZADO";

    respuesta.value = "";

    respuesta.disabled = true;

    comprobarBtn.disabled = true;

    siguienteBtn.disabled = true;

    mensaje.textContent =
        "Puedes generar otros ejercicios para seguir practicando.";

    mensaje.className = "mensaje correcto";

    barraProgreso.style.width = "100%";

    progresoTexto.textContent =
        `${ejercicios.length} / ${ejercicios.length}`;

    actualizarEstadisticas();

}


// ==========================================
// PROGRESO
// ==========================================

function actualizarProgreso() {

    const total = ejercicios.length;

    const porcentaje = total > 0
        ? (indiceActual / total) * 100
        : 0;

    barraProgreso.style.width = porcentaje + "%";

    progresoTexto.textContent =
        `${indiceActual} / ${total}`;

}


// ==========================================
// ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    const porcentaje = estadisticas.resueltos > 0
        ? Math.round(
            (estadisticas.correctos /
            estadisticas.resueltos) * 100
        )
        : 0;

    document.getElementById("totalResueltos").textContent =
        estadisticas.resueltos;

    document.getElementById("totalCorrectos").textContent =
        estadisticas.correctos;

    document.getElementById("porcentajeAciertos").textContent =
        porcentaje + "%";

    document.getElementById("resumenResueltos").textContent =
        estadisticas.resueltos;

    document.getElementById("resumenCorrectos").textContent =
        estadisticas.correctos;

    document.getElementById("resumenIncorrectos").textContent =
        estadisticas.incorrectos;

}


// ==========================================
// CAMBIAR CATEGORÍA
// ==========================================

categorias.forEach(boton => {

    boton.addEventListener("click", () => {

        categorias.forEach(c => {
            c.classList.remove("activa");
        });

        boton.classList.add("activa");

        categoriaActual = boton.dataset.categoria;

        tituloCategoria.textContent =
            nombres[categoriaActual];

        descripcionCategoria.textContent =
            descripciones[categoriaActual];

        ejercicios = [];

        sesionActiva = false;

        pregunta.textContent =
            "Presiona comenzar para generar tus ejercicios.";

        operacion.textContent = "∑";

        respuesta.value = "";

        respuesta.disabled = false;

        comprobarBtn.disabled = true;

        siguienteBtn.disabled = true;

        mensaje.textContent = "";

        barraProgreso.style.width = "0%";

        progresoTexto.textContent = "0 / 10";

    });

});


// ==========================================
// EVENTOS DE BOTONES
// ==========================================

comenzarBtn.addEventListener("click", iniciarSesion);

nuevosBtn.addEventListener("click", iniciarSesion);

comprobarBtn.addEventListener("click", comprobarRespuesta);

siguienteBtn.addEventListener("click", siguienteEjercicio);


// PERMITIR COMPROBAR CON ENTER

respuesta.addEventListener("keydown", event => {

    if (event.key === "Enter" && !comprobarBtn.disabled) {

        comprobarRespuesta();

    }

});


// ==========================================
// INICIO
// ==========================================

actualizarEstadisticas();

pregunta.textContent =
    "Selecciona una categoría y comienza a practicar.";

operacion.textContent = "∑";

comprobarBtn.disabled = true;

siguienteBtn.disabled = true;