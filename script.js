// ================================
// Mouse Glow Effect
// ================================
document.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--x", e.clientX + "px");
    document.documentElement.style.setProperty("--y", e.clientY + "px");
});

// ================================
// Scroll Reveal Animation
// ================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(40px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 700,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

            observer.unobserve(entry.target);
        }

    });
}, {
    threshold: 0.15
});

// Semua elemen yang ingin dianimasikan
document
    .querySelectorAll("section, .hero, .card")
    .forEach((element) => observer.observe(element));


// ================================
// Smooth Scroll
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});