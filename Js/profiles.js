// ==========================================
// ARQUIVO: profiles.js
// SELEÇÃO E GERENCIAMENTO DE PERFIS
// (adicionar, editar nome/ícone/cor/infantil e excluir — até 5 perfis)
// ==========================================

// Verificar se está logado
const usuarioLogado = App.exigirLogin();

const grid = document.getElementById('gridPerfis');
const titulo = document.getElementById('tituloPerfil');
const btnGerenciar = document.getElementById('btnGerenciar');
const editor = document.getElementById('editorPerfil');
const form = document.getElementById('formPerfil');
const inputNome = document.getElementById('nomePerfil');
const erroNome = document.getElementById('erroNomePerfil');
const checkInfantil = document.getElementById('perfilInfantil');
const preview = document.getElementById('previewAvatar');
const btnExcluir = document.getElementById('btnExcluirPerfil');
const confirmar = document.getElementById('confirmarExclusao');

let modoGerenciar = new URLSearchParams(window.location.search).get('gerenciar') === '1';
let rascunho = null;   // perfil sendo editado
let editandoId = null; // null = novo perfil
let ultimoFoco = null;

const ICONE_LAPIS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.42l-2.33-2.33a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"/></svg>';

// ==========================================
// DESENHAR A GRADE DE PERFIS
// ==========================================
function renderizar() {
    const perfis = App.obterPerfis();
    grid.innerHTML = '';
    grid.classList.toggle('gerenciando', modoGerenciar);
    titulo.textContent = modoGerenciar ? 'Gerenciar perfis:' : 'Quem está assistindo?';
    btnGerenciar.textContent = modoGerenciar ? 'Concluído' : 'Gerenciar perfis';
    btnGerenciar.classList.toggle('btn-concluido', modoGerenciar);

    perfis.forEach(perfil => {
        const card = document.createElement('div');
        card.className = 'card-perfil';
        card.dataset.perfil = perfil.id;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', modoGerenciar ? `Editar perfil ${perfil.nome}` : `Entrar como ${perfil.nome}`);
        card.innerHTML = `
            <div class="avatar-perfil"></div>
            ${modoGerenciar ? `<span class="lapis">${ICONE_LAPIS}</span>` : ''}
            <p class="nome-perfil">${App.escaparHTML(perfil.nome)}</p>
            ${perfil.infantil ? '<span class="selo-infantil">Infantil</span>' : ''}`;
        App.desenharAvatar(card.querySelector('.avatar-perfil'), perfil);

        const acao = () => modoGerenciar ? abrirEditor(perfil.id) : entrar(card, perfil);
        card.addEventListener('click', acao);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); acao(); }
        });
        grid.appendChild(card);
    });

    // Botão "Adicionar perfil"
    if (perfis.length < App.MAX_PERFIS) {
        const add = document.createElement('div');
        add.className = 'card-perfil card-adicionar';
        add.tabIndex = 0;
        add.setAttribute('role', 'button');
        add.setAttribute('aria-label', 'Adicionar perfil');
        add.innerHTML = `<div class="avatar-perfil avatar-adicionar">+</div><p class="nome-perfil">Adicionar perfil</p>`;
        add.addEventListener('click', () => abrirEditor(null));
        add.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirEditor(null); }
        });
        grid.appendChild(add);
    }
}

// Selecionar perfil
function entrar(card, perfil) {
    localStorage.setItem('perfilAtivo', perfil.id);
    card.classList.add('selecionado');
    setTimeout(() => window.location.href = 'dashboard.html', 250);
}

// ==========================================
// EDITOR DE PERFIL
// ==========================================
function desenharOpcoes() {
    // Ícones
    const opcoesAvatar = document.getElementById('opcoesAvatar');
    opcoesAvatar.innerHTML = '';
    App.AVATARES_PERFIL.forEach(av => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opcao-avatar';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(rascunho.avatar === av));
        b.setAttribute('aria-label', av ? `Ícone ${av}` : 'Inicial do nome');
        b.textContent = av || ((inputNome.value.trim() || rascunho.nome || 'A').charAt(0).toUpperCase());
        b.addEventListener('click', () => { rascunho.avatar = av; atualizarEditor(); });
        opcoesAvatar.appendChild(b);
    });

    // Cores
    const opcoesCor = document.getElementById('opcoesCor');
    opcoesCor.innerHTML = '';
    Object.entries(App.CORES_PERFIL).forEach(([nome, fundo]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'opcao-cor';
        b.style.background = fundo;
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(rascunho.cor === nome));
        b.setAttribute('aria-label', `Cor ${nome}`);
        b.addEventListener('click', () => { rascunho.cor = nome; atualizarEditor(); });
        opcoesCor.appendChild(b);
    });
}

function atualizarEditor() {
    rascunho.nome = inputNome.value.trim();
    App.desenharAvatar(preview, { ...rascunho, nome: rascunho.nome || 'A' });
    desenharOpcoes();
}

function abrirEditor(id) {
    const perfis = App.obterPerfis();
    editandoId = id;
    const cores = Object.keys(App.CORES_PERFIL);
    rascunho = id
        ? { ...perfis.find(p => p.id === id) }
        : { id: 'p' + Date.now().toString(36), nome: '', avatar: '', cor: cores[perfis.length % cores.length], infantil: false };

    const ehDono = id && perfis[0].id === id;
    document.getElementById('editorTitulo').textContent = id ? 'Editar perfil' : 'Adicionar perfil';
    document.getElementById('editorSubtitulo').textContent = id
        ? (ehDono ? 'Este é o perfil principal da conta.' : 'Altere o nome, o ícone ou a cor deste perfil.')
        : 'Adicione um perfil para outra pessoa que assiste com você.';
    inputNome.value = rascunho.nome;
    checkInfantil.checked = !!rascunho.infantil;
    erroNome.textContent = '';
    inputNome.classList.remove('invalido');
    btnExcluir.hidden = !id || ehDono || perfis.length <= 1;
    confirmar.hidden = true;

    atualizarEditor();
    ultimoFoco = document.activeElement;
    editor.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => inputNome.focus(), 50);
}

function fecharEditor() {
    editor.hidden = true;
    document.body.style.overflow = '';
    rascunho = null;
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus();
}

function validarNome() {
    const nome = inputNome.value.trim().replace(/\s+/g, ' ');
    let erro = '';
    if (!nome) erro = 'Informe um nome para o perfil.';
    else if (nome.length > 20) erro = 'Use no máximo 20 caracteres.';
    else if (App.obterPerfis().some(p => p.id !== rascunho.id && p.nome.toLowerCase() === nome.toLowerCase())) {
        erro = 'Já existe um perfil com esse nome.';
    }
    erroNome.textContent = erro;
    inputNome.classList.toggle('invalido', !!erro);
    return erro ? null : nome;
}

inputNome.addEventListener('input', () => {
    atualizarEditor();
    if (inputNome.classList.contains('invalido')) validarNome();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = validarNome();
    if (!nome) return inputNome.focus();

    const perfil = { ...rascunho, nome, infantil: checkInfantil.checked };
    const perfis = App.obterPerfis();
    const i = perfis.findIndex(p => p.id === perfil.id);
    if (i >= 0) perfis[i] = perfil;
    else {
        if (perfis.length >= App.MAX_PERFIS) return App.toast(`Limite de ${App.MAX_PERFIS} perfis atingido.`, 'erro');
        perfis.push(perfil);
    }
    App.salvarPerfis(perfis);
    fecharEditor();
    renderizar();
    App.toast(i >= 0 ? `Perfil "${nome}" atualizado.` : `Perfil "${nome}" criado.`, 'sucesso');
});

document.getElementById('btnCancelarPerfil').addEventListener('click', fecharEditor);

// Excluir (com confirmação)
btnExcluir.addEventListener('click', () => {
    document.getElementById('nomeExcluir').textContent = rascunho.nome;
    confirmar.hidden = false;
    document.getElementById('btnManterPerfil').focus();
});
document.getElementById('btnManterPerfil').addEventListener('click', () => {
    confirmar.hidden = true;
    btnExcluir.focus();
});
document.getElementById('btnConfirmarExclusao').addEventListener('click', () => {
    const perfis = App.obterPerfis();
    if (perfis[0].id === rascunho.id || perfis.length <= 1) return;
    const nome = perfis.find(p => p.id === rascunho.id)?.nome || rascunho.nome;
    App.salvarPerfis(perfis.filter(p => p.id !== rascunho.id));
    App.apagarDadosDoPerfil(rascunho.id);
    if (App.idPerfilAtivo() === rascunho.id) App.remover('perfilAtivo');
    fecharEditor();
    renderizar();
    App.toast(`Perfil "${nome}" excluído.`);
});

// Fechar com Esc ou clicando fora
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !editor.hidden) fecharEditor();
});
editor.addEventListener('mousedown', (e) => { if (e.target === editor) fecharEditor(); });

// ==========================================
// BOTÕES DA PÁGINA
// ==========================================
document.getElementById('btnSairConta').addEventListener('click', App.sair);

btnGerenciar.addEventListener('click', () => {
    modoGerenciar = !modoGerenciar;
    try { history.replaceState(null, '', modoGerenciar ? '?gerenciar=1' : window.location.pathname); } catch (e) { /* ignora */ }
    renderizar();
});

if (usuarioLogado) renderizar();
