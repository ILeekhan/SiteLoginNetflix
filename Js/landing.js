// ==========================================
// ARQUIVO: landing.js
// ==========================================

// Tema escuro/claro é aplicado pelo common.js

// FAQ
document.querySelectorAll('.faq-pergunta').forEach(btn => {
    btn.onclick = () => {
        btn.parentElement.classList.toggle('active');
    };
});