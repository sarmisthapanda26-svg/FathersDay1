// Elements
const btn = document.getElementById("surpriseBtn");
const gift = document.getElementById("gift");
const message = document.getElementById("message");
const music = document.getElementById("music");
const confettiContainer = document.getElementById("confetti-container");

// Surprise Button
btn.addEventListener("click", openSurprise);
gift.addEventListener("click", openSurprise);

function openSurprise() {

    message.style.display = "block";

    gift.innerHTML = "💖";

    gift.style.transform = "scale(1.3)";

    btn.innerHTML = "❤️ Happy Father's Day ❤️";

    // Play Music (if music.mp3 exists)
    music.play().catch(() => {});

    createConfetti();

    startFireworks();
    startSlideshow();
}

// ----------------------
// Confetti
// ----------------------

function createConfetti() {

    const colors = [
        "#ff0000",
        "#00ff00",
        "#00ccff",
        "#ffff00",
        "#ff00ff",
        "#ffffff"
    ];

    for (let i = 0; i < 250; i++) {

        let confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        confetti.style.opacity = Math.random();

        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 6000);
    }
}

// ----------------------
// Fireworks
// ----------------------

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

let particles = [];

function random(min, max) {

    return Math.random() * (max - min) + min;

}

function Firework() {

    this.x = random(100, canvas.width - 100);

    this.y = random(100, canvas.height / 2);

    this.color =
        `hsl(${Math.random() * 360},100%,60%)`;

    for (let i = 0; i < 60; i++) {

        particles.push({

            x: this.x,

            y: this.y,

            radius: 2 + Math.random() * 2,

            dx: random(-5, 5),

            dy: random(-5, 5),

            life: 100,

            color: this.color

        });

    }

}

function animate() {

    requestAnimationFrame(animate);

    ctx.fillStyle = "rgba(0,0,0,0.15)";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.dx;

        p.y += p.dy;

        p.dy += 0.02;

        p.life--;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = p.color;

        ctx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

}

animate();

let fireworkInterval;

function startFireworks() {

    if (fireworkInterval) return;

    fireworkInterval = setInterval(() => {

        new Firework();

    }, 700);

}
const photos = [
    "dad1.jpg.jpeg",
    "dad2.jpg.jpeg",
    "dad3.jpg.jpeg",
    "dad4.jpg.jpeg",
    "dad5.jpg.jpeg"
];

let currentPhoto = 0;

function startSlideshow() {

    const img = document.getElementById("photo");

    img.style.opacity = 1;

    setInterval(() => {

        currentPhoto++;

        if(currentPhoto >= photos.length){
            currentPhoto = 0;
        }

        img.style.opacity = 0;

        setTimeout(() => {

            img.src = photos[currentPhoto];

            img.style.opacity = 1;

        },500);

    },3000);

}