// ============================================
// MUNDO DEL SABER
// TRIGONOMETRÍA - EJERCICIOS
// ============================================

const TOTAL_EJERCICIOS = 10;

// ============================================
// VARIABLES DEL CUESTIONARIO
// ============================================

let ejerciciosActuales = [];
let ejercicioActual = 0;
let respuestasCorrectas = 0;
let respuestasUsuario = [];
let ejercicioRespondido = false;

// ============================================
// ELEMENTOS HTML
// ============================================

const panelInicio = document.getElementById("panelInicio");
const panelQuiz = document.getElementById("panelQuiz");
const panelResultado = document.getElementById("panelResultado");
const panelRevision = document.getElementById("panelRevision");

const iniciarBtn = document.getElementById("iniciarBtn");
const siguienteBtn = document.getElementById("siguienteBtn");
const reiniciarBtn = document.getElementById("reiniciarBtn");
const revisarBtn = document.getElementById("revisarBtn");
const volverResultadoBtn = document.getElementById("volverResultadoBtn");

const numeroPregunta = document.getElementById("numeroPregunta");
const contadorPuntos = document.getElementById("contadorPuntos");
const progresoRelleno = document.getElementById("progresoRelleno");

const categoriaPregunta = document.getElementById("categoriaPregunta");
const textoPregunta = document.getElementById("textoPregunta");
const datosEjercicio = document.getElementById("datosEjercicio");
const contenedorOpciones = document.getElementById("contenedorOpciones");

const retroalimentacion = document.getElementById("retroalimentacion");
const tituloRetroalimentacion = document.getElementById("tituloRetroalimentacion");
const textoRetroalimentacion = document.getElementById("textoRetroalimentacion");

// ============================================
// FUNCIONES MATEMÁTICAS
// ============================================

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
    return lista[numeroAleatorio(0, lista.length - 1)];
}

function mezclar(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = numeroAleatorio(0, i);
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function mcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
        const temporal = b;
        b = a % b;
        a = temporal;
    }

    return a;
}

function fraccion(numerador, denominador) {
    const divisor = mcd(numerador, denominador);

    const n = numerador / divisor;
    const d = denominador / divisor;

    if (d === 1) return String(n);

    return `${n}/${d}`;
}

// ============================================
// OPCIONES DE RESPUESTA
// ============================================

function crearOpciones(respuesta, distractores) {

    const opcionesUnicas = [...new Set([
        String(respuesta),
        ...distractores.map(String)
    ])].filter(valor => valor !== "");

    let intento = 1;

    while (opcionesUnicas.length < 4 && intento < 20) {
        const nueva = String(
            Number(respuesta) + intento
        );

        if (!opcionesUnicas.includes(nueva)) {
            opcionesUnicas.push(nueva);
        }

        intento++;
    }

    const opciones = mezclar(opcionesUnicas.slice(0, 4));

    return {
        opciones: opciones,
        correcta: opciones.indexOf(String(respuesta))
    };
}

// ============================================
// TRIÁNGULOS PITAGÓRICOS
// ============================================

const triangulos = [
    [3, 4, 5],
    [5, 12, 13],
    [8, 15, 17],
    [7, 24, 25],
    [9, 12, 15],
    [6, 8, 10]
];

// ============================================
// GENERADOR DE RAZONES TRIGONOMÉTRICAS
// ============================================

function generarRazon() {

    const base = elegir(triangulos);
    const escala = numeroAleatorio(1, 4);

    const opuesto = base[0] * escala;
    const adyacente = base[1] * escala;
    const hipotenusa = base[2] * escala;

    const tipo = elegir(["seno", "coseno", "tangente"]);

    let respuesta;
    let distractores;
    let explicacion;

    if (tipo === "seno") {

        respuesta = fraccion(opuesto, hipotenusa);

        distractores = [
            fraccion(adyacente, hipotenusa),
            fraccion(opuesto, adyacente),
            fraccion(hipotenusa, opuesto)
        ];

        explicacion =
            `El seno se calcula dividiendo el cateto opuesto entre la hipotenusa: ${opuesto}/${hipotenusa} = ${respuesta}.`;

    } else if (tipo === "coseno") {

        respuesta = fraccion(adyacente, hipotenusa);

        distractores = [
            fraccion(opuesto, hipotenusa),
            fraccion(opuesto, adyacente),
            fraccion(hipotenusa, adyacente)
        ];

        explicacion =
            `El coseno se calcula dividiendo el cateto adyacente entre la hipotenusa: ${adyacente}/${hipotenusa} = ${respuesta}.`;

    } else {

        respuesta = fraccion(opuesto, adyacente);

        distractores = [
            fraccion(adyacente, opuesto),
            fraccion(opuesto, hipotenusa),
            fraccion(adyacente, hipotenusa)
        ];

        explicacion =
            `La tangente se calcula dividiendo el cateto opuesto entre el adyacente: ${opuesto}/${adyacente} = ${respuesta}.`;
    }

    const datos = crearOpciones(respuesta, distractores);

    return {
        id: `razon-${tipo}-${opuesto}-${adyacente}-${hipotenusa}`,
        categoria: "RAZONES TRIGONOMÉTRICAS",
        pregunta: `Calcula el ${tipo} del ángulo indicado utilizando las medidas del triángulo.`,
        datos: `
            Cateto opuesto: ${opuesto}<br>
            Cateto adyacente: ${adyacente}<br>
            Hipotenusa: ${hipotenusa}
        `,
        opciones: datos.opciones,
        correcta: datos.correcta,
        explicacion: explicacion
    };
}

// ============================================
// GENERADOR DE HIPOTENUSA
// ============================================

function generarHipotenusa() {

    const base = elegir(triangulos);
    const escala = numeroAleatorio(1, 5);

    const a = base[0] * escala;
    const b = base[1] * escala;
    const c = base[2] * escala;

    const respuesta = String(c);

    const datos = crearOpciones(respuesta, [
        c + 1,
        c - 1,
        c + 3
    ]);

    return {
        id: `hipotenusa-${a}-${b}-${c}`,
        categoria: "TEOREMA DE PITÁGORAS",
        pregunta: "Calcula la hipotenusa del siguiente triángulo rectángulo.",
        datos: `
            Primer cateto: ${a}<br>
            Segundo cateto: ${b}<br>
            Hipotenusa: ?
        `,
        opciones: datos.opciones,
        correcta: datos.correcta,
        explicacion:
            `Aplicamos el teorema de Pitágoras: c² = ${a}² + ${b}². Entonces c² = ${a * a} + ${b * b} = ${c * c}. Finalmente, c = ${c}.`
    };
}

// ============================================
// GENERADOR DE CATETO
// ============================================

function generarCateto() {

    const base = elegir(triangulos);
    const escala = numeroAleatorio(1, 4);

    const a = base[0] * escala;
    const b = base[1] * escala;
    const c = base[2] * escala;

    const buscarPrimerCateto = Math.random() < 0.5;

    const conocido = buscarPrimerCateto ? b : a;
    const respuesta = buscarPrimerCateto ? a : b;

    const datos = crearOpciones(String(respuesta), [
        respuesta + 2,
        respuesta + 4,
        Math.max(1, respuesta - 2)
    ]);

    return {
        id: `cateto-${a}-${b}-${c}-${buscarPrimerCateto}`,
        categoria: "TEOREMA DE PITÁGORAS",
        pregunta: "Encuentra el cateto que falta en el triángulo rectángulo.",
        datos: `
            Hipotenusa: ${c}<br>
            Cateto conocido: ${conocido}<br>
            Cateto faltante: ?
        `,
        opciones: datos.opciones,
        correcta: datos.correcta,
        explicacion:
            `Para encontrar un cateto restamos los cuadrados: cateto² = ${c}² - ${conocido}². Entonces cateto² = ${c * c} - ${conocido * conocido} = ${respuesta * respuesta}. La raíz cuadrada es ${respuesta}.`
    };
}

// ============================================
// GENERADOR DE EJERCICIOS
// ============================================

function generarEjercicio() {

    const tipo = elegir([
        generarRazon,
        generarRazon,
        generarRazon,
        generarHipotenusa,
        generarCateto
    ]);

    return tipo();
}

// ============================================
// CREAR UNA RONDA SIN REPETICIONES
// ============================================

function crearRonda() {

    const ejercicios = [];
    const identificadores = new Set();

    let intentos = 0;

    while (
        ejercicios.length < TOTAL_EJERCICIOS &&
        intentos < 500
    ) {
        intentos++;

        const nuevo = generarEjercicio();

        if (!identificadores.has(nuevo.id)) {
            identificadores.add(nuevo.id);
            ejercicios.push(nuevo);
        }
    }

    return ejercicios;
}

// ============================================
// INICIAR EJERCICIOS
// ============================================

function iniciarEjercicios() {

    ejerciciosActuales = crearRonda();

    ejercicioActual = 0;
    respuestasCorrectas = 0;
    respuestasUsuario = [];

    panelInicio.classList.add("oculto");
    panelResultado.classList.add("oculto");
    panelRevision.classList.add("oculto");
    panelQuiz.classList.remove("oculto");

    mostrarEjercicio();
}

// ============================================
// MOSTRAR EJERCICIO
// ============================================

function mostrarEjercicio() {

    ejercicioRespondido = false;

    const ejercicio = ejerciciosActuales[ejercicioActual];

    numeroPregunta.textContent =
        `Ejercicio ${ejercicioActual + 1} de ${TOTAL_EJERCICIOS}`;

    contadorPuntos.textContent =
        `Aciertos: ${respuestasCorrectas}`;

    progresoRelleno.style.width =
        `${((ejercicioActual + 1) / TOTAL_EJERCICIOS) * 100}%`;

    categoriaPregunta.textContent = ejercicio.categoria;
    textoPregunta.textContent = ejercicio.pregunta;
    datosEjercicio.innerHTML = ejercicio.datos;

    contenedorOpciones.innerHTML = "";

    retroalimentacion.classList.add("oculto");
    siguienteBtn.classList.add("oculto");

    ejercicio.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.textContent =
            `${String.fromCharCode(65 + indice)}. ${opcion}`;

        boton.addEventListener("click", () => {
            seleccionarRespuesta(indice);
        });

        contenedorOpciones.appendChild(boton);
    });
}
// ============================================
// SELECCIONAR RESPUESTA
// ============================================

function seleccionarRespuesta(indice) {

    if (ejercicioRespondido) return;

    ejercicioRespondido = true;

    const ejercicio = ejerciciosActuales[ejercicioActual];
    const botones = contenedorOpciones.querySelectorAll(".opcion");

    const esCorrecta = indice === ejercicio.correcta;

    respuestasUsuario.push({
        pregunta: ejercicio.pregunta,
        datos: ejercicio.datos,
        opciones: ejercicio.opciones,
        seleccionada: indice,
        correcta: ejercicio.correcta,
        explicacion: ejercicio.explicacion,
        resultado: esCorrecta
    });

    if (esCorrecta) {

        respuestasCorrectas++;

        tituloRetroalimentacion.textContent = "¡Correcto! ✦";
        tituloRetroalimentacion.style.color = "#426b3b";

    } else {

        tituloRetroalimentacion.textContent = "Respuesta incorrecta";
        tituloRetroalimentacion.style.color = "#9a493d";
    }

    textoRetroalimentacion.textContent = ejercicio.explicacion;

    botones.forEach((boton, i) => {

        boton.disabled = true;

        if (i === ejercicio.correcta) {
            boton.classList.add("correcta");
        }

        if (i === indice && !esCorrecta) {
            boton.classList.add("incorrecta");
        }
    });

    contadorPuntos.textContent =
        `Aciertos: ${respuestasCorrectas}`;

    retroalimentacion.classList.remove("oculto");

    siguienteBtn.textContent =
        ejercicioActual === TOTAL_EJERCICIOS - 1
            ? "Ver resultados ✦"
            : "Siguiente ejercicio →";

    siguienteBtn.classList.remove("oculto");
}

// ============================================
// AVANZAR EJERCICIO
// ============================================

function avanzarEjercicio() {

    if (!ejercicioRespondido) return;

    ejercicioActual++;

    if (ejercicioActual < TOTAL_EJERCICIOS) {

        mostrarEjercicio();

    } else {

        mostrarResultados();
    }
}

// ============================================
// MOSTRAR RESULTADOS
// ============================================

function mostrarResultados() {

    panelQuiz.classList.add("oculto");
    panelResultado.classList.remove("oculto");
    panelRevision.classList.add("oculto");

    const incorrectas =
        TOTAL_EJERCICIOS - respuestasCorrectas;

    const porcentajeFinal =
        Math.round(
            (respuestasCorrectas / TOTAL_EJERCICIOS) * 100
        );

    document.getElementById("calificacion").textContent =
        `${respuestasCorrectas}/${TOTAL_EJERCICIOS}`;

    document.getElementById("totalCorrectas").textContent =
        respuestasCorrectas;

    document.getElementById("totalIncorrectas").textContent =
        incorrectas;

    document.getElementById("porcentaje").textContent =
        `${porcentajeFinal}%`;

    const mensaje =
        document.getElementById("mensajeResultado");

    const consejo =
        document.getElementById("consejoFinal");

    if (porcentajeFinal === 100) {

        mensaje.textContent =
            "¡Excelente! Resolviste todos los ejercicios correctamente.";

        consejo.textContent =
            "Tienes un gran dominio de las razones trigonométricas y el teorema de Pitágoras. ¡Sigue así!";

    } else if (porcentajeFinal >= 80) {

        mensaje.textContent =
            "¡Muy buen trabajo! Comprendes los procedimientos principales.";

        consejo.textContent =
            "Repasa los ejercicios que te hicieron dudar para fortalecer tus conocimientos.";

    } else if (porcentajeFinal >= 60) {

        mensaje.textContent =
            "¡Vas avanzando! Con un poco más de práctica puedes mejorar.";

        consejo.textContent =
            "Te recomendamos repasar seno, coseno, tangente y el cálculo de lados de un triángulo.";

    } else {

        mensaje.textContent =
            "No te preocupes. Aprender también significa equivocarse y volver a intentar.";

        consejo.textContent =
            "Repasa las fórmulas y los ejemplos de la página informativa. Después, intenta una nueva ronda.";
    }
}

// ============================================
// REVISAR PROCEDIMIENTOS
// ============================================

function revisarProcedimientos() {

    panelResultado.classList.add("oculto");
    panelQuiz.classList.add("oculto");
    panelRevision.classList.remove("oculto");

    const listaRevision =
        document.getElementById("listaRevision");

    listaRevision.innerHTML = "";

    respuestasUsuario.forEach((respuesta, indice) => {

        const elemento = document.createElement("div");

        elemento.className = "revision-item";

        const estado = respuesta.resultado
            ? "estado-correcto"
            : "estado-incorrecto";

        const textoEstado = respuesta.resultado
            ? "✓ Respuesta correcta"
            : "✗ Respuesta incorrecta";

        const opcionElegida =
            respuesta.opciones[respuesta.seleccionada];

        const opcionCorrecta =
            respuesta.opciones[respuesta.correcta];

        const titulo = document.createElement("h4");
        titulo.textContent =
            `${indice + 1}. ${respuesta.pregunta}`;

        const datos = document.createElement("p");
        datos.innerHTML = respuesta.datos;

        const estadoTexto = document.createElement("p");
        estadoTexto.className = estado;
        estadoTexto.textContent = textoEstado;

        const seleccion = document.createElement("p");
        seleccion.textContent =
            `Tu respuesta: ${opcionElegida}`;

        const correcta = document.createElement("p");
        correcta.textContent =
            `Respuesta correcta: ${opcionCorrecta}`;

        const explicacion = document.createElement("p");
        explicacion.textContent =
            `Procedimiento: ${respuesta.explicacion}`;

        elemento.append(
            titulo,
            datos,
            estadoTexto,
            seleccion,
            correcta,
            explicacion
        );

        listaRevision.appendChild(elemento);
    });
}

// ============================================
// VOLVER A RESULTADOS
// ============================================

function volverResultados() {

    panelRevision.classList.add("oculto");
    panelResultado.classList.remove("oculto");
}

// ============================================
// NUEVA RONDA
// ============================================

function reiniciarEjercicios() {

    panelResultado.classList.add("oculto");
    panelRevision.classList.add("oculto");

    iniciarEjercicios();
}

// ============================================
// EVENTOS DE LOS BOTONES
// ============================================

iniciarBtn.addEventListener(
    "click",
    iniciarEjercicios
);

siguienteBtn.addEventListener(
    "click",
    avanzarEjercicio
);

reiniciarBtn.addEventListener(
    "click",
    reiniciarEjercicios
);

revisarBtn.addEventListener(
    "click",
    revisarProcedimientos
);

volverResultadoBtn.addEventListener(
    "click",
    volverResultados
);