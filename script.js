/* =====================================
   BEAUTÉS DE MERVEILLE
   Interactive Website Features
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* INSPIRATIONAL QUOTES */

    const quotes = [
        "Your body is not a problem to solve. It is a story to honor.",
        "You deserve to take up space beautifully and confidently.",
        "Elegance begins the moment you embrace who you are.",
        "Confidence is not a size. It is a way of being.",
        "Your beauty does not need permission to shine.",
        "Every curve tells a story worth celebrating."
    ];

    const quoteText = document.getElementById("quote-text");
    const quoteButton = document.getElementById("new-quote-btn");

    if (quoteText && quoteButton) {

        quoteButton.addEventListener("click", function () {

            const currentQuote = quoteText.textContent.trim();

            const availableQuotes = quotes.filter(
                quote => quote !== currentQuote.replace(/^"|"$/g, "")
            );

            const randomIndex = Math.floor(
                Math.random() * availableQuotes.length
            );

            quoteText.textContent =
                '"' + availableQuotes[randomIndex] + '"';

        });
    }

    /* GALLERY LIGHTBOX */

    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.getElementById("close-lightbox");

    const galleryButtons = document.querySelectorAll(
        ".gallery-image-button"
    );

    if (lightbox && lightboxImage && closeButton) {

        galleryButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const image = button.querySelector("img");

                if (!image) return;

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                lightbox.showModal();

            });

        });

        closeButton.addEventListener("click", function () {
            lightbox.close();
        });

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                lightbox.close();
            }
        });

        lightbox.addEventListener("close", function () {
            lightboxImage.removeAttribute("src");
        });
    }

});
