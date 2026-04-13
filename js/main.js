// Aguarda o documento HTML ser totalmente carregado antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona todos os elementos que possuem a classe '.link-card'
    const linkCards = document.querySelectorAll('.link-card');

    // Percorre cada um dos cartões encontrados
    linkCards.forEach(card => {
        // Adiciona um "ouvinte" que dispara uma ação ao clicar no cartão
        card.addEventListener('click', function(event) {
            
            // O comando abaixo impede o comportamento padrão do HTML de pular a página quando o link é '#'
            event.preventDefault();
            
            // Captura o texto exato do serviço que foi clicado
            const serviceName = this.querySelector('.link-title').innerText;
            
            // Registra o clique no console do navegador (tecla F12) - Útil para você monitorar no futuro
            console.log(`[Log de Sistema] Usuário clicou no botão: ${serviceName}`);
            
            // Um alerta provisório só para dar feedback a quem clicar, até você colocar os links reais (WhatsApp, etc.)
            alert(`Redirecionando para: ${serviceName}\n\n(Esta é uma função temporária. Em breve levará ao destino real!)`);
        });
    });

    console.log("Sistema da Normativa Soluções inicializado com sucesso.");
});
