// ==========================================
// ARQUIVO: dashboard.js
// PÁGINA INICIAL: BANNER, CATÁLOGO, MINHA LISTA, HISTÓRICO, BUSCA E DETALHES
// ==========================================

// ---------- Verificar login ----------
const usuarioLogado = App.exigirLogin();
// Perfil escolhido em "Quem está assistindo?" (se não existir mais, volta para a escolha)
const perfil = App.perfilAtivo() || App.obterPerfis()[0];
const perfilAtivo = perfil.id;
if (usuarioLogado && !App.perfilAtivo()) {
    window.location.replace('profiles.html');
}

// ---------- Ícones (SVG) ----------
const Icone = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4v16l14-8L6 4Z"/></svg>',
    mais: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 3h2v8h8v2h-8v8h-2v-8H3v-2h8V3Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m9 16.2-4.2-4.2-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z"/></svg>',
    like: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 21h4V9H2v12Zm20-11a2 2 0 0 0-2-2h-6.31l.95-4.57.03-.32a1.5 1.5 0 0 0-.44-1.06L13.17 1 6.59 7.59A2 2 0 0 0 6 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2Z"/></svg>',
    likeVazio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 21h9a2 2 0 0 0 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2a2 2 0 0 0-2-2h-6.31l.95-4.57.03-.32a1.5 1.5 0 0 0-.44-1.06L14.17 1 7.59 7.59A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2Zm0-12 4.34-4.34L12 10h9v2l-3 7H9V9ZM1 9h4v12H1V9Z"/></svg>',
    seta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 15.5 5.5 9l1.4-1.4 5.1 5.1 5.1-5.1L18.5 9 12 15.5Z"/></svg>'
};

// ✅ CATÁLOGO COMPLETO E CORRETO (mesmos títulos, imagens e vídeos)
const catalogoCompleto = [
    {
        id: 1,
        titulo: "Stranger Things",
        descricao: "Uma cidade pequena enfrenta acontecimentos sobrenaturais e uma dimensão paralela chamada Mundo Invertido.",
        imagem: "assets/images/StrangerThings.png",
        banner: "assets/images/StrangerThings.png",
        otimizada: "assets/images/otimizadas/StrangerThings.jpg",
        formato: "retrato",
        videoUrl: "https://www.youtube.com/embed/6pTqSq03H7s?rel=0",
        videoId: "6pTqSq03H7s",
        tipo: "serie",
        ano: 2016,
        classificacao: "16",
        duracao: "4 temporadas",
        relevancia: 98,
        generos: ["Ficção científica", "Terror", "Drama", "Anos 80"],
        clima: ["Sombrio", "Empolgante", "Assustador"],
        elenco: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder", "David Harbour"],
        top: 1
    },
    {
        id: 2,
        titulo: "The Witcher",
        descricao: "Geralt de Rívia, um caçador de monstros, luta para encontrar seu lugar em um mundo onde humanos são piores que feras.",
        imagem: "assets/images/TheWitcher.png",
        banner: "assets/images/TheWitcher.png",
        otimizada: "assets/images/otimizadas/TheWitcher.jpg",
        formato: "paisagem",
        videoUrl: "https://www.youtube.com/embed/ndl1W4ltcmg?rel=0",
        videoId: "ndl1W4ltcmg",
        tipo: "serie",
        ano: 2019,
        classificacao: "18",
        duracao: "3 temporadas",
        relevancia: 95,
        generos: ["Fantasia", "Ação", "Aventura"],
        clima: ["Épico", "Sombrio", "Empolgante"],
        elenco: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
        top: 3
    },
    {
        id: 3,
        titulo: "Wandinha",
        descricao: "Wandinha Addams estuda na Academia Nunca Mais e investiga mistérios familiares.",
        imagem: "assets/images/Wandinha.png",
        banner: "assets/images/Wandinha.png",
        otimizada: "assets/images/otimizadas/Wandinha.jpg",
        formato: "paisagem",
        videoUrl: "https://www.youtube.com/embed/Di3l9_8eL70?rel=0",
        videoId: "Di3l9_8eL70",
        tipo: "serie",
        ano: 2022,
        classificacao: "14",
        duracao: "2 temporadas",
        relevancia: 97,
        generos: ["Comédia", "Mistério", "Fantasia", "Adolescente"],
        clima: ["Irreverente", "Macabro", "Investigativo"],
        elenco: ["Jenna Ortega", "Gwendoline Christie", "Catherine Zeta-Jones"],
        top: 2
    },
    {
        id: 4,
        titulo: "Dark",
        descricao: "Quatro famílias descobrem segredos sobre viagem no tempo em uma cidade pequena.",
        imagem: "assets/images/Dark.png",
        banner: "assets/images/Dark.png",
        otimizada: "assets/images/otimizadas/Dark.jpg",
        formato: "paisagem",
        videoUrl: "https://www.youtube.com/embed/ESEUoa-mz2c?rel=0",
        videoId: "ESEUoa-mz2c",
        tipo: "serie",
        ano: 2017,
        classificacao: "16",
        duracao: "3 temporadas",
        relevancia: 96,
        generos: ["Ficção científica", "Mistério", "Suspense", "Alemã"],
        clima: ["Intrigante", "Sombrio", "Cerebral"],
        elenco: ["Louis Hofmann", "Lisa Vicari", "Oliver Masucci"],
        top: 4
    }
];

// ---------- Novos títulos (cartazes com arte própria em assets/images/otimizadas) ----------
function novoTitulo(dados) {
    const arquivo = `assets/images/otimizadas/${dados.arquivo}.jpg`;
    return {
        imagem: arquivo, banner: arquivo, otimizada: arquivo, formato: "paisagem",
        videoUrl: `https://www.youtube.com/embed/${dados.videoId}?rel=0`,
        top: 99, destaque: false,
        ...dados
    };
}

catalogoCompleto.push(
    novoTitulo({
        id: 5, titulo: "Round 6", arquivo: "Round6", videoId: "oqxAJKy0ii4",
        descricao: "Centenas de pessoas endividadas aceitam um convite misterioso para disputar jogos infantis. O prêmio é bilionário, mas perder custa a vida.",
        tipo: "serie", ano: 2021, classificacao: "16", duracao: "3 temporadas", relevancia: 97,
        generos: ["Suspense", "Drama", "Ação", "Sul-coreana"], clima: ["Tenso", "Violento", "Sombrio"],
        elenco: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-joon", "Jung Ho-yeon"], top: 5, destaque: true
    }),
    novoTitulo({
        id: 6, titulo: "La Casa de Papel", arquivo: "LaCasaDePapel", videoId: "_InqQJRqGW4",
        descricao: "Um misterioso Professor reúne oito criminosos para executar o maior assalto da história da Espanha: invadir a Casa da Moeda.",
        tipo: "serie", ano: 2017, classificacao: "16", duracao: "5 partes", relevancia: 95,
        generos: ["Suspense", "Ação", "Policial", "Espanhola"], clima: ["Empolgante", "Tenso", "Ousado"],
        elenco: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño", "Pedro Alonso"], top: 6, destaque: true
    }),
    novoTitulo({
        id: 7, titulo: "Bridgerton", arquivo: "Bridgerton", videoId: "gpv7ayf_tyE",
        descricao: "Na alta sociedade de Londres do século 19, os oito irmãos Bridgerton procuram o amor entre bailes, fofocas e uma colunista anônima.",
        tipo: "serie", ano: 2020, classificacao: "16", duracao: "4 temporadas", relevancia: 93,
        generos: ["Romance", "Drama", "Época"], clima: ["Romântico", "Glamouroso", "Envolvente"],
        elenco: ["Phoebe Dynevor", "Jonathan Bailey", "Nicola Coughlan", "Regé-Jean Page"], top: 7
    }),
    novoTitulo({
        id: 8, titulo: "Lupin", arquivo: "Lupin", videoId: "ga0iTWXCGa0",
        descricao: "Inspirado pelas aventuras de Arsène Lupin, o ladrão Assane Diop decide vingar o pai, injustiçado por uma família rica e poderosa.",
        tipo: "serie", ano: 2021, classificacao: "14", duracao: "3 partes", relevancia: 94,
        generos: ["Mistério", "Policial", "Suspense", "Francesa"], clima: ["Engenhoso", "Elegante", "Empolgante"],
        elenco: ["Omar Sy", "Ludivine Sagnier", "Clotilde Hesme"], top: 9
    }),
    novoTitulo({
        id: 9, titulo: "Glass Onion: Um Mistério Knives Out", arquivo: "GlassOnion", videoId: "gj5ibYSz8C0",
        descricao: "O detetive Benoit Blanc viaja para uma ilha grega, onde um bilionário reúne amigos para um jogo de mistério que termina em crime de verdade.",
        tipo: "filme", ano: 2022, classificacao: "14", duracao: "2h19min", relevancia: 92,
        generos: ["Mistério", "Comédia", "Policial"], clima: ["Divertido", "Engenhoso", "Intrigante"],
        elenco: ["Daniel Craig", "Edward Norton", "Janelle Monáe", "Kate Hudson"], top: 8, destaque: true
    }),
    novoTitulo({
        id: 10, titulo: "Não Olhe para Cima", arquivo: "NaoOlheParaCima", videoId: "RbIxYm3mKzI",
        descricao: "Dois astrônomos descobrem que um cometa vai destruir a Terra e saem em uma turnê pela mídia para avisar uma humanidade que não quer ouvir.",
        tipo: "filme", ano: 2021, classificacao: "14", duracao: "2h18min", relevancia: 90,
        generos: ["Comédia", "Ficção científica", "Sátira"], clima: ["Irreverente", "Ácido", "Provocante"],
        elenco: ["Leonardo DiCaprio", "Jennifer Lawrence", "Meryl Streep", "Jonah Hill"], top: 10
    }),
    novoTitulo({
        id: 11, titulo: "Enola Holmes", arquivo: "EnolaHolmes", videoId: "1d0Zf9sXlHk",
        descricao: "Quando a mãe desaparece no dia do seu aniversário de 16 anos, a irmã caçula de Sherlock Holmes usa sua inteligência para encontrá-la.",
        tipo: "filme", ano: 2020, classificacao: "12", duracao: "2h03min", relevancia: 91,
        generos: ["Mistério", "Aventura", "Época", "Família"], clima: ["Divertido", "Inteligente", "Aventureiro"],
        elenco: ["Millie Bobby Brown", "Henry Cavill", "Sam Claflin", "Helena Bonham Carter"]
    }),
    novoTitulo({
        id: 12, titulo: "Klaus", arquivo: "Klaus", videoId: "taE3PwurhYM",
        descricao: "Um carteiro mimado é enviado para uma ilha gelada e faz amizade com um carpinteiro recluso que fabrica brinquedos. Assim nasce uma lenda.",
        tipo: "filme", ano: 2019, classificacao: "L", duracao: "1h37min", relevancia: 98,
        generos: ["Animação", "Família", "Comédia", "Natal"], clima: ["Emocionante", "Encantador", "Divertido"],
        elenco: ["Jason Schwartzman", "J.K. Simmons", "Rashida Jones"], destaque: true
    }),
    novoTitulo({
        id: 13, titulo: "A Família Mitchell e a Revolta das Máquinas", arquivo: "FamiliaMitchell", videoId: "_ak5dFt8Ar0",
        descricao: "Uma viagem de carro em família vira uma missão para salvar o mundo quando os robôs se rebelam contra a humanidade.",
        tipo: "filme", ano: 2021, classificacao: "L", duracao: "1h54min", relevancia: 96,
        generos: ["Animação", "Família", "Comédia", "Ficção científica"], clima: ["Hilário", "Animado", "Caloroso"],
        elenco: ["Abbi Jacobson", "Danny McBride", "Maya Rudolph"], destaque: true
    })
);

// Títulos originais também aparecem no banner
catalogoCompleto.filter(i => i.id <= 4).forEach(i => { i.destaque = true; });

// Perfil infantil: só títulos livres ou para até 12 anos
const CLASSIFICACAO_INFANTIL = ['L', '10', '12'];
const catalogo = perfil.infantil
    ? catalogoCompleto.filter(i => CLASSIFICACAO_INFANTIL.includes(i.classificacao))
    : catalogoCompleto;
const destaques = catalogo.filter(i => i.destaque).length ? catalogo.filter(i => i.destaque) : catalogo;

const nomeTipo = (item) => item.tipo === 'filme' ? 'filmes' : 'séries';
function textoTop(item) {
    return item.top <= 10
        ? `<span class="top10-selo">TOP<b>10</b></span> Top ${item.top} em ${nomeTipo(item)} hoje`
        : '';
}

const porId = (id) => catalogo.find(i => i.id === Number(id));
const img = (item) => item.otimizada || item.imagem;

// ==========================================
// ESTADO DO PERFIL (Minha Lista, curtidas e histórico)
// ==========================================
const chaveLista = App.chaveDoPerfil('minhaLista');
const chaveCurtidas = App.chaveDoPerfil('curtidas');
const chaveHistorico = App.chaveDoPerfil('historico');

const Estado = {
    lista: () => App.ler(chaveLista, []).filter(porId),
    curtidas: () => App.ler(chaveCurtidas, []),
    historico: () => App.ler(chaveHistorico, []).filter(h => porId(h.id)),

    naLista: (id) => Estado.lista().includes(id),
    curtido: (id) => Estado.curtidas().includes(id),

    alternarLista(id) {
        const lista = Estado.lista();
        const nova = lista.includes(id) ? lista.filter(i => i !== id) : [id, ...lista];
        App.salvar(chaveLista, nova);
        const item = porId(id);
        App.toast(nova.includes(id) ? `"${item.titulo}" adicionado à Minha Lista` : `"${item.titulo}" removido da Minha Lista`,
            nova.includes(id) ? 'sucesso' : 'info');
        atualizarTudo();
    },

    alternarCurtida(id) {
        const c = Estado.curtidas();
        const nova = c.includes(id) ? c.filter(i => i !== id) : [...c, id];
        App.salvar(chaveCurtidas, nova);
        if (nova.includes(id)) App.toast('Obrigado! Vamos recomendar títulos parecidos.', 'sucesso');
        atualizarTudo();
    },

    progresso(id) {
        const h = Estado.historico().find(x => x.id === id);
        return h ? h.progresso || 0 : 0;
    }
};

// ==========================================
// NAVBAR, MENUS E SESSÃO
// ==========================================
const nomeExibido = perfil.nome;

const avatar = document.getElementById('avatarUsuario');
App.desenharAvatar(avatar, perfil);
document.getElementById('nomePerfilContinuar').textContent = nomeExibido;
if (perfil.infantil) document.getElementById('perfilTag').textContent = 'Infantil';

// Outros perfis no menu do avatar
const menuPerfis = document.getElementById('menuPerfis');
App.obterPerfis().filter(p => p.id !== perfilAtivo).forEach(p => {
    const b = document.createElement('button');
    b.className = 'menu-item menu-perfil';
    b.setAttribute('role', 'menuitem');
    b.innerHTML = `<span class="avatar-mini"></span><span class="menu-perfil-nome">${App.escaparHTML(p.nome)}</span>`;
    App.desenharAvatar(b.querySelector('.avatar-mini'), p);
    b.addEventListener('click', () => {
        localStorage.setItem('perfilAtivo', p.id);
        window.location.reload();
    });
    menuPerfis.appendChild(b);
});

// Dropdowns (avatar e notificações) — clique e teclado
function configurarDropdown(botaoId, menuId, containerId) {
    const botao = document.getElementById(botaoId);
    const menu = document.getElementById(menuId);
    const container = document.getElementById(containerId);
    const fechar = () => { container.classList.remove('aberto'); botao.setAttribute('aria-expanded', 'false'); };
    botao.addEventListener('click', (e) => {
        e.stopPropagation();
        const abrir = !container.classList.contains('aberto');
        document.querySelectorAll('.aberto').forEach(el => el !== container && el.classList.remove('aberto'));
        container.classList.toggle('aberto', abrir);
        botao.setAttribute('aria-expanded', String(abrir));
    });
    menu.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', fechar);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
    return fechar;
}

configurarDropdown('avatarBtn', 'menuSair', 'avatarMenu');
const fecharNotificacoes = configurarDropdown('btnNotificacoes', 'listaNotificacoes', 'notificacoes');
configurarDropdown('navMobileBtn', 'navMobileMenu', 'navMobileBtn');

// ✅ BOTÃO SAIR 100% FUNCIONAL
document.getElementById('btnSair').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    App.sair();
});

// Tema
const btnTema = document.getElementById('btnTema');
function atualizarBotaoTema() {
    btnTema.textContent = App.temaEscuroAtivo() ? '◐ Modo claro' : '◑ Modo escuro';
}
atualizarBotaoTema();
btnTema.addEventListener('click', () => {
    App.aplicarTema(!App.temaEscuroAtivo());
    atualizarBotaoTema();
});

// Conta
const modalConta = document.getElementById('modalConta');
document.getElementById('btnConta').addEventListener('click', () => {
    const u = usuarioLogado || {};
    const cel = String(u.celular || '');
    const celFmt = cel.length === 11 ? `(${cel.slice(0, 2)}) ${cel.slice(2, 7)}-${cel.slice(7)}` : '—';
    const desde = u.criadoEm ? new Date(u.criadoEm).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) : '—';
    const linhas = [
        ['Nome', u.nome], ['Usuário', u.usuario], ['E-mail', u.email],
        ['Celular', celFmt], ['Perfil ativo', nomeExibido], ['Membro desde', desde]
    ];
    document.getElementById('contaDados').innerHTML = linhas
        .map(([k, v]) => `<dt>${k}</dt><dd>${App.escaparHTML(v || '—')}</dd>`).join('');
    abrirModalGenerico(modalConta);
});

// Notificações (novidades do catálogo)
const notificacoes = [
    { id: 9, texto: 'Novo filme', sub: 'Glass Onion · Já disponível' },
    { id: 5, texto: 'Nova temporada', sub: 'Round 6 · Já disponível' },
    { id: 12, texto: 'Para assistir em família', sub: 'Klaus' },
    { id: 3, texto: 'Nova temporada', sub: 'Wandinha · Já disponível' },
    { id: 1, texto: 'Top 1 no Brasil hoje', sub: 'Stranger Things' },
    { id: 13, texto: 'Recomendado para você', sub: 'A Família Mitchell' },
    { id: 2, texto: 'Recomendado para você', sub: 'The Witcher' }
].filter(n => porId(n.id)).slice(0, 5); // perfil infantil só vê títulos permitidos
const lidas = App.ler(App.chaveDoPerfil('notifLidas'), false);
const badge = document.getElementById('badgeNotificacoes');
badge.textContent = notificacoes.length;
badge.hidden = lidas || !notificacoes.length;
document.getElementById('listaNotificacoes').innerHTML = notificacoes.map(n => {
    const item = porId(n.id);
    return `<button class="notificacao" data-id="${item.id}" role="menuitem">
        <img src="${img(item)}" alt="" loading="lazy">
        <span><strong>${n.texto}</strong><small>${n.sub}</small></span>
    </button>`;
}).join('');
document.getElementById('btnNotificacoes').addEventListener('click', () => {
    badge.hidden = true;
    App.salvar(App.chaveDoPerfil('notifLidas'), true);
});
document.querySelectorAll('.notificacao').forEach(n => n.addEventListener('click', () => {
    fecharNotificacoes();
    abrirModal(porId(n.dataset.id));
}));

// Navbar escurece ao rolar
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ==========================================
// ✅ BANNER (BILLBOARD) ROTATIVO
// ==========================================
let indiceBanner = 0;
let timerBanner = null;
const bannerEl = document.getElementById('banner');
const bannerImg = document.getElementById('bannerImagem');
const bannerFundo = document.getElementById('bannerFundo');
const indicadores = document.getElementById('bannerIndicadores');

indicadores.innerHTML = destaques.map((item, i) =>
    `<button role="tab" aria-label="${item.titulo}" data-i="${i}"></button>`).join('');
indicadores.querySelectorAll('button').forEach(b =>
    b.addEventListener('click', () => { mostrarBanner(Number(b.dataset.i)); reiniciarBanner(); }));

function mostrarBanner(i) {
    indiceBanner = (i + destaques.length) % destaques.length;
    const item = destaques[indiceBanner];

    bannerEl.classList.add('trocando');
    setTimeout(() => {
        bannerImg.src = img(item);
        bannerImg.alt = item.titulo;
        bannerImg.onerror = () => { bannerImg.onerror = null; bannerImg.src = item.banner; };
        bannerImg.dataset.formato = item.formato;
        bannerFundo.style.backgroundImage = `url('${img(item)}')`;
        document.getElementById('tituloBanner').textContent = item.titulo;
        document.getElementById('descricaoBanner').textContent = item.descricao;
        document.getElementById('classificacaoBanner').textContent = item.classificacao;
        document.getElementById('classificacaoBanner').dataset.idade = item.classificacao;
        document.getElementById('bannerTop').innerHTML = textoTop(item);
        document.getElementById('bannerTipo').textContent = item.tipo === 'filme' ? 'F I L M E' : 'S É R I E';
        bannerEl.classList.remove('trocando');
    }, 250);

    indicadores.querySelectorAll('button').forEach((b, j) =>
        b.setAttribute('aria-selected', String(j === indiceBanner)));
}

function reiniciarBanner() {
    clearInterval(timerBanner);
    timerBanner = setInterval(() => {
        if (!document.hidden && !document.querySelector('.modal.aberto')) mostrarBanner(indiceBanner + 1);
    }, 8000);
}

// ✅ BOTÕES DO BANNER
document.getElementById('btnBannerAssistir').addEventListener('click', () => assistir(destaques[indiceBanner]));
document.getElementById('btnBannerInfo').addEventListener('click', () => abrirModal(destaques[indiceBanner]));

// ==========================================
// ✅ CARDS
// ==========================================
function metaHTML(item) {
    return `<span class="relevancia">${item.relevancia}% relevante</span>
        <span class="classificacao" data-idade="${item.classificacao}">${item.classificacao}</span>
        <span>${item.duracao}</span>
        <span class="hd">HD</span>`;
}

function criarCard(item, opcoes = {}) {
    const card = document.createElement('div');
    card.className = 'card' + (opcoes.top ? ' card-top10' : '');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${item.titulo} — ver detalhes`);
    card.dataset.id = item.id;

    const progresso = opcoes.progresso ? Estado.progresso(item.id) : 0;
    const naLista = Estado.naLista(item.id);
    const curtido = Estado.curtido(item.id);

    card.innerHTML = `
        ${opcoes.top ? `<span class="numero-top">${opcoes.top}</span>` : ''}
        <div class="card-imagem">
            <img src="${img(item)}" alt="${App.escaparHTML(item.titulo)}" loading="lazy" data-formato="${item.formato}">
            <span class="card-titulo">${App.escaparHTML(item.titulo)}</span>
            ${item.top <= 10 && !opcoes.top ? '<span class="card-top10-selo">TOP<b>10</b></span>' : ''}
            ${progresso ? `<div class="progresso"><span style="width:${progresso}%"></span></div>` : ''}
        </div>
        <div class="card-info">
            <div class="card-acoes">
                <button class="btn-circulo btn-play" data-acao="play" aria-label="Assistir ${App.escaparHTML(item.titulo)}">${Icone.play}</button>
                <button class="btn-circulo ${naLista ? 'ativo' : ''}" data-acao="lista" aria-label="${naLista ? 'Remover da' : 'Adicionar à'} Minha Lista">${naLista ? Icone.check : Icone.mais}</button>
                <button class="btn-circulo ${curtido ? 'ativo' : ''}" data-acao="curtir" aria-label="Gostei">${curtido ? Icone.like : Icone.likeVazio}</button>
                <button class="btn-circulo btn-detalhes" data-acao="info" aria-label="Mais informações">${Icone.seta}</button>
            </div>
            <p class="meta">${metaHTML(item)}</p>
            <p class="generos">${item.clima.join(' <i>•</i> ')}</p>
        </div>
    `;

    // Fallback para a imagem original se a otimizada falhar
    const imagem = card.querySelector('img');
    imagem.onerror = () => { imagem.onerror = null; imagem.src = item.imagem; };

    card.addEventListener('click', (e) => {
        const acao = e.target.closest('[data-acao]')?.dataset.acao;
        if (acao === 'play') return assistir(item);
        if (acao === 'lista') return Estado.alternarLista(item.id);
        if (acao === 'curtir') return Estado.alternarCurtida(item.id);
        abrirModal(item);
    });
    card.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
            e.preventDefault();
            abrirModal(item);
        }
    });
    return card;
}

function renderizarCards(lista, containerId, opcoes = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const secao = container.closest('.secao');
    if (secao && opcoes.ocultarVazio) secao.hidden = lista.length === 0;
    if (lista.length === 0) {
        container.innerHTML = `<p class="vazio-lista">${opcoes.vazio || 'Sua lista está vazia.'}</p>`;
        return;
    }
    lista.forEach((item, i) => container.appendChild(criarCard(item, {
        progresso: opcoes.progresso,
        top: opcoes.top ? i + 1 : 0
    })));
    atualizarSetas(container);
}

// Setas de rolagem dos carrosséis (desktop)
document.querySelectorAll('.carrossel-wrapper').forEach(wrapper => {
    const carrossel = wrapper.querySelector('.carrossel');
    ['esq', 'dir'].forEach(lado => {
        const b = document.createElement('button');
        b.className = `seta-carrossel seta-${lado}`;
        b.setAttribute('aria-label', lado === 'esq' ? 'Anteriores' : 'Próximos');
        b.innerHTML = lado === 'esq' ? '‹' : '›';
        b.addEventListener('click', () => {
            carrossel.scrollBy({ left: (lado === 'esq' ? -1 : 1) * carrossel.clientWidth * 0.85, behavior: 'smooth' });
        });
        wrapper.appendChild(b);
    });
    carrossel.addEventListener('scroll', () => atualizarSetas(carrossel), { passive: true });
});

function atualizarSetas(carrossel) {
    const wrapper = carrossel.closest('.carrossel-wrapper');
    if (!wrapper) return;
    const max = carrossel.scrollWidth - carrossel.clientWidth - 2;
    wrapper.classList.toggle('pode-esq', carrossel.scrollLeft > 2);
    wrapper.classList.toggle('pode-dir', carrossel.scrollLeft < max);
}
window.addEventListener('resize', () => document.querySelectorAll('.carrossel').forEach(atualizarSetas));

// ==========================================
// ✅ MODAL DE DETALHES
// ==========================================
const modal = document.getElementById('modalDetalhes');
let itemAtualModal = null;
let ultimoFoco = null;

function abrirModalGenerico(m) {
    ultimoFoco = document.activeElement;
    m.style.display = 'flex';
    requestAnimationFrame(() => m.classList.add('aberto'));
    document.body.style.overflow = 'hidden';
    setTimeout(() => m.querySelector('.fechar')?.focus(), 50);
}

function fecharModalGenerico(m) {
    m.classList.remove('aberto');
    setTimeout(() => { m.style.display = 'none'; }, 200);
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
}

function preencherBotoesModal(item) {
    const naLista = Estado.naLista(item.id);
    const curtido = Estado.curtido(item.id);
    const bLista = document.getElementById('btnModalLista');
    const bCurtir = document.getElementById('btnModalCurtir');
    bLista.innerHTML = naLista ? Icone.check : Icone.mais;
    bLista.classList.toggle('ativo', naLista);
    bLista.setAttribute('aria-label', naLista ? 'Remover da Minha Lista' : 'Adicionar à Minha Lista');
    bLista.title = naLista ? 'Remover da Minha Lista' : 'Adicionar à Minha Lista';
    bCurtir.innerHTML = curtido ? Icone.like : Icone.likeVazio;
    bCurtir.classList.toggle('ativo', curtido);
    bCurtir.title = 'Gostei';
}

function abrirModal(item) {
    if (!item) return;
    itemAtualModal = item;
    const imagem = document.getElementById('modalImagem');
    imagem.src = img(item);
    imagem.alt = item.titulo;
    imagem.dataset.formato = item.formato;
    document.getElementById('modalTitulo').textContent = item.titulo;
    document.getElementById('modalDescricao').textContent = item.descricao;
    document.getElementById('modalMeta').innerHTML = `${metaHTML(item)} <span>${item.ano}</span>`;
    document.getElementById('modalTop').innerHTML = textoTop(item);
    document.getElementById('modalFicha').innerHTML = `
        <p><span>Elenco:</span> ${item.elenco.map(App.escaparHTML).join(', ')}</p>
        <p><span>Gêneros:</span> ${item.generos.join(', ')}</p>
        <p><span>${item.tipo === 'filme' ? 'Este filme é' : 'Esta série é'}:</span> ${item.clima.join(', ')}</p>`;
    preencherBotoesModal(item);

    const semelhantes = catalogo
        .filter(i => i.id !== item.id && i.generos.some(g => item.generos.includes(g)))
        .sort((a, b) => b.generos.filter(g => item.generos.includes(g)).length -
            a.generos.filter(g => item.generos.includes(g)).length)
        .slice(0, 6);
    const cont = document.getElementById('modalSemelhantes');
    cont.innerHTML = semelhantes.map(s => `
        <button class="semelhante" data-id="${s.id}" aria-label="${App.escaparHTML(s.titulo)}">
            <img src="${img(s)}" alt="" loading="lazy" data-formato="${s.formato}">
            <span class="semelhante-info">
                <span class="meta"><span class="relevancia">${s.relevancia}% relevante</span>
                <span class="classificacao" data-idade="${s.classificacao}">${s.classificacao}</span> ${s.ano}</span>
                <strong>${App.escaparHTML(s.titulo)}</strong>
                <small>${App.escaparHTML(s.descricao)}</small>
            </span>
        </button>`).join('');
    document.getElementById('tituloSemelhantes').hidden = semelhantes.length === 0;
    cont.querySelectorAll('.semelhante').forEach(b => b.addEventListener('click', () => {
        abrirModal(porId(b.dataset.id));
        modal.scrollTop = 0;
    }));

    if (modal.style.display !== 'flex') abrirModalGenerico(modal);
}

document.querySelectorAll('.modal').forEach(m => {
    m.querySelector('.fechar').addEventListener('click', () => fecharModalGenerico(m));
    m.addEventListener('mousedown', (e) => { if (e.target === m) fecharModalGenerico(m); });
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.modal.aberto').forEach(fecharModalGenerico);
});

document.getElementById('btnModalAssistir').addEventListener('click', () => assistir(itemAtualModal));
document.getElementById('btnModalLista').addEventListener('click', () => {
    Estado.alternarLista(itemAtualModal.id);
    preencherBotoesModal(itemAtualModal);
});
document.getElementById('btnModalCurtir').addEventListener('click', () => {
    Estado.alternarCurtida(itemAtualModal.id);
    preencherBotoesModal(itemAtualModal);
});

// ==========================================
// ASSISTIR
// ==========================================
function assistir(item) {
    if (!item) return;
    localStorage.setItem('filmeSelecionado', JSON.stringify(item));
    window.location.href = 'player.html';
}

// ==========================================
// VISUALIZAÇÕES (Início, Séries, Filmes, Bombando, Minha Lista, Busca)
// ==========================================
const linhasEl = document.getElementById('linhas');
const gradeView = document.getElementById('gradeView');
let viewAtual = 'inicio';

function mostrarGrade(titulo, subtitulo, itens, vazio) {
    bannerEl.hidden = true;
    linhasEl.hidden = true;
    gradeView.hidden = false;
    document.getElementById('gradeTitulo').textContent = titulo;
    document.getElementById('gradeSubtitulo').textContent = subtitulo || '';
    const grade = document.getElementById('grade');
    grade.innerHTML = '';
    if (!itens.length) {
        grade.innerHTML = `<p class="vazio-lista vazio-grade">${vazio}</p>`;
        return;
    }
    itens.forEach(item => grade.appendChild(criarCard(item, { progresso: true })));
}

function mudarView(view, rolar = true) {
    viewAtual = view;
    document.querySelectorAll('[data-view]').forEach(a => a.classList.toggle('ativo', a.dataset.view === view));
    document.querySelector('.nav-mobile-btn').firstChild.textContent =
        ({ inicio: 'Início', series: 'Séries', filmes: 'Filmes', bombando: 'Bombando', lista: 'Minha Lista' }[view] || 'Navegar') + ' ';

    if (view === 'inicio') {
        bannerEl.hidden = false;
        linhasEl.hidden = false;
        gradeView.hidden = true;
        document.title = 'Início - Netflix Clone';
    } else if (view === 'series') {
        mostrarGrade('Séries', 'Séries de sucesso para maratonar', catalogo.filter(i => i.tipo === 'serie'), 'Nenhuma série encontrada.');
        document.title = 'Séries - Netflix Clone';
    } else if (view === 'filmes') {
        mostrarGrade('Filmes', '', catalogo.filter(i => i.tipo === 'filme'), 'Ainda não há filmes no catálogo. Que tal conferir nossas séries?');
        document.title = 'Filmes - Netflix Clone';
    } else if (view === 'bombando') {
        mostrarGrade('Bombando', 'O que todo mundo está assistindo', [...catalogo].sort((a, b) => a.top - b.top), '');
        document.title = 'Bombando - Netflix Clone';
    } else if (view === 'lista') {
        mostrarGrade('Minha Lista', '', Estado.lista().map(porId),
            'Você ainda não adicionou títulos à sua lista. Clique em + em qualquer título para salvá-lo aqui.');
        document.title = 'Minha Lista - Netflix Clone';
    }
    if (rolar) window.scrollTo({ top: 0 });
}

document.querySelectorAll('[data-view]').forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    limparBusca(false);
    document.getElementById('navMobileBtn').classList.remove('aberto');
    mudarView(a.dataset.view);
}));

// ==========================================
// BUSCA
// ==========================================
const busca = document.getElementById('busca');
const campoBusca = document.getElementById('campoBusca');

document.getElementById('btnBusca').addEventListener('click', () => {
    busca.classList.add('ativa');
    campoBusca.focus();
});

campoBusca.addEventListener('blur', () => {
    if (!campoBusca.value) busca.classList.remove('ativa');
});

function normalizar(t) {
    return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

let timerBusca;
campoBusca.addEventListener('input', () => {
    clearTimeout(timerBusca);
    timerBusca = setTimeout(() => {
        const termo = normalizar(campoBusca.value.trim());
        busca.classList.toggle('com-texto', !!termo);
        if (!termo) return mudarView(viewAtual);
        const filtrados = catalogo.filter(i => normalizar([
            i.titulo, i.descricao, ...i.generos, ...i.elenco, ...i.clima, i.ano
        ].join(' ')).includes(termo));
        mostrarGrade(`Resultados para "${campoBusca.value.trim()}"`,
            filtrados.length ? `${filtrados.length} título(s) encontrado(s)` : '',
            filtrados,
            `Sua busca por "${App.escaparHTML(campoBusca.value.trim())}" não encontrou resultados. Tente outro título, gênero ou ator.`);
    }, 200);
});

function limparBusca(restaurar = true) {
    campoBusca.value = '';
    busca.classList.remove('com-texto', 'ativa');
    if (restaurar) mudarView(viewAtual);
}
document.getElementById('buscaLimpar').addEventListener('click', () => limparBusca());
campoBusca.addEventListener('keydown', (e) => { if (e.key === 'Escape') { limparBusca(); campoBusca.blur(); } });

// ==========================================
// RENDERIZAÇÃO
// ==========================================
function atualizarTudo() {
    const historico = Estado.historico();
    const continuar = historico.filter(h => (h.progresso || 0) < 95).map(h => porId(h.id));
    const comGenero = (...generos) => catalogo.filter(i => i.generos.some(g => generos.includes(g)));
    const oculta = { ocultarVazio: true };

    // Continuar Assistindo: histórico do perfil (ou os destaques se ainda não assistiu nada)
    renderizarCards(continuar.length ? continuar : destaques, 'continuarAssistindo', { progresso: true });
    renderizarCards(catalogo.filter(i => i.top <= 10).sort((a, b) => a.top - b.top), 'top10', { top: true, ...oculta });
    renderizarCards([...catalogo].sort((a, b) => b.relevancia - a.relevancia), 'emAlta');

    const lista = Estado.lista().map(porId);
    document.getElementById('contadorLista').textContent = lista.length;
    renderizarCards(lista, 'minhaLista', { vazio: 'Sua lista está vazia. Clique em + em um título para adicioná-lo.' });

    renderizarCards(catalogo.filter(i => i.tipo === 'serie'), 'linhaSeries', oculta);
    renderizarCards(catalogo.filter(i => i.tipo === 'filme'), 'linhaFilmes', oculta);
    renderizarCards(comGenero('Ficção científica', 'Fantasia'), 'ficcao', oculta);
    renderizarCards(comGenero('Mistério', 'Suspense', 'Terror', 'Policial'), 'suspense', oculta);
    renderizarCards(comGenero('Comédia', 'Sátira'), 'comedia', oculta);
    renderizarCards(comGenero('Família', 'Animação'), 'familia', oculta);

    const recentes = historico.map(h => porId(h.id));
    renderizarCards(recentes.length ? recentes : destaques.slice(0, 2), 'assistidosRecentes', { progresso: true });

    if (campoBusca.value.trim()) campoBusca.dispatchEvent(new Event('input'));
    else if (viewAtual !== 'inicio') mudarView(viewAtual, false);
}

// INICIALIZAR
mostrarBanner(0);
reiniciarBanner();
atualizarTudo();
