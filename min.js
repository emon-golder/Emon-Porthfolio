
/* =====================================
   EMON GOLDER - PORTFOLIO WEBSITE
   JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE HAMBURGER MENU
===================================== */

const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector(".nav-menu");
const menuIconElement = menuIcon.querySelector("i");

menuIcon.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuIconElement.classList.replace("fa-bars", "fa-xmark");
    } else {
        menuIconElement.classList.replace("fa-xmark", "fa-bars");
    }

});


// Mobile menu click করলে বন্ধ হবে

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuIconElement.classList.replace("fa-xmark", "fa-bars");

    });

});



/* =====================================
   2. NAVBAR SCROLL EFFECT
===================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5, 9, 20, 0.97)";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.2)";

    } else {

        header.style.background = "rgba(8, 13, 28, 0.85)";
        header.style.boxShadow = "none";

    }

});



/* =====================================
   3. ACTIVE NAVBAR LINK
===================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});



/* =====================================
   4. SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(
    ".section-title, .about-container, .service-box, .portfolio-box, .contact-container"
);


revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";

});


const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});


revealElements.forEach(element => {

    revealObserver.observe(element);

});



/* =====================================
   5. TYPING ANIMATION
===================================== */
/* CONTINUOUS TYPING EFFECT */
const typingName = document.querySelector(".typing-name");

const nameText = "Emon Golder";

let index = 0;
let isDeleting = false;

function typingEffect() {

    typingName.textContent = nameText.substring(0, index);

    if (!isDeleting) {
        index++;
    } else {
        index--;
    }

    let speed = isDeleting ? 100 : 180;

    if (index > nameText.length) {

        isDeleting = true;
        index = nameText.length;
        speed = 1500;

    }

    if (index < 0) {

        isDeleting = false;
        index = 0;
        speed = 500;

    }

    setTimeout(typingEffect, speed);
}

typingEffect();


/* =====================================
   6. PORTFOLIO IMAGE HOVER EFFECT
===================================== */

const portfolioBoxes = document.querySelectorAll(".portfolio-box");

portfolioBoxes.forEach(box => {

    box.addEventListener("mouseenter", () => {

        box.style.transition = "0.4s";

    });

});



/* =====================================
   7. CONTACT FORM VALIDATION
===================================== */

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = contactForm.querySelector(
        'input[placeholder="Your Name"]'
    ).value.trim();

    const email = contactForm.querySelector(
        'input[type="email"]'
    ).value.trim();

    const subject = contactForm.querySelector(
        'input[placeholder="Subject"]'
    ).value.trim();

    const message = contactForm.querySelector(
        "textarea"
    ).value.trim();


    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields!");

        return;

    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address!");

        return;

    }


    alert(
        "Thank you " + name +
        "! Your message has been validated successfully."
    );


    contactForm.reset();

});


/*
NOTE:
এই Form এখন শুধু Validation করবে।
সত্যিকারের Email পাঠাতে EmailJS অথবা Backend
সংযুক্ত করতে হবে।
*/



/* =====================================
   8. BACK TO TOP BUTTON
===================================== */

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.classList.add("back-to-top");

document.body.appendChild(backToTop);


// Button CSS

const backToTopStyle = document.createElement("style");

backToTopStyle.innerHTML = `

.back-to-top {

    position: fixed;

    bottom: 30px;

    right: 30px;

    width: 45px;

    height: 45px;

    border: none;

    border-radius: 50%;

    background: linear-gradient(135deg, #38bdf8, #a855f7);

    color: white;

    font-size: 18px;

    cursor: pointer;

    display: flex;

    justify-content: center;

    align-items: center;

    opacity: 0;

    visibility: hidden;

    transform: translateY(20px);

    transition: 0.4s;

    z-index: 999;

    box-shadow: 0 0 20px rgba(56,189,248,0.3);

}

.back-to-top.show {

    opacity: 1;

    visibility: visible;

    transform: translateY(0);

}

.back-to-top:hover {

    transform: translateY(-6px);

}

`;

document.head.appendChild(backToTopStyle);


// Scroll করলে Button Show হবে

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Click করলে Top এ যাবে

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



/* =====================================
   9. PAGE LOADED MESSAGE
===================================== */

window.addEventListener("load", () => {

    console.log("EMON GOLDER Portfolio Website Loaded Successfully!");

});


document.addEventListener("DOMContentLoaded", () => {

    const circles = document.querySelectorAll(".progress-circle");

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const circle = entry.target;
                const target = Number(circle.dataset.progress);

                let current = 0;

                const duration = 1500;
                const interval = 15;
                const steps = duration / interval;
                const increment = target / steps;

                const percentageText =
                    circle.parentElement.querySelector(".percentage");

                const animation = setInterval(() => {

                    current += increment;

                    if (current >= target) {
                        current = target;
                        clearInterval(animation);
                    }

                    circle.style.setProperty(
                        "--progress",
                        (current * 3.6) + "deg"
                    );

                    percentageText.textContent =
                        Math.round(current) + "%";

                }, interval);

                obs.unobserve(circle);
            }
        });

    }, {
        threshold: 0.3
    });

    circles.forEach(circle => observer.observe(circle));

});

document.addEventListener("DOMContentLoaded", () => {

    const circles = document.querySelectorAll(".progress-circle");

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const circle = entry.target;
            const target = Number(circle.dataset.progress);

            const percentageText =
                circle.parentElement.querySelector(".percentage");

            const duration = 1800;
            const startTime = performance.now();

            function animate(now) {

                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Smooth ease-out animation
                const ease = 1 - Math.pow(1 - progress, 4);

                const current = Math.round(target * ease);

                circle.style.setProperty(
                    "--progress",
                    `${target * ease * 3.6}deg`
                );

                percentageText.textContent = current + "%";

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            }

            requestAnimationFrame(animate);

            obs.unobserve(circle);

        });

    }, {
        threshold: 0.3
    });

    circles.forEach(circle => observer.observe(circle));

});
