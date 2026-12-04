document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.08 });

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(25px)";
  section.style.transition = "opacity .7s ease, transform .7s ease";
  observer.observe(section);
});
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeButton.textContent = "🌙 Dark Mode";
  } else {
    themeButton.textContent = "☀ Light Mode";
  }
});
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        emailError.textContent = "Please enter your email.";
    } 
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
    } 
    else {
        emailError.textContent = "Email submitted successfully!";
        emailInput.value = "";
    }
});
const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
