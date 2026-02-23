document.addEventListener('DOMContentLoaded', () => {
    // Hide Loader
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1000);

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal
    gsap.from('.reveal-text', {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: 'power4.out',
        delay: 1.2
    });

    gsap.from('.fade-up', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 1.5
    });

    gsap.from('.hero-visual', {
        duration: 1.5,
        x: 100,
        opacity: 0,
        ease: 'power4.out',
        delay: 1.8
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Scroll Animations for sections
    gsap.from('.menu-item', {
        scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 80%',
        },
        duration: 0.8,
        y: 60,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.nutricion-content', {
        scrollTrigger: {
            trigger: '.nutricion-section',
            start: 'top 70%',
        },
        duration: 1.2,
        x: -100,
        opacity: 0,
        ease: 'power4.out'
    });
});
