// /js/hero.js
// Sistema de slider responsive con soporte de teclado, botones directos y gestos táctiles

document.addEventListener("DOMContentLoaded", () => {
    const slides = [
        {
            eyebrow: "01 / Archivo",
            title: "Archivo Actual",
            subtitle: "software - docencia",
            text: "Archivos de imagen y video relacionados a la práctica de escribir código.",
            ctaText: "Ver en trabajo →",
            ctaHref: "trabajo.html#proyecto-actual",
            images: {
                xs: "img/home/home_xs.png",
                md: "img/home/home_md.png",
                lg: "img/home/home_lg.png",
                xl: "img/home/home_xl.png",
                xxl: "img/home/home_xxl.png",
                "2xxl": "img/home/home_2xxl.png"
            }
        },
        {
            eyebrow: "02 / Archivo",
            title: "Archivo Ontogenia",
            subtitle: "software - agentes autónomos",
            text: "Etapas del crecimiento cerebral diseñadas con algoritmos generativos.",
            ctaText: "Explorar Ontogenia →",
            ctaHref: "trabajo.html#proyecto-ontogenia",
            images: {
                xs: "img/home/home_xs_ontogenia.png",
                md: "img/home/home_md_ontogenia.png",
                lg: "img/home/home_lg_ontogenia.png",
                xl: "img/home/home_xl_ontogenia.png",
                xxl: "img/home/home_xxl_ontogenia.png",
                "2xxl": "img/home/home_2xxl_ontogenia.png"
            }
        },
        {
            eyebrow: "03 / Archivo",
            title: "Archivo Colourdar",
            subtitle: "visualización de datos",
            text: "Temperaturas históricas de ciudades entre 2002 - 2011.",
            ctaText: "Explorar Colourdar →",
            ctaHref: "trabajo.html#proyecto-colourdar",
            images: {
                xs: "img/home/home_xs_colourdar.png",
                md: "img/home/home_md_colourdar.png",
                lg: "img/home/home_lg_colourdar.png",
                xl: "img/home/home_xl_colourdar.png",
                xxl: "img/home/home_xxl_colourdar.png",
                "2xxl": "img/home/home_2xxl_colourdar.png"
            }
        }
    ];

    let currentSlideIndex = 0;

    const heroGroup = document.querySelector(".hero__group");
    const heroEyebrow = document.getElementById("hero-eyebrow");
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.getElementById("hero-subtitle");
    const heroText = document.getElementById("hero-text");
    const heroCta = document.getElementById("hero-cta");
    const heroImageBox = document.querySelector(".hero__image");
    const heroImg = document.getElementById("hero-img");
    const heroSource2xxl = document.getElementById("hero-source-2xxl");
    const heroSourceXxl = document.getElementById("hero-source-xxl");
    const heroSourceXl = document.getElementById("hero-source-xl");
    const heroSourceLg = document.getElementById("hero-source-lg");
    const heroSourceMd = document.getElementById("hero-source-md");
    const slideIndicator = document.getElementById("slide-indicator");
    const prevButton = document.querySelector('[data-slide="prev"]');
    const nextButton = document.querySelector('[data-slide="next"]');
    const dotButtons = Array.from(document.querySelectorAll("[data-slide-index]"));

    if (!heroTitle || !heroImg) return;

    const updateSlide = (index) => {
        const slide = slides[index];
        currentSlideIndex = index;

        if (heroEyebrow) heroEyebrow.textContent = slide.eyebrow;
        heroTitle.textContent = slide.title;
        if (heroSubtitle) heroSubtitle.textContent = slide.subtitle;
        if (heroText) heroText.textContent = slide.text;
        if (heroCta) {
            heroCta.textContent = slide.ctaText;
            heroCta.setAttribute("href", slide.ctaHref);
        }

        if (heroSource2xxl) heroSource2xxl.setAttribute("srcset", slide.images["2xxl"]);
        if (heroSourceXxl) heroSourceXxl.setAttribute("srcset", slide.images.xxl);
        if (heroSourceXl) heroSourceXl.setAttribute("srcset", slide.images.xl);
        if (heroSourceLg) heroSourceLg.setAttribute("srcset", slide.images.lg);
        if (heroSourceMd) heroSourceMd.setAttribute("srcset", slide.images.md);
        heroImg.setAttribute("src", slide.images.xs);
        heroImg.setAttribute("alt", slide.title);

        if (slideIndicator) {
            slideIndicator.textContent = `${index + 1} / ${slides.length}`;
        }

        dotButtons.forEach((dot, dotIdx) => {
            const isActive = dotIdx === index;
            dot.classList.toggle("cta__dot--active", isActive);
            dot.setAttribute("aria-pressed", String(isActive));
        });
    };

    const nextSlide = () => {
        updateSlide((currentSlideIndex + 1) % slides.length);
    };

    const prevSlide = () => {
        updateSlide((currentSlideIndex - 1 + slides.length) % slides.length);
    };

    if (nextButton) nextButton.addEventListener("click", nextSlide);
    if (prevButton) prevButton.addEventListener("click", prevSlide);

    dotButtons.forEach((dot) => {
        dot.addEventListener("click", () => {
            const targetIndex = Number.parseInt(dot.dataset.slideIndex, 10);
            if (!Number.isNaN(targetIndex) && targetIndex >= 0 && targetIndex < slides.length) {
                updateSlide(targetIndex);
            }
        });
    });

    if (heroGroup) {
        heroGroup.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight") {
                nextSlide();
            } else if (event.key === "ArrowLeft") {
                prevSlide();
            }
        });
    }

    if (heroImageBox) {
        let touchStartX = 0;
        heroImageBox.addEventListener(
            "touchstart",
            (event) => {
                touchStartX = event.changedTouches[0].clientX;
            },
            { passive: true }
        );

        heroImageBox.addEventListener(
            "touchend",
            (event) => {
                const deltaX = event.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 40) {
                    if (deltaX < 0) nextSlide();
                    else prevSlide();
                }
            },
            { passive: true }
        );
    }

    updateSlide(currentSlideIndex);
});
