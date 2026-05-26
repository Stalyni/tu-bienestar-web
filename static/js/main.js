// Animación de aparición de las tarjetas de servicios
const cards = document.querySelectorAll(".servicio-card");

function mostrarCards() {
    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", mostrarCards);
mostrarCards();


// Movimiento suave del fondo con el mouse
window.addEventListener("mousemove", (e) => {
    const spans = document.querySelectorAll(".fondo-animado span");

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    spans.forEach((span, index) => {
        const movimiento = (index + 1) * 20;

        span.style.transform = `
            translate(
                ${x * movimiento}px,
                ${y * movimiento}px
            )
        `;
    });
});