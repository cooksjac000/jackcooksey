document.documentElement.classList.add("photo-reveal");

document.addEventListener("DOMContentLoaded", () => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  for (const photo of document.querySelectorAll(".photo")) {
    const art = photo.closest(".art");
    const show = () => art.classList.add("photo-ready");

    photo.decode().then(show, show);
  }

  if (motion.matches) return;

  const lines = Array.from(document.querySelectorAll("[data-type]"), (element) => {
    const text = element.textContent;
    const original = document.createElement("span");
    const preview = document.createElement("span");

    original.className = "typing-original";
    original.textContent = text;
    preview.className = "typing-preview";
    preview.setAttribute("aria-hidden", "true");
    element.classList.add("typing");
    element.replaceChildren(original, preview);
    const interval = Number(element.dataset.type) || 42;
    return { element, preview, text, interval, characters: Array.from(text) };
  });

  // All lines start together, including labels further down the page.
  const start = performance.now();
  let frame;

  function finish(line) {
    line.element.textContent = line.text;
    line.element.classList.remove("typing");
  }

  function writeText(now) {
    for (const line of lines) {
      if (!line.element.classList.contains("typing")) continue;

      const length = Math.floor((now - start) / line.interval) + 1;
      if (length >= line.characters.length) {
        finish(line);
      } else {
        line.preview.textContent = line.characters.slice(0, length).join("");
      }
    }
    if (lines.some(({ element }) => element.classList.contains("typing"))) {
      frame = requestAnimationFrame(writeText);
    }
  }

  frame = requestAnimationFrame(writeText);
  motion.addEventListener("change", ({ matches }) => {
    if (!matches) return;
    cancelAnimationFrame(frame);
    lines.forEach(finish);
  });
});
