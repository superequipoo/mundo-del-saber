document.addEventListener("DOMContentLoaded", () => {
    const carrusel = document.querySelector("[data-carrusel]");

    if (!carrusel) return;

    const pista = carrusel.querySelector("[data-carrusel-pista]");
    const tarjetas = Array.from(pista.querySelectorAll(".categoria"));
    const botonAnterior = carrusel.querySelector("[data-carrusel-anterior]");
    const botonSiguiente = carrusel.querySelector("[data-carrusel-siguiente]");
    const estado = carrusel.querySelector("[data-carrusel-estado]");

    let indiceActual = 0;

    function mostrarTarjeta(indice) {
        indiceActual = (indice + tarjetas.length) % tarjetas.length;

        tarjetas.forEach((tarjeta, indiceTarjeta) => {
            const activa = indiceTarjeta === indiceActual;
            tarjeta.hidden = !activa;
            tarjeta.setAttribute("aria-hidden", String(!activa));
        });

        estado.textContent = `${indiceActual + 1} de ${tarjetas.length}`;
    }

    botonAnterior.addEventListener("click", () => {
        mostrarTarjeta(indiceActual - 1);
    });

    botonSiguiente.addEventListener("click", () => {
        mostrarTarjeta(indiceActual + 1);
    });

    carrusel.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") {
            mostrarTarjeta(indiceActual - 1);
        }

        if (evento.key === "ArrowRight") {
            mostrarTarjeta(indiceActual + 1);
        }
    });

    mostrarTarjeta(0);
});