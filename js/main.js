/* ═══════════════════════════════════════════════════════════════
   NORMATIVA SOLUÇÕES · main.js
   Funcionalidade: Analytics, Smooth Scroll e UX
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scroll para os links internos (Serviços, Sobre, etc)
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId === "#") return; // Ignora links vazios

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Log de Eventos (Simulação de Analytics)
    // Isso ajuda a saber quais serviços os clientes mais clicam
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const service = card.getAttribute('data-service');
            console.log(`[Analytics] Interesse em: ${service}`);
            // Aqui poderíamos enviar o dado para um Google Analytics, por exemplo.
        });
    });

    console.log("Motor Normativa Soluções: Operacional.");
});
