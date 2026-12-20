// Hero - Chheng Anisa

// Typing effect for the subtitle
const subtitle = document.querySelector(".hero-subtitle");
const fullText = subtitle.textContent;
subtitle.textContent = "";
let i = 0;

function type() {
  if (i < fullText.length) {
    subtitle.textContent += fullText.charAt(i);
    i++;
    setTimeout(type, 45);
  }
}
type();

// Click the title to make stars pop up
const title = document.querySelector(".hero-title");
title.style.cursor = "pointer";

title.addEventListener("click", function (event) {
  for (let n = 0; n < 12; n++) {
    const star = document.createElement("span");
    star.textContent = n % 2 === 0 ? "\u2B50" : "\u2728";
    star.style.position = "fixed";
    star.style.left = event.clientX + "px";
    star.style.top = event.clientY + "px";
    star.style.fontSize = "1.5rem";
    star.style.pointerEvents = "none";
    star.style.zIndex = "999";
    document.body.appendChild(star);

    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    const animation = star.animate(
      [
        { transform: "translate(0, 0)", opacity: 1 },
        { transform: "translate(" + x + "px, " + y + "px)", opacity: 0 }
      ],
      { duration: 900 }
    );
    animation.onfinish = function () {
      star.remove();
    };
  }
});

// Add gentle mouse-driven parallax to the Santa illustration
const hero = document.querySelector("#hero");
const santaWrap = document.querySelector(".santa-wrap");

if (window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("mousemove", function (event) {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
    const y = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
    santaWrap.style.setProperty("--santa-x", x * 14 + "px");
    santaWrap.style.setProperty("--santa-y", y * 10 + "px");
  });

  hero.addEventListener("mouseleave", function () {
    santaWrap.style.setProperty("--santa-x", "0px");
    santaWrap.style.setProperty("--santa-y", "0px");
  });
}
