/* =========================
   BOTÃO COMEÇAR
========================= */

const enterBtn = document.getElementById("enter");

if (enterBtn) {

    enterBtn.addEventListener("click", () => {

        document
            .querySelector(".counter")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}

/* =========================
   TYPED.JS
========================= */

new Typed("#typed", {

    strings: [
        "Tenho algo especial para te mostrar...",
        "Uma viagem pelas nossas memórias ❤️",
        "Cada momento com você é único ✨",
        "Preparada para reviver nossa história?"
    ],

    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 2000,
    loop: true

});

/* =========================
   CONTADOR NAMORO
========================= */

const startDate = new Date("2025-08-24T00:00:00");

function updateTimer() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (diff / 1000) % 60
    );

    document.getElementById("timer").innerHTML =
        `
        ${days} dias<br>
        ${hours}h ${minutes}m ${seconds}s ❤️
        `;
}

updateTimer();
setInterval(updateTimer, 1000);

/* =========================
   REVEAL SCROLL
========================= */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {
    threshold: 0.15
});

document
    .querySelectorAll(".reveal")
    .forEach(el => observer.observe(el));

/* =========================
   LIGHTBOX
========================= */

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox img");

document
    .querySelectorAll(".memory-card img")
    .forEach(img => {

        img.addEventListener("click", () => {

            lightbox.classList.add("active");

            lightboxImg.src = img.src;

        });

    });

lightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

/* =========================
   CORAÇÕES
========================= */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 6 + 6 + "s";

    document
        .querySelector(".hearts")
        .appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 600);

/* =========================
   100 MOTIVOS
========================= */

const reasons = [

    "Seu sorriso ilumina meu dia ❤️",
    "Seu abraço é meu lugar favorito",
    "Você me faz feliz sem esforço",
    "Você é linda até quando diz que não está",
    "Você acredita em mim",
    "Você faz os dias difíceis parecerem leves",
    "Seu olhar me acalma",
    "Você torna qualquer momento especial",
    "Você é minha melhor companhia",
    "Você transformou minha vida para melhor",
    "Você é minha pessoa favorita",
    "Você me faz rir sempre",
    "Você é meu porto seguro",
    "Você me inspira todos os dias",
    "Você faz meu coração acelerar",
    "Você é simplesmente você 💖"

];

const reasonBtn =
    document.getElementById("reasonBtn");

const reason =
    document.getElementById("reason");

reasonBtn.addEventListener("click", () => {

    const randomReason = reasons[
        Math.floor(
            Math.random() * reasons.length
        )
    ];

    reason.style.opacity = 0;

    setTimeout(() => {

        reason.innerText = randomReason;

        reason.style.opacity = 1;

    }, 200);

});

/* =========================
   FUNDO ESTRELADO
========================= */

const canvas =
    document.getElementById("stars");

const ctx =
    canvas.getContext("2d");

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

const stars = [];

for (let i = 0; i < 250; i++) {

    stars.push({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        radius: Math.random() * 2 + 0.5,

        speed: Math.random() * 0.25 + 0.05

    });

}

function animateStars() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    stars.forEach(star => {

        star.y += star.speed;

        if (star.y > canvas.height) {

            star.y = -10;

            star.x =
                Math.random() *
                canvas.width;

        }

        ctx.beginPath();

        ctx.arc(

            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2

        );

        ctx.fillStyle =
            "rgba(255,255,255,.9)";

        ctx.fill();

    });

    requestAnimationFrame(
        animateStars
    );

}

animateStars();

/* =========================
   GSAP
========================= */

gsap.from(".hero-content", {

    opacity: 0,
    y: 100,
    duration: 2,
    ease: "power4.out"

});

gsap.utils
    .toArray(".memory-card")
    .forEach(card => {

        gsap.from(card, {

            opacity: 0,
            y: 120,

            duration: 1,

            scrollTrigger: {

                trigger: card,

                start: "top 85%"

            }

        });

    });

gsap.from(".ending-content", {

    opacity: 0,

    scale: .8,

    duration: 1.5,

    scrollTrigger: {

        trigger: ".ending",

        start: "top 70%"

    }

});