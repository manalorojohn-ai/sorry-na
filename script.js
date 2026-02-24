document.addEventListener('DOMContentLoaded', () => {
    // 1. Sequential Section Logic
    const sections = document.querySelectorAll('.section-content');
    const nextBtns = document.querySelectorAll('.next-btn');
    let currentStep = 0;

    nextBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const currentSection = sections[currentStep];
            const nextSection = sections[currentStep + 1];

            if (nextSection) {
                // Fade out current
                currentSection.classList.add('fade-out');

                setTimeout(() => {
                    currentSection.classList.remove('active', 'fade-out');
                    currentSection.style.display = 'none';

                    // Show next
                    nextSection.style.display = 'flex';
                    // Trigger reflow for transition
                    void nextSection.offsetWidth;
                    nextSection.classList.add('active');
                    currentStep++;
                }, 800);
            }
        });
    });

    // 2. Subtle Heart/Particle Animation
    const particleContainer = document.getElementById('particles-js');

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random properties
        const size = Math.random() * 8 + 4 + 'px';
        const left = Math.random() * 100 + '%';
        const duration = Math.random() * 5 + 5 + 's';
        const delay = Math.random() * 10 + 's';

        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = left;
        particle.style.animation = `float ${duration} linear ${delay} infinite`;
        particle.style.opacity = Math.random() * 0.3 + 0.1;

        // Occasionally make it a small heart (svg)
        if (Math.random() > 0.7) {
            particle.style.backgroundColor = 'transparent';
            particle.innerHTML = `<svg viewBox="0 0 32 32" fill="#e59a9a" xmlns="http://www.w3.org/2000/svg"><path d="M16 28.5L14.1 26.8C7.15 20.65 2.5 16.2 2.5 11.25C2.5 7.15 5.55 4.5 9.25 4.5C11.35 4.5 13.35 5.5 14.65 7.05L16 8.7L17.35 7.05C18.65 5.5 20.65 4.5 22.75 4.5C26.45 4.5 29.5 7.15 29.5 11.25C29.5 16.2 24.85 20.65 17.9 26.85L16 28.5Z"/></svg>`;
        }

        particleContainer.appendChild(particle);

        // Remove after animation finishes to prevent DOM bloat if not infinite
        // But here we use infinite for simplicity, just limit total count
    }

    // Initialize initial particles
    for (let i = 0; i < 15; i++) {
        createParticle();
    }

    // 3. Button Interaction
    const thanksBtn = document.getElementById('thanksBtn');
    thanksBtn.addEventListener('click', () => {
        thanksBtn.textContent = 'Thank you for understanding';
        thanksBtn.classList.add('opacity-80', 'cursor-default');
        thanksBtn.style.animation = 'none';

        // Confetti-like heart burst
        for (let i = 0; i < 20; i++) {
            burstHeart();
        }
    });

    function burstHeart() {
        const heart = document.createElement('div');
        heart.className = 'fixed pointer-events-none z-50';
        heart.innerHTML = `<svg width="20" height="20" viewBox="0 0 32 32" fill="#e59a9a" xmlns="http://www.w3.org/2000/svg"><path d="M16 28.5L14.1 26.8C7.15 20.65 2.5 16.2 2.5 11.25C2.5 7.15 5.55 4.5 9.25 4.5C11.35 4.5 13.35 5.5 14.65 7.05L16 8.7L17.35 7.05C18.65 5.5 20.65 4.5 22.75 4.5C26.45 4.5 29.5 7.15 29.5 11.25C29.5 16.2 24.85 20.65 17.9 26.85L16 28.5Z"/></svg>`;

        const startX = window.innerWidth / 2;
        const startY = window.innerHeight - 100;

        heart.style.left = startX + 'px';
        heart.style.top = startY + 'px';

        document.body.appendChild(heart);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 10 + 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 10;

        let posX = startX;
        let posY = startY;
        let opacity = 1;

        const animate = () => {
            posX += vx;
            posY += vy;
            opacity -= 0.02;

            heart.style.left = posX + 'px';
            heart.style.top = posY + 'px';
            heart.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                heart.remove();
            }
        };

        requestAnimationFrame(animate);
    }
});
