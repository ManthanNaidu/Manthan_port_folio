
/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);

});


/* ==========================================
   TYPING ANIMATION
========================================== */

const typingElement =
    document.querySelector(".typing-text");

const professions = [

    "Java Full Stack Developer",
    "AI & Machine Learning Enthusiast",
    "Software Engineer",
    "Backend Developer",
    "Problem Solver"

];

let professionIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText =
        professions[professionIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex);

        charIndex++;

        if (charIndex >
            currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            professionIndex++;

            if (professionIndex >=
                professions.length) {

                professionIndex = 0;
            }
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

typeEffect();


/* ==========================================
   ANIMATED COUNTERS
========================================== */

const counters =
    document.querySelectorAll(".counter");

const counterObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter =
                    entry.target;

                const target =
                    +counter.dataset.target;

                let current = 0;

                const increment =
                    target / 60;

                const updateCounter = () => {

                    current += increment;

                    if (current < target) {

                        counter.innerText =
                            Math.ceil(current);

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.innerText =
                            target + "+";
                    }
                };

                updateCounter();

                counterObserver.unobserve(
                    counter
                );
            }

        });

    });

counters.forEach(counter => {
    counterObserver.observe(counter);
});


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements =
    document.querySelectorAll(

        ".section, .project-card, .service-card, .skill-card, .stat-card"

    );

const revealObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add(
                    "show"
                );
            }

        });

    }, {
        threshold: 0.15
    });

revealElements.forEach(el => {

    el.classList.add("hidden");

    revealObserver.observe(el);

});


/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(5,8,22,0.95)";

        navbar.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.4)";

    } else {

        navbar.style.background =
            "rgba(0,0,0,.25)";

        navbar.style.boxShadow =
            "none";
    }

});


/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection =
                section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + currentSection
        ) {

            link.classList.add("active");
        }
    });

});


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn =
    document.querySelector(".menu-btn");

const navMenu =
    document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("mobile-active");

});


document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove(
                "mobile-active"
            );

        });

    });


/* ==========================================
   PARALLAX HERO IMAGE
========================================== */

const imageWrapper =
    document.querySelector(".image-wrapper");

document.addEventListener(
    "mousemove",
    (e) => {

        const x =
            (window.innerWidth / 2 - e.pageX)
            / 40;

        const y =
            (window.innerHeight / 2 - e.pageY)
            / 40;

        imageWrapper.style.transform =
            `rotateY(${x}deg)
             rotateX(${-y}deg)`;
    }
);


/* ==========================================
   FLOATING CARDS EFFECT
========================================== */

const floatingCards =
    document.querySelectorAll(
        ".floating-card"
    );

floatingCards.forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transform =
                "translateY(-15px)";
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0)";
        }
    );

});


/* ==========================================
   PROJECT CARD TILT
========================================== */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );

projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        (e) => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateX =
                ((y / rect.height)
                    - 0.5) * 10;

            const rotateY =
                ((x / rect.width)
                    - 0.5) * -10;

            card.style.transform =

                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.03)`;
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                `perspective(1000px)
                 rotateX(0deg)
                 rotateY(0deg)
                 scale(1)`;
        }
    );

});


/* ==========================================
   CONTACT FORM
========================================== */

const form =
    document.querySelector(
        ".contact-form"
    );

if (form) {

    form.addEventListener(
        "submit",
        (e) => {

            e.preventDefault();

            alert(
                "Thank you! Your message has been submitted."
            );

            form.reset();
        }
    );
}


/* ==========================================
   SMOOTH SCROLL BUTTONS
========================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            target.scrollIntoView({
                behavior:"smooth"
            });

        }
    );

});


/* ==========================================
   YEAR AUTO UPDATE
========================================== */

const footerYear =
    document.querySelector(
        ".footer-year"
    );

if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}


/* ==========================================
   CONSOLE SIGNATURE
========================================== */

console.log(
`===================================
 Portfolio by Manthan M Y
 Java Full Stack Developer
 AI & ML Enthusiast
===================================`
);
