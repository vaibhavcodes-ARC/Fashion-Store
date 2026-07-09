// Intersection Observer for Premium Reveal Animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observer to all elements with reveal-up class
    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });

    // Also inject reveal-up into main sections if they don't have it
    document.querySelectorAll('section, header, .product-card').forEach((el, index) => {
        if (!el.classList.contains('reveal-up') && !el.classList.contains('no-reveal')) {
            el.classList.add('reveal-up');
            // Stagger slightly based on index if needed, but intersection handles scrolling
            observer.observe(el);
        }
    });
});
