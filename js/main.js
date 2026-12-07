// Carrusel: duplica las fotos para que el desplazamiento sea continuo
const pista = document.querySelector(".carrusel__pista");

if (pista) {
    Array.from(pista.children).forEach((item) => {
        const copia = item.cloneNode(true);
        copia.setAttribute("aria-hidden", "true");
        pista.appendChild(copia);
    });
}

// Menú hamburguesa: abre y cierra el menú en pantallas pequeñas
const menuBoton = document.querySelector(".menu-boton");
const menu = document.querySelector(".menu");

if (menuBoton && menu) {
    const cerrarMenu = () => {
        menu.classList.remove("abierto");
        menuBoton.setAttribute("aria-expanded", "false");
        menuBoton.setAttribute("aria-label", "Abrir menú");
    };

    menuBoton.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        menuBoton.setAttribute("aria-expanded", String(abierto));
        menuBoton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    // Cierra el menú al elegir una opción o al presionar Escape
    menu.querySelectorAll("a").forEach((enlace) => enlace.addEventListener("click", cerrarMenu));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrarMenu();
    });
}
