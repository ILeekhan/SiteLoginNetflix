// ==========================================
// ARQUIVO: profiles.js
// ==========================================

// Verificar se está logado
const usuarioLogado = App.exigirLogin();

if (usuarioLogado) {
    const primeiroNome = (usuarioLogado.nome || usuarioLogado.usuario || 'Principal').trim().split(' ')[0];

    // Mostrar inicial e primeiro nome no perfil principal
    document.getElementById('inicialUsuario').textContent = primeiroNome.charAt(0).toUpperCase();
    document.getElementById('nomePrincipal').textContent = primeiroNome;

    // Selecionar perfil
    document.querySelectorAll('.card-perfil').forEach(card => {
        const entrar = () => {
            localStorage.setItem('perfilAtivo', card.dataset.perfil);
            card.classList.add('selecionado');
            setTimeout(() => window.location.href = 'dashboard.html', 250);
        };
        card.addEventListener('click', entrar);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                entrar();
            }
        });
    });

    // Botão SAIR DA CONTA
    document.getElementById('btnSairConta').addEventListener('click', App.sair);

    // Botão GERENCIAR PERFIS
    document.getElementById('btnGerenciar').addEventListener('click', () => {
        App.toast('Gerenciar perfis — em desenvolvimento!');
    });
}
