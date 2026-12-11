
/* =================================
   FALMEX PORTFOLIO
   Advanced JavaScript Effects
================================= */

// 1. TYPING ANIMATION

const welcomeText = document.querySelector(".welcome");

const messages = [
    "WELCOME TO MY DIGITAL WORLD",
    "CREATIVITY MEETS TECHNOLOGY",
    "BUILDING THE FUTURE"
];

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {
    const currentMessage = messages[messageIndex];

    if (!deleting) {
        welcomeText.textContent =
            currentMessage.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentMessage.length) {
            deleting = true;
            setTimeout(typeAnimation, 1800);
            return;
        }
    } else {
        welcomeText.textContent =
            currentMessage.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
        }
    }

    setTimeout(typeAnimation, deleting ? 45 : 85);
}

typeAnimation();


// 2. SCROLL REVEAL ANIMATION

const sections = document.querySelectorAll(".section");

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    revealObserver.observe(section);
});


// 3. NAVIGATION ACTIVE EFFECT

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.style.color = "";
        });

        link.style.color = "#c084fc";
    });
});


// 4. BUTTON CLICK EFFECT

const primaryButton = document.querySelector(".primary-btn");

primaryButton.addEventListener("click", () => {
    console.log("Welcome to FALMEX Portfolio!");
});


// 5. CONSOLE MESSAGE

console.log(
    "%c FALMEX PORTFOLIO ",
    "background:#9333ea;color:white;font-size:20px;padding:12px;"
);

console.log("Website successfully initialized!");

