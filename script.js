
// Save Trip - Destination Scroll Animation

document.addEventListener("DOMContentLoaded", function () {

    const destinations = document.querySelectorAll(".destination");

    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    document.documentElement.classList.add("js-motion");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    destinations.forEach((card, index) => {

        card.style.setProperty(
            "--reveal-delay",
            `${index * 120}ms`
        );

        observer.observe(card);

    });

});


