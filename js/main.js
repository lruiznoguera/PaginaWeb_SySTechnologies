// Carrusel: duplica las fotos para que el desplazamiento sea continuo
const pista = document.querySelector(".carrusel__pista");

if (pista) {
    Array.from(pista.children).forEach((item) => {
        const copia = item.cloneNode(true);
        copia.setAttribute("aria-hidden", "true");
        pista.appendChild(copia);
    });
}
