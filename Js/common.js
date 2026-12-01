// ==========================================
// ARQUIVO: common.js
// FUNÇÕES COMPARTILHADAS ENTRE TODAS AS PÁGINAS
// (tema escuro/claro, sessão, armazenamento seguro, utilidades)
// ==========================================

const App = (() => {
    // ---------- Armazenamento (localStorage com tratamento de erro) ----------
    function ler(chave, padrao = null) {
        try {
            const valor = localStorage.getItem(chave);
            return valor === null ? padrao : JSON.parse(valor);
        } catch (e) {
            return padrao;
        }
    }

    function salvar(chave, valor) {
        try {
            localStorage.setItem(chave, JSON.stringify(valor));
        } catch (e) { /* armazenamento indisponível */ }
    }

    function remover(chave) {
        try { localStorage.removeItem(chave); } catch (e) { /* ignora */ }
    }

    // ---------- Tema: escuro é o padrão (igual às plataformas de streaming) ----------
    function temaEscuroAtivo() {
        let pref = null;
        try { pref = localStorage.getItem('modoEscuro'); } catch (e) { /* ignora */ }
        return pref !== 'desativado';
    }

    function aplicarTema(escuro) {
        document.body.classList.toggle('modo-escuro', escuro);
        try { localStorage.setItem('modoEscuro', escuro ? 'ativado' : 'desativado'); } catch (e) { /* ignora */ }
    }

    // ---------- Sessão ----------
    function usuarioLogado() {
        return ler('usuarioLogado');
    }

    function exigirLogin() {
        const usuario = usuarioLogado();
        if (!usuario) {
            window.location.replace('login.html');
            return null;
        }
        return usuario;
    }

    function sair() {
        remover('usuarioLogado');
        remover('perfilAtivo');
        window.location.href = 'login.html';
    }

    // Chave única por usuário + perfil (Minha Lista, histórico, progresso...)
    function chaveDoPerfil(nome) {
        const usuario = usuarioLogado() || {};
        const id = usuario.id || usuario.email || usuario.usuario || 'anonimo';
        let perfil = 'Principal';
        try { perfil = localStorage.getItem('perfilAtivo') || 'Principal'; } catch (e) { /* ignora */ }
        return `${nome}:${id}:${perfil}`;
    }

    // ---------- Utilidades ----------
    function escaparHTML(texto) {
        return String(texto ?? '').replace(/[&<>"']/g, c => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function toast(texto, tipo = 'info', duracao = 3500) {
        let el = document.getElementById('toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'toast';
            el.className = 'toast';
            document.body.appendChild(el);
        }
        el.textContent = texto;
        el.dataset.tipo = tipo;
        el.setAttribute('role', 'status');
        el.classList.add('show');
        clearTimeout(el._timer);
        el._timer = setTimeout(() => el.classList.remove('show'), duracao);
    }

    // Aplica o tema assim que o script carrega (evita "piscar" branco)
    if (document.body) {
        document.body.classList.toggle('modo-escuro', temaEscuroAtivo());
    } else {
        document.addEventListener('DOMContentLoaded', () =>
            document.body.classList.toggle('modo-escuro', temaEscuroAtivo()));
    }

    return {
        ler, salvar, remover,
        temaEscuroAtivo, aplicarTema,
        usuarioLogado, exigirLogin, sair, chaveDoPerfil,
        escaparHTML, toast
    };
})();
