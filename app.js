const slides = document.getElementById('slides');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let index = 0;

function updateSlider() {
    const cardWidth = document.querySelector('.testimonial-card').clientWidth + 40;
    slides.style.transform = `translateX(${-index * cardWidth}px)`;
    
    // Dots update logic
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

nextBtn.addEventListener('click', () => {
    index = (index + 1) % 5; // Assuming 5 slides
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    index = (index - 1 + 5) % 5;
    updateSlider();
});

// Auto slide
setInterval(() => {
    index = (index + 1) % 5;
    updateSlider();
}, 5000);

