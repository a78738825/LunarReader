const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

// Generate stars
const STAR_COUNT = 250;  // adjust later if needed
let stars = [];

for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.2, // radius
        opacity: Math.random(),
        dOpacity: Math.random() * 0.015 + 0.005 // twinkle speed
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.opacity})`;
        ctx.fill();

        // Twinkle
        s.opacity += s.dOpacity;
        if (s.opacity > 1 || s.opacity < 0) s.dOpacity *= -1;
    }

    requestAnimationFrame(draw);
}

draw();
