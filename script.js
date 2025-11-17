// Hero section slideshow
const hero = document.querySelector('.hero');
const images = ['images/hero-bg.jpg', 'images/hero-bg-2.jpg', 'images/hero-bg-3.jpg'];
let currentImage = 0;

function changeBackgroundImage() {
    hero.style.backgroundImage = `url(${images[currentImage]})`;
    currentImage = (currentImage + 1) % images.length;
}

setInterval(changeBackgroundImage, 5000);
