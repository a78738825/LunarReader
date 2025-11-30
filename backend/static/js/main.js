// =======================================================
// STARFIELD WITH HIGH-DPI SUPPORT & COLORED STARS
// =======================================================

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

// Star colors: white, bluish, warm
const colors = [
    "rgba(255,255,255,OP)",   // white
    "rgba(180,200,255,OP)",   // bluish
    "rgba(255,220,180,OP)"    // warm star
];

// Resize canvas for device pixel ratio (eliminates stripes)
function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transforms
    ctx.scale(dpr, dpr);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Generate stars
const STAR_COUNT = 250;
let stars = [];

for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.2 + 0.2,
        opacity: Math.random(),
        dOpacity: Math.random() * 0.015 + 0.005
    });
}

// Draw loop
function drawStars() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)].replace("OP", s.opacity);
        ctx.fill();

        // Twinkle effect
        s.opacity += s.dOpacity;
        if (s.opacity > 1 || s.opacity < 0) s.dOpacity *= -1;
    }

    requestAnimationFrame(drawStars);
}

drawStars();


// =======================================================
// THEME SWITCHER (New Moon, Eclipse, Dawn)
// =======================================================
const themes = ["theme-newmoon", "theme-eclipse", "theme-dawn"];
let currentThemeIndex = 0;

function applyTheme(themeClass) {
    document.body.classList.remove(...themes);
    document.body.classList.add(themeClass);
}

// Default theme
applyTheme("theme-newmoon");

// Optional: auto-cycle for demo
// setInterval(() => {
//     currentThemeIndex = (currentThemeIndex + 1) % themes.length;
//     applyTheme(themes[currentThemeIndex]);
// }, 15000);
