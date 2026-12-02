// Snow - Kheng Pisey

const snowBox = document.getElementById("snow");
const flakeSymbols = ["\u2744", "\u2745", "\u2746"];

function makeSnowflake() {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = flakeSymbols[Math.floor(Math.random() * flakeSymbols.length)];
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = 10 + Math.random() * 22 + "px";
  flake.style.opacity = 0.5 + Math.random() * 0.5;
  flake.style.animationDuration = 6 + Math.random() * 8 + "s";
  flake.style.animationDelay = "-" + Math.random() * 8 + "s";
  snowBox.appendChild(flake);
}

for (let i = 0; i < 60; i++) {
  makeSnowflake();
}

// Button to turn the snow on and off
const toggleButton = document.createElement("button");
toggleButton.className = "snow-toggle";
toggleButton.textContent = "Snow: ON \u2744";
document.body.appendChild(toggleButton);

let snowIsOn = true;

toggleButton.addEventListener("click", function () {
  snowIsOn = !snowIsOn;
  snowBox.style.display = snowIsOn ? "block" : "none";
  toggleButton.textContent = snowIsOn ? "Snow: ON \u2744" : "Snow: OFF";
});
