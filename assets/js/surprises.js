
/* =========================================================
   ELENA · SORPRESAS INTERACTIVAS
   Archivo: assets/js/surprises.js

   - Apertura individual.
   - Mensajes personalizados.
   - Efectos visuales diferentes.
   - Contador de descubrimientos.
   - Cierre especial.
   - Acceso a la pregunta final al descubrirlas todas.
========================================================= */

(() => {
    "use strict";

    const items = [...document.querySelectorAll(".surprise-item")];

    const counterFill = document.getElementById("surpriseCounterFill");
    const counterText = document.getElementById("surpriseCounterText");
    const finale = document.getElementById("surprisesFinale");
    const questionButton = document.getElementById("goToQuestion");

    if (!items.length || !counterFill || !counterText || !finale) {
        console.warn("ELENA: faltan elementos del módulo de sorpresas.");
        return;
    }

    const discovered = new Set();

    const effects = {
        letter: {
            symbol: "♥",
            className: "particle-heart",
            amount: 12
        },
        wish: {
            symbol: "✦",
            className: "particle-sparkle",
            amount: 16
        },
        star: {
            symbol: "✧",
            className: "particle-star",
            amount: 22
        }
    };

    function createParticles(item, type) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const effect = effects[type];

        if (!effect) return;

        const container = document.createElement("div");
        container.className = "surprise-particles";
        container.setAttribute("aria-hidden", "true");

        item.appendChild(container);

        for (let i = 0; i < effect.amount; i++) {
            const particle = document.createElement("span");

            particle.className = `surprise-particle ${effect.className}`;
            particle.textContent = effect.symbol;

            const angle = Math.random() * Math.PI * 2;
            const distance = 45 + Math.random() * 105;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.style.setProperty("--particle-x", `${x}px`);
            particle.style.setProperty("--particle-y", `${y}px`);
            particle.style.setProperty("--particle-delay", `${Math.random() * 180}ms`);
            particle.style.setProperty("--particle-rotation", `${Math.random() * 100 - 50}deg`);

            container.appendChild(particle);
        }

        window.setTimeout(() => {
            container.remove();
        }, 1200);
    }

    function showFinale() {
        if (finale.classList.contains("is-visible")) return;

        finale.classList.add("is-visible");

        if (questionButton) {
            questionButton.hidden = false;
        }

        finale.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "center"
        });
    }

    function updateCounter() {
        const total = items.length;
        const opened = discovered.size;

        counterFill.style.width = `${(opened / total) * 100}%`;
        counterText.textContent = `${opened} de ${total}`;

        if (opened === total) {
            showFinale();
        }
    }

    function openSurprise(item) {
        const trigger = item.querySelector("[data-surprise-trigger]");
        const reveal = item.querySelector(".surprise-reveal");

        if (!trigger || !reveal) return;

        const isOpen = item.classList.contains("is-open");

        if (isOpen) {
            item.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");
            reveal.hidden = true;
            return;
        }

        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        reveal.hidden = false;

        const id = item.dataset.surprise;

        if (id && !discovered.has(id)) {
            discovered.add(id);
            createParticles(item, id);
            updateCounter();
        }
    }

    items.forEach((item) => {
        const trigger = item.querySelector("[data-surprise-trigger]");

        if (!trigger) return;

        trigger.addEventListener("click", () => {
            openSurprise(item);
        });
    });

    // El botón solo aparece cuando se han descubierto todas.
    if (questionButton) {
        questionButton.hidden = true;
    }

    updateCounter();

})();
