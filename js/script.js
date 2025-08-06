// Exibir pop-up de promoção ao carregar a página
window.addEventListener('load', () => {
    setTimeout(() => {
        mostrarPopup();
    }, 1500); // Aparece 1.5 segundos depois
});

function mostrarPopup() {
    // Criar pop-up dinamicamente
    const popup = document.createElement('div');
    popup.id = 'popupPromo';
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.background = 'white';
    popup.style.padding = '20px';
    popup.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
    popup.style.zIndex = '2000';
    popup.style.borderRadius = '10px';
    popup.innerHTML = `
        <h2>🔥 Promoção Especial 🔥</h2>
        <p>50% de desconto no primeiro ano! Oferta válida até 31/08/2025.</p>
        <button id="fecharPopup" style="padding:10px; background:#FF9900; color:white; border:none; border-radius:5px; cursor:pointer;">Aproveitar Agora</button>
    `;

    document.body.appendChild(popup);

    // Fechar pop-up ao clicar
    document.getElementById('fecharPopup').addEventListener('click', () => {
        document.body.removeChild(popup);
        window.location.href = "#planos"; // Leva para a secção de planos
    });
}
