// ===== WISHES (Loun Bora) =====

var cards = document.querySelectorAll(".wish-card");

for (var i = 0; i < cards.length; i++) {
  cards[i].addEventListener("click", function () {
    // Turn the card over, or turn it back if already turned
    this.classList.toggle("flipped");
  });
}
