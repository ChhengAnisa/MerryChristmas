// ===== COUNTDOWN (Sum Sophorn) =====

function updateCountdown() {
  var now = new Date();
  var year = now.getFullYear();
  var message = document.getElementById("countdown-message");

  // Is today December 25? (month 11 = December)
  var isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;

  if (isChristmasDay) {
    document.getElementById("days").innerHTML = "0";
    document.getElementById("hours").innerHTML = "0";
    document.getElementById("minutes").innerHTML = "0";
    document.getElementById("seconds").innerHTML = "0";
    message.innerHTML = "&#127877; Merry Christmas! &#127881; &#127876;";
    return;
  }

  // Target: December 25 of this year at 00:00
  var target = new Date(year, 11, 25, 0, 0, 0);

  // If Christmas already passed this year, count to next year
  if (now > target) {
    target = new Date(year + 1, 11, 25, 0, 0, 0);
  }

  message.innerHTML = "";

  var diff = target - now; // milliseconds left

  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  var minutes = Math.floor((diff / (1000 * 60)) % 60);
  var seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;
}

// Run once now, then every 1 second
updateCountdown();
setInterval(updateCountdown, 1000);
