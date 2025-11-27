const sky = document.querySelector('.sky');

// Create static stars
for (let i = 0; i < 100; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.top = Math.random() * window.innerHeight + 'px';
  star.style.left = Math.random() * window.innerWidth + 'px';
  star.style.width = star.style.height = Math.random() * 2 + 1 + 'px';
  sky.appendChild(star);
}

// Create a shooting star
function createShootingStar() {
  const shootingStar = document.createElement('div');
  shootingStar.classList.add('shooting-star');

  // Start anywhere near top-left
  const startX = Math.random() * window.innerWidth * 0.8;
  const startY = Math.random() * window.innerHeight * 0.5;
  shootingStar.style.left = startX + 'px';
  shootingStar.style.top = startY + 'px';

  // Random angle (20–70 degrees downward)
  const angleDeg = Math.random() * 50 + 20;
  const angleRad = angleDeg * (Math.PI / 180);

  // Random distance
  const distance = Math.random() * 500 + 300;
  const dx = Math.cos(angleRad) * distance;
  const dy = Math.sin(angleRad) * distance;

  // Set CSS variables for animation
  shootingStar.style.setProperty('--dx', dx + 'px');
  shootingStar.style.setProperty('--dy', dy + 'px');
  shootingStar.style.setProperty('--angle', angleDeg + 'deg');

  // Randomize length and speed
  shootingStar.style.height = Math.random() * 80 + 50 + 'px';
  const duration = Math.random() * 1.5 + 0.8; // seconds
  shootingStar.style.animationDuration = duration + 's';

  sky.appendChild(shootingStar);

  // Remove after animation
  setTimeout(() => shootingStar.remove(), duration * 1000);
}

// Shoot stars at random intervals
setInterval(() => {
  createShootingStar();
}, Math.random() * 1500 + 500); // every 0.5–2s
