
// Nebula toggle
document.getElementById("nebulaToggle").addEventListener("change", (e) => {
  const enabled = e.target.checked;
  document.body.classList.toggle("nebula-enabled", enabled);
});

// Theme dropdown
document.getElementById("themeSelect").addEventListener("change", (e) => {
  document.body.dataset.theme = e.target.value;
});
