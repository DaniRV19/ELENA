
/* =========================================================
   ELENA · PREGUNTA FINAL
   Archivo: assets/js/question.js

   - Control de la pregunta final.
   - Aparición de las respuestas.
   - Resultado personalizado.
   - Desplazamiento automático.
   - Pequeña celebración visual.
========================================================= */

(() => {
    "use strict";

    document.addEventListener("DOMContentLoaded", initQuestion);

    function initQuestion() {
        const screen = document.querySelector(".question-screen");

        if (!screen) return;

        const intro = screen.querySelector("#questionIntro");
        const answerButton = screen.querySelector("#questionAnswerButton");
        const answers = screen.querySelector("#questionAnswers");
        const result = screen.querySelector("#questionResult");

        const resultTitle = screen.querySelector("#resultTitle");
        const resultMessage = screen.querySelector("#resultMessage");

        const particles = screen.querySelector("#questionParticles");

        if (
            !intro ||
            !answerButton ||
            !answers ||
            !result ||
            !resultTitle ||
            !resultMessage
        ) {
            console.warn("Pregunta final: faltan elementos HTML necesarios.");
            return;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // Estado inicial
        answers.hidden = true;
        result.hidden = true;

        answerButton.hidden = false;

        // -------------------------------------------------
        // MOSTRAR RESPUESTAS
        // -------------------------------------------------

        answerButton.addEventListener("click", () => {
            answers.hidden = false;
            answers.classList.add("is-visible");

            answerButton.hidden = true;

            scrollToElement(answers);
        });

        // -------------------------------------------------
        // PROCESAR RESPUESTA
        // -------------------------------------------------

        const answerOptions = answers.querySelectorAll("[data-answer]");

        answerOptions.forEach((option) => {
            option.addEventListener("click", () => {
                const answer = option.dataset.answer;

                showResult(answer);
            });
        });

        function showResult(answer) {
            if (answer === "talk") {
                resultTitle.textContent = "Entonces hablemos.";

                resultMessage.textContent =
                    "Lo importante para mí es que podamos hablar de lo que sentimos, " +
                    "con tranquilidad, sinceridad y sin prisas. Quiero que esto " +
                    "sea algo bonito para los dos.";
            } else {
                resultTitle.textContent = "Me acabas de hacer muy feliz.";

                resultMessage.textContent =
                    "No sabes la ilusión que me hace poder seguir escribiendo " +
                    "esta historia contigo. Ojalá nos queden muchísimos momentos, " +
                    "risas, aventuras y recuerdos por compartir.";
            }

            intro.hidden = true;
            answers.hidden = true;

            result.hidden = false;
            result.classList.add("is-visible");

            if (answer !== "talk") {
                celebrate();
            }

            // Esperamos al siguiente pintado para desplazar al resultado
            requestAnimationFrame(() => {
                scrollToElement(result);
            });
        }

        // -------------------------------------------------
        // DESPLAZAMIENTO
        // -------------------------------------------------

        function scrollToElement(element) {
            if (!element) return;

            element.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "center"
            });
        }

        // -------------------------------------------------
        // CELEBRACIÓN
        // -------------------------------------------------

        function celebrate() {
            if (!particles || reducedMotion) return;

            const symbols = ["♥", "✦", "♡", "✧"];

            for (let i = 0; i < 24; i++) {
                const particle = document.createElement("span");

                particle.className = "question-floating-particle";
                particle.textContent =
                    symbols[Math.floor(Math.random() * symbols.length)];

                particle.style.left = `${Math.random() * 100}%`;
                particle.style.bottom = `${-10 - Math.random() * 30}px`;
                particle.style.fontSize = `${12 + Math.random() * 16}px`;
                particle.style.animationDuration = `${3 + Math.random() * 3}s`;
                particle.style.animationDelay = `${Math.random() * 0.8}s`;

                particles.appendChild(particle);

                window.setTimeout(() => {
                    particle.remove();
                }, 7500);
            }
        }
    }
})();
