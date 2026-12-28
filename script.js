
/* =====================================
   SANDEEP YADAV — PORTFOLIO ANIMATIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // Check GSAP availability
  if (typeof gsap === "undefined") {
    console.warn("GSAP could not load. Basic website remains available.");
    return;
  }

  // Register ScrollTrigger
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Initial page animation
  const intro = gsap.timeline({
    defaults: { ease: "power3.out" }
  });

  intro
    .from(".navbar", {
      y: -35,
      opacity: 0,
      duration: 1
    })
    .from(".hero-top > *", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15
    }, "-=0.5")
    .from(".hero-intro", {
      y: 25,
      opacity: 0,
      duration: 0.7
    }, "-=0.3")
    .from(".hero h1", {
      y: 90,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15
    }, "-=0.3")
    .from(".hero-bottom > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2
    }, "-=0.6")
    .from(".hero-footer > *", {
      opacity: 0,
      duration: 0.5,
      stagger: 0.1
    }, "-=0.4");


  // Scroll reveal animation
  if (typeof ScrollTrigger !== "undefined") {

    const revealElements = [
      ".section-heading",
      ".showreel-box",
      ".work-heading",
      ".project-card",
      ".about-title",
      ".about-description",
      ".skill-group",
      ".skills h2",
      ".contact > .eyebrow",
      ".contact h2",
      ".contact-link"
    ];

    revealElements.forEach((selector) => {

      gsap.utils.toArray(selector).forEach((element) => {

        gsap.from(element, {
          y: 55,
          opacity: 0,
          duration: 1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true
          }
        });

      });

    });


    // Project cards stagger
    gsap.from(".project-card", {
      y: 70,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".project-grid",
        start: "top 80%",
        once: true
      }
    });


    // About experience counter
    const experience = document.querySelector(".experience-number strong");

    if (experience) {
      ScrollTrigger.create({
        trigger: experience,
        start: "top 85%",
        once: true,

        onEnter: () => {
          gsap.from(experience, {
            scale: 0.7,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)"
          });
        }
      });
    }


    // Skills reveal
    gsap.from(".skill-list p", {
      x: -35,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power2.out",

      scrollTrigger: {
        trigger: ".skill-list",
        start: "top 85%",
        once: true
      }
    });


    // Software reveal
    gsap.from(".software-list span", {
      x: 35,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power2.out",

      scrollTrigger: {
        trigger: ".software-list",
        start: "top 85%",
        once: true
      }
    });

  }


  // Project hover interaction
  document.querySelectorAll(".project-card").forEach((card) => {

    const visualText = card.querySelector(".visual-text");
    const plus = card.querySelector(".project-plus");

    card.addEventListener("mouseenter", () => {
      gsap.to(visualText, {
        scale: 1.08,
        duration: 0.4,
        ease: "power2.out"
      });

      gsap.to(plus, {
        rotation: 45,
        scale: 1.2,
        duration: 0.3
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(visualText, {
        scale: 1,
        duration: 0.4
      });

      gsap.to(plus, {
        rotation: 0,
        scale: 1,
        duration: 0.3
      });
    });

  });


  // Smooth navigation link movement
  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // Showreel subtle floating animation
  gsap.to(".play-icon", {
    y: -8,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });


  console.log("Sandeep Yadav Portfolio Loaded Successfully.");

});
