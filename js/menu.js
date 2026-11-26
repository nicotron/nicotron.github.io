// /js/menu.js
// Control accesible del menú móvil y sincronización con breakpoints desktop

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".header__menu-toggle");
    const mainMenu = document.getElementById("main-menu");
    const menuLinks = document.querySelectorAll(".menu__link");

    if (!menuToggle || !mainMenu) return;

    const desktopMedia = window.matchMedia("(min-width: 62rem)");

    const setMenuState = (open) => {
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute(
            "aria-label",
            open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );
        menuToggle.classList.toggle("header__menu-toggle--is-active", open);
        mainMenu.classList.toggle("menu--is-active", open);
        document.body.classList.toggle("menu-open", open);
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuState(!isExpanded);
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (mainMenu.classList.contains("menu--is-active")) {
                setMenuState(false);
            }
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mainMenu.classList.contains("menu--is-active")) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    const handleDesktopChange = (event) => {
        if (event.matches && mainMenu.classList.contains("menu--is-active")) {
            setMenuState(false);
        }
    };

    if (desktopMedia.addEventListener) {
        desktopMedia.addEventListener("change", handleDesktopChange);
    } else if (desktopMedia.addListener) {
        desktopMedia.addListener(handleDesktopChange);
    }
});
