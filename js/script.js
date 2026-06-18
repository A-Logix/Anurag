
// ===========================
// Typing Animation
// ===========================

const text = "Anurag Sagar";
let i = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing");

function typeLoop() {
    if (!isDeleting) {
        typingElement.textContent = text.substring(0, i + 1);
        i++;

        if (i === text.length) {
            isDeleting = true;
            setTimeout(typeLoop, 1200); // Pause after typing
            return;
        }
    } else {
        typingElement.textContent = text.substring(0, i - 1);
        i--;

        if (i === 0) {
            isDeleting = false;
        }
    }

    setTimeout(typeLoop, isDeleting ? 80 : 120);
}

window.onload = typeLoop;
// ===========================
// Theme Toggle
// ===========================

const themeBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {

        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "🌙";

    }

});


// ===========================
// Scroll Reveal Animation
// ===========================

const cards = document.querySelectorAll(".card");

function revealCards() {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

}

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all .7s ease";

});

window.addEventListener("scroll", revealCards);
revealCards();


// ===========================
// Active Navigation
// ===========================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item =>
            item.classList.remove("active")
        );

        link.classList.add("active");

    });

});


// ===========================
// Back To Top Button
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";
topBtn.id = "topBtn";

document.body.appendChild(topBtn);

Object.assign(topBtn.style, {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "none",
    background: "#6c3bff",
    color: "white",
    fontSize: "20px",
    cursor: "pointer",
    display: "none",
    zIndex: "9999"
});

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===========================
// Console Welcome Message
// ===========================

console.log("🚀 Welcome to Anurag Portfolio");

