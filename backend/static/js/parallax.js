/* NOT GONNA BE USING THIS TEXT ANIMATION */

/* ------------------------------------
   Cursor-based Parallax Shadows
------------------------------------ */
document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5; // -0.5 to 0.5
    const y = e.clientY / window.innerHeight - 0.5;

    // Select elements to apply shadow/parallax
    const parallaxElements = document.querySelectorAll(".parallax");

    parallaxElements.forEach(el => {
        const shadowX = x * 15; // max 15px horizontal shadow
        const shadowY = y * 15; // max 15px vertical shadow
        const rotateX = y * 5;  // subtle tilt
        const rotateY = -x * 5;

        el.style.boxShadow = `${shadowX}px ${shadowY}px 25px rgba(0,0,0,0.2)`;
        el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
});
