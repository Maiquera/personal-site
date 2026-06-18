// ===== Menu hamburguer =====
const menu = document.querySelector('.nav-links');
const menuIcon = document.querySelector('.menu-icon');

menuIcon.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    menuIcon.setAttribute('aria-expanded', isOpen);
});

// Fecha o menu ao clicar em um link (mobile)
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('open');
        menuIcon.classList.remove('change');
        menuIcon.setAttribute('aria-expanded', false);
    });
});

function menuTransform(el) {
    el.classList.toggle('change');
}

// ===== Slideshow de skills =====
const cards = document.querySelectorAll('.card');
const indicators = document.querySelectorAll('.bolinha');
let currentSlide = 0;
let slideInterval;

function showSlide(n) {
    cards.forEach((card, i) => {
        card.classList.toggle('active', i === n);
        indicators[i].classList.toggle('active', i === n);
    });
    currentSlide = n;
}

function startSlideShow() {
    slideInterval = setInterval(() => {
        showSlide((currentSlide + 1) % cards.length);
    }, 2500);
}

indicators.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(i);
    });
});

startSlideShow();

// ===== Animação fade-in na seção de contato =====
const contactsSection = document.getElementById('contacts');

function checkVisibility() {
    const top = contactsSection.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.75) {
        contactsSection.classList.add('visivel');
    }
}

window.addEventListener('scroll', checkVisibility, { passive: true });
checkVisibility();

