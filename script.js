document.addEventListener('DOMContentLoaded', () => {
    // Hero section slideshow
    const hero = document.querySelector('.hero');
    if (hero) {
        const images = ['images/hero-bg.jpg', 'images/hero-bg-2.jpg', 'images/hero-bg-3.jpg'];
        let currentImage = 0;

        function changeBackgroundImage() {
            // Preserve the linear gradient overlay
            hero.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${images[currentImage]})`;
            currentImage = (currentImage + 1) % images.length;
        }

        setInterval(changeBackgroundImage, 5000);
    }

    // Scroll-to-reveal animations
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        observer.observe(section);
    });
});
