// Interactividad básica para la carátula de FraudIA

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    
    // Efecto sutil de seguimiento del mouse en el fondo
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const overlay = document.querySelector('.background-overlay');
        overlay.style.background = `
            radial-gradient(circle at ${50 + (x - 0.5) * 20}% ${-20 + (y - 0.5) * 20}%, #1e3a8a 0%, transparent 50%),
            radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(58, 123, 213, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 0% 100%, #1e1b4b 0%, transparent 40%)
        `;
    });

    // Animación de entrada para los botones
    const btns = document.querySelectorAll('.btn');
    btns.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        setTimeout(() => {
            btn.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, 400 + (index * 200));
    });
});
