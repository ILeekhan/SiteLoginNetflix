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

    // ---------- Perfis (salvos por usuário) ----------
    const MAX_PERFIS = 5;
    const CORES_PERFIL = {
        vermelho: 'linear-gradient(135deg, #E50914, #7a0510)',
        azul: 'linear-gradient(135deg, #2b9cff, #0050a8)',
        verde: 'linear-gradient(135deg, #2ecc71, #0b6b33)',
        amarelo: 'linear-gradient(135deg, #f5c518, #b8860b)',
        roxo: 'linear-gradient(135deg, #9b59ff, #4b1fa8)',
        rosa: 'linear-gradient(135deg, #ff5fa2, #b0125b)',
        laranja: 'linear-gradient(135deg, #ff8a3d, #b84a00)',
        cinza: 'linear-gradient(135deg, #8a8a8a, #3d3d3d)'
    };
    // '' = inicial do nome
    const AVATARES_PERFIL = ['', '👤', '👶', '😎', '🐱', '🐶', '🦊', '🐼', '👽', '🤖', '🎮', '🍿'];

    function chavePerfis() {
        const u = usuarioLogado() || {};
        return `perfis:${u.id || u.email || u.usuario || 'anonimo'}`;
    }

    function perfisPadrao() {
        const u = usuarioLogado() || {};
        const primeiro = String(u.nome || u.usuario || 'Principal').trim().split(/\s+/)[0];
        return [
            { id: 'Principal', nome: primeiro, avatar: '', cor: 'vermelho', infantil: false },
            { id: 'Infantil', nome: 'Infantil', avatar: '👶', cor: 'azul', infantil: true },
            { id: 'Convidado', nome: 'Convidado', avatar: '👤', cor: 'verde', infantil: false }
        ];
    }

    function obterPerfis() {
        const lista = ler(chavePerfis());
        return Array.isArray(lista) && lista.length ? lista : perfisPadrao();
    }

    function salvarPerfis(lista) {
        salvar(chavePerfis(), lista);
    }

    function idPerfilAtivo() {
        try { return localStorage.getItem('perfilAtivo'); } catch (e) { return null; }
    }

    function perfilAtivo() {
        const id = idPerfilAtivo();
        return obterPerfis().find(p => p.id === id) || null;
    }

    // Apaga os dados (Minha Lista, histórico...) de um perfil excluído
    function apagarDadosDoPerfil(idPerfil) {
        const u = usuarioLogado() || {};
        const uid = u.id || u.email || u.usuario || 'anonimo';
        ['minhaLista', 'curtidas', 'historico', 'notifLidas'].forEach(nome => remover(`${nome}:${uid}:${idPerfil}`));
    }

    // Preenche um elemento de avatar (inicial ou emoji + cor de fundo)
    function desenharAvatar(el, perfil) {
        el.textContent = perfil.avatar || (perfil.nome || '?').trim().charAt(0).toUpperCase();
        el.style.background = CORES_PERFIL[perfil.cor] || CORES_PERFIL.vermelho;
        el.classList.toggle('avatar-emoji', !!perfil.avatar);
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
        MAX_PERFIS, CORES_PERFIL, AVATARES_PERFIL,
        obterPerfis, salvarPerfis, perfilAtivo, idPerfilAtivo, apagarDadosDoPerfil, desenharAvatar,
        escaparHTML, toast
    };
})();
