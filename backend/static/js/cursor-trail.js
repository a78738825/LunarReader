/* ------------------------------------
   Cursor Sparkle Trail Logic
------------------------------------ */

let trails = [];
let mouseX = 0, mouseY = 0;
let enabled = false;

const toggle = document.getElementById('cursor-trail-toggle');

toggle.addEventListener('change', e => {
    enabled = e.target.checked;
    if (enabled && trails.length === 0) initTrail();
    if (!enabled) hideTrail();
});

// create trail elements
function initTrail() {
    const trailCount = 12;
    for (let i = 0; i < trailCount; i++) {
        const dot = document.createElement('div');
        dot.classList.add('cursor-trail');
        if (i % 2 === 0) dot.classList.add('sparkle');
        document.body.appendChild(dot);
        trails.push({el: dot, x: 0, y: 0});
    }
}

function hideTrail() {
    trails.forEach(t => t.el.remove());
    trails = [];
}

window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateTrail() {
    if (!enabled) return requestAnimationFrame(animateTrail);

    let x = mouseX;
    let y = mouseY;

    trails.forEach((trail, index) => {
        trail.x += (x - trail.x) * 0.2;
        trail.y += (y - trail.y) * 0.2;

        trail.el.style.transform = `translate(${trail.x}px, ${trail.y}px)`;
        trail.el.style.opacity = (trails.length - index) / trails.length;

        x = trail.x;
        y = trail.y;
    });

    requestAnimationFrame(animateTrail);
}

animateTrail();
