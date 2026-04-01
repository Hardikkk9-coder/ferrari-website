document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial setup state for accurate ScrollTrigger scrubbing
    gsap.set(".tyre-panel", { autoAlpha: 0 });
    gsap.set(".hero-tyre", { scale: 1.5, rotation: 30, right: "-60%" });
    gsap.set(".tyre-text-container", { opacity: 0, x: -100 });
    gsap.set(".hero-panel", { autoAlpha: 1 });

    // Initial fade in for the opening text
    gsap.from(".front-text > *, .back-text > *", { opacity: 0, y: 30, duration: 2, ease: "power2.out", stagger: 0.1 });

    // Main scroll timeline
    const scrollTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".scroll-container",
            start: "top top",
            end: "+=12000", // Much longer scroll distance for 6 images
            pin: true,
            scrub: 1, // Smooth scrubbing
            anticipatePin: 1
        }
    });

    // Phase 1: Disperse the frames from the center to corners
    const frames = gsap.utils.toArray('.frame');

    // Position them perfectly aligned and explicitly centralized (bypassing CSS parsed pixels)
    const positions = [
        { xPercent: -105, yPercent:  -50, x: 0, y: 0, z: 0, rotation: 0 }, // Top Left exactly dead center
        { xPercent:    5, yPercent:  -50, x: 0, y: 0, z: 0, rotation: 0 }, // Top Right exactly dead center
        { xPercent: -105, yPercent:   70, x: 0, y: 0, z: 0, rotation: 0 }, // Mid Left starts below viewport
        { xPercent:    5, yPercent:   70, x: 0, y: 0, z: 0, rotation: 0 }, // Mid Right starts below viewport
        { xPercent: -105, yPercent:  190, x: 0, y: 0, z: 0, rotation: 0 }, // Bottom Left starts further below viewport
        { xPercent:    5, yPercent:  190, x: 0, y: 0, z: 0, rotation: 0 }  // Bottom Right starts further below viewport
    ];

    // Ensure frames are completely hidden initially until scrolling begins
    gsap.set(frames, { opacity: 0, scale: 0.8 });

    // Fade out initial text quickly
    scrollTl.to(".front-text", { y: "150%", opacity: 0, duration: 2, ease: "power1.inOut" }, 0)
        .to(".back-text", { z: 400, opacity: 0, duration: 2.5, ease: "power1.inOut" }, 0);

    // Initial emergence and dispersal - Appear and form the two columns!
    frames.forEach((frame, i) => {
        scrollTl.to(frame, {
            xPercent: positions[i].xPercent,
            yPercent: positions[i].yPercent,
            z: positions[i].z,
            rotationZ: positions[i].rotation,
            opacity: 1, // Fully visible right away once scrolled!
            scale: 1,
            duration: 4,
            ease: "power2.out"
        }, 0.5); // Start slightly after the text fades out
    });

    // Phase 2: Slowly move them all UP as if scrolling through a gallery 
    let time = 4.5;

    // Move everything up to simulate reading down the column
    scrollTl.to(frames, {
        yPercent: "-=250", // Shift everything up
        z: "+=50",         // Bring slightly forward
        duration: 8,
        ease: "none"
    }, time);

    // Fade out the frames as they leave
    scrollTl.to(frames, {
        opacity: 0,
        duration: 2,
        ease: "power2.in"
    }, time + 6);

    time += 8; // Update time for next section

    // Phase 3: Transition to Tyre panel
    scrollTl.to(".hero-panel", { opacity: 0, duration: 1 }, time)
        .to(".tyre-panel", { autoAlpha: 1, duration: 1 }, time)
        .to(".hero-tyre", { scale: 1, rotation: 0, right: "-10%", autoAlpha: 1, duration: 2.5, ease: "power3.out" }, time + 0.5)
        .to(".tyre-text-container", { opacity: 1, x: 0, duration: 2, ease: "power2.out" }, time + 1.5);

    // ==========================================
    // Intersection Observer for other sections
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === "#home") {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
