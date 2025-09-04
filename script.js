// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Contact Form Submission (just a placeholder)
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent! (This is just a demo)");
  form.reset();
});