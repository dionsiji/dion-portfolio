$(document).ready(function () {

    // --- 0. Smooth Scroll (Lenis Engine - Richard Mille Feel) ---
    // Initialize Lenis on the window for full-page control
    const lenis = new Lenis({
        duration: 1.5,
        lerp: 0.06, // High friction, "oily" laggy feel
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 2,
        infinite: false,
    });

    // RAF loop to animate Lenis
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);


    // --- 1. Loading Screen Logic ---
    const loadingScreen = $('#loading-screen');
    const mainContainer = $('.main-container');

    // Remove loading screen after fixed duration
    setTimeout(function () {
        loadingScreen.addClass('hidden');

        // Remove from DOM after transition
        setTimeout(function () {
            loadingScreen.remove();
            // Start typing only after loading screen is gone
            typeWriter();
        }, 800);
    }, 2500);


    // --- 2. Typing Effect ---
    const titleElement = $('.type-writer');
    const textToType = titleElement.data('text') || "";
    let typeIndex = 0;

    function typeWriter() {
        if (titleElement.length && typeIndex < textToType.length) {
            titleElement.text(titleElement.text() + textToType.charAt(typeIndex));
            typeIndex++;
            setTimeout(typeWriter, 100);
        } else if (titleElement.length) {
            titleElement.append('<span class="type-cursor">&nbsp;</span>');
        }
    }


    // --- 3. Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.15,
        root: null // Use viewport
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
            } else {
                $(entry.target).removeClass('visible');
            }
        });
    }, observerOptions);

    $('.section').each(function () {
        observer.observe(this);
    });


    // --- 4. Smooth Scroll for Navigation and Buttons via Lenis ---
    $(document).on('click', '.scroll-link, a[href^="#"]', function (e) {
        const href = $(this).attr('href');
        if (href && href.startsWith('#') && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                lenis.scrollTo(target, {
                    offset: 0,
                    duration: 2.0, // Weighty and slow arrival
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Oily ease
                });
            }
        }
    });


    // --- 5. Houdini Paint Worklet (Ring Particles - Improved Visibility) ---
    if ('paintWorklet' in CSS) {
        CSS.paintWorklet.addModule('https://unpkg.com/css-houdini-ringparticles/dist/ringparticles.js');
        const bgLayer = document.querySelector('#bg-layer');
        if (bgLayer) {
            let isInteractive = false;
            bgLayer.addEventListener('pointermove', (e) => {
                if (!isInteractive) { bgLayer.classList.add('interactive'); isInteractive = true; }
                bgLayer.style.setProperty('--ring-x', (e.clientX / window.innerWidth) * 100);
                bgLayer.style.setProperty('--ring-y', (e.clientY / window.innerHeight) * 100);
                bgLayer.style.setProperty('--ring-interactive', 1);
            });
        }
    }

});
