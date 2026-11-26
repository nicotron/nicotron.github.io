// /script.js
// Tabla de contenidos activa (scroll spy), filtro por categoría y visor lightbox en trabajo.html

document.addEventListener("DOMContentLoaded", () => {
    const tocLinks = Array.from(document.querySelectorAll('.work__toc a[href^="#"]'));
    const workItems = Array.from(document.querySelectorAll(".work-item"));
    const groupTitles = Array.from(document.querySelectorAll(".work-group-title"));
    const filterButtons = Array.from(document.querySelectorAll(".work-filter[data-filter]"));

    const setActiveToc = (id) => {
        tocLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", match);
            link.setAttribute("aria-current", match ? "true" : "false");
        });
    };

    const visibleSections = () =>
        tocLinks
            .filter((link) => link.parentElement && link.parentElement.style.display !== "none")
            .map((link) => document.querySelector(link.getAttribute("href")))
            .filter(Boolean);

    let observer = null;
    const setupObserver = () => {
        if (observer) observer.disconnect();
        const sections = visibleSections();
        if (sections.length === 0) return;

        observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

                if (visible && visible.target && visible.target.id) {
                    setActiveToc(visible.target.id);
                }
            },
            {
                root: null,
                rootMargin: "0px 0px -65% 0px",
                threshold: [0, 0.1, 0.4]
            }
        );

        sections.forEach((sec) => observer.observe(sec));
        setActiveToc(sections[0].id);
    };

    const applyFilter = (category) => {
        workItems.forEach((item) => {
            const matches = category === "all" || item.dataset.category === category;
            item.classList.toggle("work-item--hidden", !matches);
        });

        groupTitles.forEach((title) => {
            const matches = category === "all" || title.dataset.group === category;
            title.hidden = !matches;
        });

        tocLinks.forEach((link) => {
            const matches = category === "all" || link.dataset.tocCategory === category;
            if (link.parentElement) {
                link.parentElement.style.display = matches ? "" : "none";
            }
        });

        filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === category;
            btn.classList.toggle("work-filter--active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        setupObserver();
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            applyFilter(btn.dataset.filter || "all");
        });
    });

    setupObserver();

    // Lightbox accesible para imágenes de proyectos y galerías
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    const thumbs = Array.from(document.querySelectorAll("[data-lightbox-src]"));

    if (!lightbox || !lightboxImg || thumbs.length === 0) return;

    let currentThumbIndex = 0;
    let lastTrigger = null;

    const visibleThumbs = () =>
        thumbs.filter((thumb) => {
            const item = thumb.closest(".work-item");
            return !item || !item.classList.contains("work-item--hidden");
        });

    const showLightboxAt = (index, activeList) => {
        const list = activeList || visibleThumbs();
        if (list.length === 0) return;

        currentThumbIndex = (index + list.length) % list.length;
        const target = list[currentThumbIndex];
        const src = target.dataset.lightboxSrc;
        const caption = target.dataset.lightboxCaption || "";
        const img = target.querySelector("img");

        lightboxImg.setAttribute("src", src);
        lightboxImg.setAttribute("alt", img ? img.getAttribute("alt") || caption : caption);
        if (lightboxCaption) lightboxCaption.textContent = caption;
    };

    const openLightbox = (trigger) => {
        const list = visibleThumbs();
        const index = list.indexOf(trigger);
        if (index === -1) return;

        lastTrigger = trigger;
        showLightboxAt(index, list);
        lightbox.hidden = false;
        document.body.classList.add("menu-open");
        if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        lightboxImg.setAttribute("src", "");
        document.body.classList.remove("menu-open");
        if (lastTrigger) {
            lastTrigger.focus();
            lastTrigger = null;
        }
    };

    thumbs.forEach((thumb) => {
        thumb.addEventListener("click", () => openLightbox(thumb));
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", () => showLightboxAt(currentThumbIndex - 1));
    }
    if (lightboxNext) {
        lightboxNext.addEventListener("click", () => showLightboxAt(currentThumbIndex + 1));
    }

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (lightbox.hidden) return;
        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            showLightboxAt(currentThumbIndex - 1);
        } else if (event.key === "ArrowRight") {
            showLightboxAt(currentThumbIndex + 1);
        }
    });
});
