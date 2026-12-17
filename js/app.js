document.addEventListener("DOMContentLoaded", () => {

    // MENÚ DE NAVEGACIÓN RESPONSIVE
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Cerrar menú al seleccionar una opción
        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

    // AÑO AUTOMÁTICO DEL FOOTER
    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});
