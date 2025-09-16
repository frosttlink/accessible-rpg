const root = document.documentElement;

// Acessibilidade
document.getElementById("increase-font").addEventListener("click", () => {
  const fs = parseFloat(getComputedStyle(root).fontSize);
  root.style.fontSize = Math.min(22, fs + 1) + "px";
});
document.getElementById("decrease-font").addEventListener("click", () => {
  const fs = parseFloat(getComputedStyle(root).fontSize);
  root.style.fontSize = Math.max(12, fs - 1) + "px";
});
document.getElementById("toggle-contrast").addEventListener("click", () => {
  if (document.body.getAttribute("data-contrast") === "high") {
    document.body.removeAttribute("data-contrast");
  } else {
    document.body.setAttribute("data-contrast", "high");
  }
});
document.getElementById("toggle-grayscale").addEventListener("click", () => {
  if (document.body.getAttribute("data-grayscale") === "true") {
    document.body.removeAttribute("data-grayscale");
  } else {
    document.body.setAttribute("data-grayscale", "true");
  }
});

const sistemas = document.querySelectorAll('.sistema');

function checkInView() {
  const triggerBottom = window.innerHeight * 0.85;
  sistemas.forEach(sistema => {
    const rect = sistema.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      sistema.classList.add('in-view');
    }
  });
}

window.addEventListener('scroll', checkInView);
window.addEventListener('load', checkInView);