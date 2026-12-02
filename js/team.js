// ===== TEAM AND LIGHTS (Nith Phinat) =====

// ----- Twinkling lights -----
var lightsBox = document.getElementById("lights");
var colors = ["red", "gold", "white"];

for (var i = 0; i < 30; i++) {
  var bulb = document.createElement("div");
  bulb.className = "light " + colors[i % 3];
  // Each bulb starts its twinkle at a different time
  bulb.style.animationDelay = (Math.random() * 1.5) + "s";
  lightsBox.appendChild(bulb);
}

// ----- Click a name to show a message -----
var members = document.querySelectorAll(".team-member");
var teamMessage = document.getElementById("team-message");

for (var j = 0; j < members.length; j++) {
  members[j].addEventListener("click", function () {
    var name = this.querySelector("p").innerHTML;
    teamMessage.innerHTML = "&#127876; Merry Christmas from " + name + "! &#127877;";
  });
}
