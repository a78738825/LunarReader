const sky = document.querySelector('.sky');

// Static stars
for (let i = 0; i < 100; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.top = Math.random() * window.innerHeight + 'px';
  star.style.left = Math.random() * window.innerWidth + 'px';
  star.style.width = star.style.height = (Math.random() * 2 + 1) + 'px';
  sky.appendChild(star);
}

// Shooting stars
function createShootingStar() {
  const shootingStar = document.createElement('div');
  shootingStar.classList.add('shooting-star');

  shootingStar.style.top = Math.random() * window.innerHeight * 0.5 + 'px';
  shootingStar.style.left = Math.random() * window.innerWidth * 0.5 + 'px';

  // trail length
  shootingStar.style.height = (Math.random() * 80 + 50) + 'px';

  const duration = Math.random() * 1.5 + 0.8;
  shootingStar.style.animationDuration = duration + 's';

  sky.appendChild(shootingStar);

  setTimeout(() => shootingStar.remove(), duration * 1000);
}

// random interval using recursive timeout
function loopShootingStars() {
  createShootingStar();
  setTimeout(loopShootingStars, Math.random() * 1500 + 500);
}

loopShootingStars();
