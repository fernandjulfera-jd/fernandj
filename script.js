/* ==========================================
MDR BUSINESS CONSULTING
SCRIPT.JS PREMIUM
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       MENU HAMBURGER ANIMÉ
    ========================================== */

    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active");

    });

    /* Animation hamburger */

    hamburger.addEventListener("click", () => {

        const spans = hamburger.querySelectorAll("span");

        if (hamburger.classList.contains("active")) {

            spans[0].style.transform = "rotate(45deg) translate(6px,6px)";
            spans[1].style.opacity = "0";
            spans[2].style.transform = "rotate(-45deg) translate(6px,-6px)";

        } else {

            spans[0].style.transform = "";
            spans[1].style.opacity = "1";
            spans[2].style.transform = "";

        }

    });

    /* Fermer menu après clic */

    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            hamburger.classList.remove("active");

            const spans = hamburger.querySelectorAll("span");

            spans[0].style.transform = "";
            spans[1].style.opacity = "1";
            spans[2].style.transform = "";

        });

    });

    /* ==========================================
       ACCORDÉON SERVICES
    ========================================== */

    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach(acc => {

        acc.addEventListener("click", () => {

            const panel = acc.nextElementSibling;

            const isOpen = panel.style.maxHeight;

            document.querySelectorAll(".panel").forEach(p => {
                p.style.maxHeight = null;
            });

            document.querySelectorAll(".accordion").forEach(a => {
                a.classList.remove("opened");
            });

            if (!isOpen) {

                panel.style.maxHeight =
                    panel.scrollHeight + "px";

                acc.classList.add("opened");

            }

        });

    });

    /* ==========================================
       LECTURE AUTOMATIQUE VIDÉO
    ========================================== */

    const video = document.querySelector("video");

    if (video) {

        video.muted = true;

        const playVideo = () => {

            const promise = video.play();

            if (promise !== undefined) {

                promise.catch(() => {

                    console.log(
                        "Lecture automatique bloquée par le navigateur."
                    );

                });

            }

        };

        playVideo();

        const observerVideo =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        video.play();

                    } else {

                        video.pause();

                    }

                });

            }, {
                threshold: 0.4
            });

        observerVideo.observe(video);

    }

    /* ==========================================
       CARROUSEL TÉMOIGNAGES AUTOMATIQUE
    ========================================== */

    const testimonials =
        document.querySelectorAll(".testimonial");

    let testimonialIndex = 0;

    function showTestimonial(index) {

        testimonials.forEach(item => {

            item.classList.remove("active");

        });

        testimonials[index].classList.add("active");

    }

    if (testimonials.length > 0) {

        showTestimonial(0);

        setInterval(() => {

            testimonialIndex++;

            if (testimonialIndex >= testimonials.length) {

                testimonialIndex = 0;

            }

            showTestimonial(testimonialIndex);

        }, 5000);

    }

    /* ==========================================
       ANIMATIONS AU DÉFILEMENT
    ========================================== */

    const animatedElements = document.querySelectorAll(
        ".service-card, .stat-box, .mini-card, .gallery-grid img, .testimonial, .contact-info, .contact-form"
    );

    animatedElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition =
            "all 0.8s ease";

    });

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        }, {
            threshold: 0.15
        });

    animatedElements.forEach(el => {

        observer.observe(el);

    });

    /* ==========================================
       LIENS INTERNES FLUIDES
    ========================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function(e) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if (target) {

                    e.preventDefault();

                    window.scrollTo({

                        top:
                            target.offsetTop - 80,

                        behavior: "smooth"

                    });

                }

            });

        });

    /* ==========================================
       BOUTON RETOUR EN HAUT
    ========================================== */

    const backToTop =
        document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.style.display = "flex";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    /* ==========================================
       EFFET HEADER AU SCROLL
    ========================================== */

    const header =
        document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.boxShadow =
                "0 10px 30px rgba(0,0,0,.15)";

            header.style.background =
                "#ffffff";

        } else {

            header.style.boxShadow =
                "0 2px 15px rgba(0,0,0,.08)";

        }

    });

    /* ==========================================
       BOUTONS ACTIFS
    ========================================== */

    document
        .querySelectorAll(".btn-primary, .btn-secondary, .btn-header")
        .forEach(btn => {

            btn.addEventListener("mouseenter", () => {

                btn.style.transform =
                    "translateY(-3px) scale(1.03)";

            });

            btn.addEventListener("mouseleave", () => {

                btn.style.transform =
                    "translateY(0) scale(1)";

            });

        });

    /* ==========================================
       FORMULAIRE CONTACT
    ========================================== */

    const form =
        document.querySelector(".contact-form");

    if (form) {

        form.addEventListener("submit", function(e) {

            e.preventDefault();

            const nom =
                form.querySelector(
                    'input[type="text"]'
                ).value;

            if (nom.trim() === "") {

                alert(
                    "Veuillez renseigner votre nom."
                );

                return;

            }

            alert(
                "Merci ! Votre message a été envoyé avec succès."
            );

            form.reset();

        });

    }

    /* ==========================================
       WHATSAPP FLOTTANT
    ========================================== */

    const whatsapp =
        document.querySelector(".whatsapp-float");

    if (whatsapp) {

        let scale = 1;

        setInterval(() => {

            scale = scale === 1 ? 1.1 : 1;

            whatsapp.style.transform =
                `scale(${scale})`;

        }, 1000);

    }

    /* ==========================================
       COMPTEURS ANIMÉS
    ========================================== */

    const counters =
        document.querySelectorAll(".stat-box h3");

    let started = false;

    function animateCounters() {

        counters.forEach(counter => {

            const text =
                counter.innerText.replace(/\D/g, "");

            const target = parseInt(text);

            let count = 0;

            const increment =
                Math.ceil(target / 80);

            const updateCounter = () => {

                count += increment;

                if (count >= target) {

                    counter.innerText =
                        target +
                        (counter.innerText.includes("%")
                            ? "%"
                            : "+");

                } else {

                    counter.innerText = count;

                    requestAnimationFrame(
                        updateCounter
                    );

                }

            };

            updateCounter();

        });

    }

    window.addEventListener("scroll", () => {

        const stats =
            document.querySelector(".stats");

        if (!stats) return;

        const position =
            stats.getBoundingClientRect().top;

        if (
            position < window.innerHeight - 100 &&
            !started
        ) {

            started = true;
            animateCounters();

        }

    });

    /* ==========================================
       GALERIE EFFET ZOOM
    ========================================== */

    const images =
        document.querySelectorAll(".gallery-grid img");

    images.forEach(img => {

        img.addEventListener("click", () => {

            const overlay =
                document.createElement("div");

            overlay.style.position = "fixed";
            overlay.style.top = "0";
            overlay.style.left = "0";
            overlay.style.width = "100%";
            overlay.style.height = "100%";
            overlay.style.background =
                "rgba(0,0,0,.9)";
            overlay.style.display = "flex";
            overlay.style.alignItems = "center";
            overlay.style.justifyContent = "center";
            overlay.style.zIndex = "99999";

            const image =
                document.createElement("img");

            image.src = img.src;
            image.style.maxWidth = "90%";
            image.style.maxHeight = "90%";
            image.style.borderRadius = "10px";

            overlay.appendChild(image);

            document.body.appendChild(overlay);

            overlay.addEventListener("click", () => {

                overlay.remove();

            });

        });

    });

});

/* ==========================================
FIN SCRIPT
========================================== */