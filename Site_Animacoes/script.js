document.addEventListener('DOMContentLoaded', () => {

    // --- 1. 3D Tilt Effect Logic ---
    const tiltContainer = document.getElementById('preview-2');
    const tiltCard = tiltContainer.querySelector('.tilt-card');

    if (tiltContainer && tiltCard) {
        tiltContainer.addEventListener('mousemove', (e) => {
            const rect = tiltContainer.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -20; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 20;

            tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        tiltContainer.addEventListener('mouseleave', () => {
            tiltCard.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
        });
    }

    // --- 2. Scroll Reveal Logic ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Optional: Remove class to re-animate when scrolling up
                entry.target.classList.remove('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 3. Copy Code Functionality ---
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const codeBlock = document.getElementById(targetId);

            if (codeBlock) {
                navigator.clipboard.writeText(codeBlock.innerText).then(() => {
                    const originalText = btn.innerText;
                    btn.innerText = 'Copiado!';
                    btn.style.color = '#4ade80'; // Green success color

                    setTimeout(() => {
                        btn.innerText = originalText;
                        btn.style.color = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Erro ao copiar:', err);
                });
            }
        });
    });

    // --- 4. Re-trigger Typing Animation (Optional Interaction) ---
    const typingPreview = document.getElementById('preview-3');
    if (typingPreview) {
        typingPreview.addEventListener('click', () => {
            const demo = typingPreview.querySelector('.typing-demo');
            demo.style.animation = 'none';
            demo.offsetHeight; /* trigger reflow */
            demo.style.animation = null;
        });
    }
    // --- 5. Magnetic Button Logic ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move the button slightly towards the mouse
            btn.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
});
