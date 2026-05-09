/* ----- NAVIGATION BAR (mobile toggle) ----- */
function myMenuFunction(){
    const menuBtn = document.getElementById("myNavMenu");
    if(menuBtn.className === "nav-menu"){
        menuBtn.className += " responsive";
    } else {
        menuBtn.className = "nav-menu";
    }
}

/* Close mobile menu when a link is clicked */
document.querySelectorAll(".nav-menu .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("myNavMenu");
        if (menu && menu.classList.contains("responsive")) {
            menu.className = "nav-menu";
        }
    });
});

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
function headerShadow() {
    const navHeader = document.getElementById("header");
    if (!navHeader) return;
    const scrolled = document.body.scrollTop > 50 || document.documentElement.scrollTop > 50;
    navHeader.classList.toggle("scrolled", scrolled);
}
window.addEventListener("scroll", headerShadow);
headerShadow();

/* ----- DOWNLOAD CV BUTTONS ----- */
const buttons = document.getElementsByClassName("downloadBtn");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = "assets/CV Abu Mohammad Younus.pdf";
        link.download = "CV Abu Mohammad Younus.pdf";
        link.click();
    });
}

/* ----- TYPING EFFECT ----- */
if (typeof Typed !== "undefined") {
    new Typed(".typedText", {
        strings: [
            "Full-Stack Developer",
            "Frontend Engineer",
            "UI Enthusiast",
            "Competitive Programmer"
        ],
        loop: true,
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1800
    });
}

/* ----- SCROLL REVEAL ANIMATIONS ----- */
if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
        origin: "top",
        distance: "60px",
        duration: 1400,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false
    });

    /* HERO */
    sr.reveal(".featured-text-card", {});
    sr.reveal(".featured-name",      { delay: 100 });
    sr.reveal(".featured-text-info", { delay: 200 });
    sr.reveal(".featured-text-btn",  { delay: 250 });
    sr.reveal(".social_icons",       { delay: 300 });
    sr.reveal(".featured-image",     { delay: 350, origin: "bottom" });

    /* STATS */
    sr.reveal(".stat-card", { interval: 120, origin: "bottom" });

    /* HEADERS */
    sr.reveal(".top-header", {});

    /* PROJECTS & SKILLS */
    sr.reveal(".project-col", { interval: 150, origin: "bottom" });

    const srLeft = ScrollReveal({
        origin: "left",
        distance: "60px",
        duration: 1400,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false
    });
    srLeft.reveal(".about-info",   { delay: 100 });
    srLeft.reveal(".contact-info", { delay: 100 });

    const srRight = ScrollReveal({
        origin: "right",
        distance: "60px",
        duration: 1400,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false
    });
    srRight.reveal(".skills-box",   { interval: 120 });
    srRight.reveal(".form-control", { delay: 100 });
}

/* ----- ACTIVE NAV LINK ON SCROLL ----- */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute("id");
        const link = document.querySelector(".nav-menu a[href*=" + sectionId + "]");
        if (!link) return;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            link.classList.add("active-link");
        } else {
            link.classList.remove("active-link");
        }
    });
}
window.addEventListener("scroll", scrollActive);

/* ----- COPYRIGHT YEAR ----- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ----- CONTACT FORM (EmailJS) ----- */
(function initEmailJS(){
    if (typeof emailjs !== "undefined") {
        emailjs.init("XBfWRN6lQoANzsAdT"); // public key
    }
})();

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (typeof emailjs === "undefined") {
            alert("Email service is unavailable right now. Please email me directly.");
            return;
        }
        emailjs.sendForm("service_nszcypc", "template_1xafhqn", this).then(
            () => {
                alert("Message sent successfully — I'll get back to you soon!");
                contactForm.reset();
            },
            (error) => {
                alert("Failed to send message, please try again.");
                console.error("EmailJS error:", error);
            }
        );
    });
}
