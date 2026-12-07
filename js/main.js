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

// Formulario de contacto: valida que ningún campo esté vacío antes de enviarlo
const formulario = document.querySelector("#formulario-contacto");

if (formulario) {
    const aviso = document.querySelector("#aviso");
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const mostrarAviso = (texto, tipo) => {
        aviso.textContent = texto;
        aviso.className = `contacto__aviso contacto__aviso--${tipo}`;
        aviso.hidden = false;
    };

    const marcarError = (campo, texto) => {
        campo.classList.toggle("invalido", texto !== "");
        document.querySelector(`#error-${campo.id}`).textContent = texto;
    };

    formulario.addEventListener("submit", (evento) => {
        const nombre = formulario.nombre;
        const correo = formulario.correo;
        const mensaje = formulario.mensaje;
        let valido = true;

        [
            [nombre, "Escribe tu nombre."],
            [correo, "Escribe tu correo electrónico."],
            [mensaje, "Escribe tu mensaje."],
        ].forEach(([campo, textoVacio]) => {
            if (campo.value.trim() === "") {
                marcarError(campo, textoVacio);
                valido = false;
            } else {
                marcarError(campo, "");
            }
        });

        if (correo.value.trim() !== "" && !patronCorreo.test(correo.value.trim())) {
            marcarError(correo, "Escribe un correo válido, por ejemplo nombre@dominio.com.");
            valido = false;
        }

        if (!valido) {
            evento.preventDefault();
            aviso.hidden = true;
            formulario.querySelector(".invalido").focus();
        }
    });

    // Muestra el resultado que devuelve el servidor (?estado=ok o ?estado=error)
    const estado = new URLSearchParams(window.location.search).get("estado");

    if (estado === "ok") {
        mostrarAviso("¡Gracias! Tu mensaje fue enviado correctamente. Pronto nos pondremos en contacto contigo.", "ok");
    } else if (estado === "error") {
        mostrarAviso("No pudimos enviar tu mensaje. Revisa que todos los campos estén completos e inténtalo de nuevo.", "error");
    }

    if (estado) {
        // Quita el parámetro de la dirección para que el aviso no reaparezca al recargar
        history.replaceState(null, "", window.location.pathname);
    }
}
