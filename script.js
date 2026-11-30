const anniversary = new Date("2026-12-17T00:00:00");

function updateCountdown() {
  const now = new Date();
  const distance = anniversary.getTime() - now.getTime();
  const message = document.getElementById("countdown-message");

  if (distance <= 0) {
    document.getElementById("days").textContent = "20";
    document.getElementById("hours").textContent = "♥";
    document.getElementById("minutes").textContent = "♥";
    document.getElementById("seconds").textContent = "♥";
    message.textContent = "Today we celebrate 20 beautiful years of love. Happy Anniversary! ♡";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 450);
});
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// If a photo has not been added yet, keep its pretty placeholder background visible.
document.querySelectorAll(".photo-card img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
});
