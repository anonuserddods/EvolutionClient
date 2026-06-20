// ==============================
// CURSOR GLOW
// ==============================

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    if (!glow) return;

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

// ==============================
// FAQ ACCORDION
// ==============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        faqItems.forEach((faq) => {

            if (faq !== item) {
                faq.classList.remove("active");
            }

        });

        item.classList.toggle("active");

    });

});

// ==============================
// MOBILE MENU
// ==============================

const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

if (burger && navLinks) {

    burger.addEventListener("click", () => {

        navLinks.classList.toggle("mobile-active");

        if (navLinks.classList.contains("mobile-active")) {

            burger.innerHTML = "✕";

        } else {

            burger.innerHTML = "☰";

        }

    });

}

// ==============================
// CLOSE MOBILE MENU
// ==============================

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        if (!navLinks || !burger) return;

        navLinks.classList.remove("mobile-active");

        burger.innerHTML = "☰";

    });

});

// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.top = "10px";
        navbar.style.transform =
            "translateX(-50%) scale(.98)";

    } else {

        navbar.style.top = "20px";
        navbar.style.transform =
            "translateX(-50%) scale(1)";

    }

});

// ==============================
// REVEAL ANIMATION
// ==============================

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);

const revealElements = document.querySelectorAll(
    ".section, .adv-card, .feature-card, .stat-card"
);

revealElements.forEach((el) => {

    el.classList.add("hidden");

    observer.observe(el);

});

// ==============================
// HERO CARD PARALLAX
// ==============================

const heroCard = document.querySelector(".hero-card");

document.addEventListener("mousemove", (e) => {

    if (!heroCard) return;

    const x =
        (window.innerWidth / 2 - e.clientX) / 35;

    const y =
        (window.innerHeight / 2 - e.clientY) / 35;

    heroCard.style.transform =
        `translate(${x}px, ${y}px)`;

});

// ==============================
// SMOOTH BUTTON HOVER
// ==============================

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .buy-btn"
);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".3s";

    });

});

// ==============================
// SECTION ACTIVE LINK
// ==============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 200;

        const sectionHeight =
            section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach((link) => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active-link");

        }

    });

});

// ==============================
// PAGE LOADER EFFECT
// ==============================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ==============================
// CONSOLE BRANDING
// ==============================

console.log(`
███████╗██╗   ██╗ ██████╗ 
██╔════╝██║   ██║██╔═══██╗
█████╗  ██║   ██║██║   ██║
██╔══╝  ╚██╗ ██╔╝██║   ██║
███████╗ ╚████╔╝ ╚██████╔╝
╚══════╝  ╚═══╝   ╚═════╝

Evolution Client
Minecraft Bedrock Edition
`);