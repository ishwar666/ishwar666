const body = document.body;
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const year = document.getElementById("year");

if (year) year.textContent = new Date().getFullYear();

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
  });
}

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    portfolioItems.forEach((item) => {
      const matched = filter === "all" || item.dataset.category === filter;
      item.style.display = matched ? "block" : "none";
    });
  });
});

const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

if (form && feedback) {
  form.addEventListener("submit", () => {
    feedback.textContent = "Thanks! Your details are ready to send to ishar.sarma@gmail.com.";
  });
}
