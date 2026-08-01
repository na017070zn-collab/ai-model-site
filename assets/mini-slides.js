(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = document.getElementById("dots");
  const pageText = document.getElementById("pageText");
  const next = document.getElementById("next");
  let current = 0;

  function renderDots() {
    if (!dots) return;
    dots.innerHTML = slides.map((_, index) => `<span class="dot${index === current ? " active" : ""}"></span>`).join("");
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    if (pageText) pageText.textContent = `${current + 1} / ${slides.length}`;
    renderDots();
  }

  if (next) next.addEventListener("click", () => goTo(current + 1));
  window.addEventListener("keydown", (event) => {
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      goTo(current + 1);
    }
    if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      goTo(current - 1);
    }
  });

  renderDots();
  goTo(0);
})();
