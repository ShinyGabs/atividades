// Pega os elementos do HTML
const track = document.querySelector('.carrossel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('#nextButton');
const prevButton = document.querySelector('#prevButton');

let slideIndex = 0;
let slideWidth;

// Configura a posição de cada slide
const setSlidePosition = () => {
    // Recalcula a largura do slide cada vez que a função é chamada
    slideWidth = slides[0].getBoundingClientRect().width;
    slides.forEach((slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    });
};

// Move o carrossel
const moveToSlide = (track, targetSlide) => {
    const targetPosition = targetSlide.style.left;
    track.style.transform = `translateX(-${targetPosition})`;
};

// Mostra/esconde botões
const updateButtons = (slideIndex) => {
    if (slideIndex === 0) {
        prevButton.classList.add('hidden');
        nextButton.classList.remove('hidden');
    } else if (slideIndex === slides.length - 1) {
        nextButton.classList.add('hidden');
        prevButton.classList.remove('hidden');
    } else {
        prevButton.classList.remove('hidden');
        nextButton.classList.remove('hidden');
    }
};

// Ação de clique botões
nextButton.addEventListener('click', () => {
    slideIndex++;
    const targetSlide = slides[slideIndex];
    moveToSlide(track, targetSlide);
    updateButtons(slideIndex);
});

prevButton.addEventListener('click', () => {
    slideIndex--;
    const targetSlide = slides[slideIndex];
    moveToSlide(track, targetSlide);
    updateButtons(slideIndex);
});

// Chamar a função de configuração no carregamento inicial da página
setSlidePosition();
updateButtons(slideIndex);

// Adiciona um listener para o evento de redimensionamento da janela
window.addEventListener('resize', () => {
    // Recalcula as posições dos slides
    setSlidePosition();
    // Move o carrossel para o slide atual após o redimensionamento
    const currentSlide = slides[slideIndex];
    moveToSlide(track, currentSlide);
});