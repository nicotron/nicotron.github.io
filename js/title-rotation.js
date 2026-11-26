// /js/title-rotation.js
// Rotación de roles profesionales con soporte para prefers-reduced-motion

document.addEventListener("DOMContentLoaded", () => {
    const rotatingTitle = document.getElementById("rotating-title");
    if (!rotatingTitle) return;

    const titles = [
        "Product Designer",
        "Creative Technologist",
        "Computational Designer"
    ];

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
        rotatingTitle.textContent = titles.join(" · ");
        return;
    }

    let currentIndex = 0;
    const deleteSpeed = 45;
    const typeSpeed = 70;
    const pauseMs = 2400;

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const deleteCharByChar = async () => {
        let text = rotatingTitle.textContent;
        while (text.length > 0) {
            text = text.slice(0, -1);
            rotatingTitle.textContent = text;
            await sleep(deleteSpeed);
        }
    };

    const appearCharByChar = async (text) => {
        let displayText = "";
        for (const char of text) {
            displayText += char;
            rotatingTitle.textContent = displayText;
            await sleep(typeSpeed);
        }
    };

    const rotateTitle = async () => {
        await sleep(pauseMs);
        while (true) {
            await deleteCharByChar();
            currentIndex = (currentIndex + 1) % titles.length;
            await appearCharByChar(titles[currentIndex]);
            await sleep(pauseMs);
        }
    };

    rotateTitle();
});
