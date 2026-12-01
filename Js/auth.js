// ==========================================
// ARQUIVO: auth.js
// LOGIN, CADASTRO (+18, E-MAIL, CPF, CELULAR), RECUPERAÇÃO DE CONTA
// E MODO ESCURO/CLARO
//
// Observação: projeto de estudo. Os dados ficam somente no localStorage
// do navegador. As senhas são guardadas como hash SHA-256 com "salt".
// ==========================================

// ---------- Elementos ----------
const loginForm = document.getElementById('loginForm');
const cadastroForm = document.getElementById('cadastroForm');
const recuperarForm = document.getElementById('recuperarForm');
const codigoForm = document.getElementById('codigoForm');
const novaSenhaForm = document.getElementById('novaSenhaForm');
const modalCadastro = document.getElementById('modalCadastro');
const modalRecuperar = document.getElementById('modalRecuperar');
const btnAbrirCadastro = document.getElementById('abrirCadastro');
const btnAbrirRecuperar = document.getElementById('abrirRecuperar');
const darkModeToggle = document.getElementById('darkMode');

const IDADE_MINIMA = 18;
const MAX_TENTATIVAS = 5;
const BLOQUEIO_MS = 30 * 1000;

// Se já estiver logado, vai direto para os perfis
if (App.usuarioLogado()) {
    window.location.replace('profiles.html');
}

// ==========================================
// MODO ESCURO / CLARO
// ==========================================
darkModeToggle.checked = App.temaEscuroAtivo();
App.aplicarTema(darkModeToggle.checked);
darkModeToggle.addEventListener('change', () => App.aplicarTema(darkModeToggle.checked));

// ==========================================
// VALIDAÇÕES
// ==========================================
const Validar = {
    somenteDigitos: (v) => String(v || '').replace(/\D/g, ''),

    email(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
    },

    cpf(v) {
        const cpf = Validar.somenteDigitos(v);
        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
        const calc = (base) => {
            let soma = 0;
            for (let i = 0; i < base; i++) soma += Number(cpf[i]) * (base + 1 - i);
            const resto = (soma * 10) % 11;
            return resto === 10 ? 0 : resto;
        };
        return calc(9) === Number(cpf[9]) && calc(10) === Number(cpf[10]);
    },

    celular(v) {
        const num = Validar.somenteDigitos(v);
        if (num.length !== 11) return false;
        const ddd = Number(num.slice(0, 2));
        return ddd >= 11 && ddd <= 99 && num[2] === '9' && !/^(\d)\1+$/.test(num);
    },

    usuario(v) {
        return /^[a-zA-Z0-9._]{3,20}$/.test(v);
    },

    nome(v) {
        const partes = String(v).trim().split(/\s+/);
        return partes.length >= 2 && partes.every(p => p.length >= 2) && /^[A-Za-zÀ-ÿ'\s-]+$/.test(v.trim());
    },

    idade(dataISO) {
        if (!dataISO) return NaN;
        const [a, m, d] = dataISO.split('-').map(Number);
        const nasc = new Date(a, m - 1, d);
        if (isNaN(nasc.getTime())) return NaN;
        const hoje = new Date();
        let idade = hoje.getFullYear() - nasc.getFullYear();
        const aindaNaoFez = hoje.getMonth() < nasc.getMonth() ||
            (hoje.getMonth() === nasc.getMonth() && hoje.getDate() < nasc.getDate());
        if (aindaNaoFez) idade--;
        return idade;
    },

    requisitosSenha(s) {
        return {
            tamanho: s.length >= 8,
            maiuscula: /[A-Z]/.test(s),
            minuscula: /[a-z]/.test(s),
            numero: /\d/.test(s),
            especial: /[^A-Za-z0-9]/.test(s)
        };
    },

    // Senha aceita: 8+ caracteres, com letra e número
    senhaForte(s) {
        const r = Validar.requisitosSenha(s);
        return r.tamanho && (r.maiuscula || r.minuscula) && r.numero;
    }
};

// ==========================================
// MÁSCARAS
// ==========================================
function mascaraCPF(v) {
    return Validar.somenteDigitos(v).slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function mascaraCelular(v) {
    const d = Validar.somenteDigitos(v).slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function aplicarMascara(input, fn) {
    input.addEventListener('input', () => {
        input.value = fn(input.value);
    });
}

// ==========================================
// SEGURANÇA: HASH DA SENHA
// ==========================================
function gerarSalt() {
    const bytes = new Uint8Array(16);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(bytes)
        : bytes.forEach((_, i) => bytes[i] = Math.floor(Math.random() * 256));
    return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

async function hashSenha(senha, salt) {
    const texto = `${salt}:${senha}`;
    if (window.crypto && crypto.subtle) {
        const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
        return Array.from(new Uint8Array(buffer), b => b.toString(16).padStart(2, '0')).join('');
    }
    // Alternativa simples quando a página não está em contexto seguro (ex.: alguns navegadores em file://)
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < texto.length; i++) {
        const ch = texto.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'fb' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

async function conferirSenha(usuario, senha) {
    if (usuario.senhaHash && usuario.salt) {
        return (await hashSenha(senha, usuario.salt)) === usuario.senhaHash;
    }
    // Contas antigas (senha em texto puro): confere e migra para hash
    return typeof usuario.senha === 'string' && usuario.senha === senha;
}

async function definirSenha(usuario, senha) {
    usuario.salt = gerarSalt();
    usuario.senhaHash = await hashSenha(senha, usuario.salt);
    delete usuario.senha;
}

// ==========================================
// BANCO DE USUÁRIOS (localStorage)
// ==========================================
function obterUsuarios() {
    const lista = App.ler('usuariosCadastrados', []);
    return Array.isArray(lista) ? lista : [];
}

function salvarUsuarios(lista) {
    App.salvar('usuariosCadastrados', lista);
}

function normalizarEmail(v) {
    return String(v || '').trim().toLowerCase();
}

function buscarUsuario(identificador) {
    const id = String(identificador || '').trim();
    const email = normalizarEmail(id);
    const cpf = Validar.somenteDigitos(id);
    return obterUsuarios().find(u =>
        normalizarEmail(u.email) === email ||
        (u.usuario && u.usuario.toLowerCase() === id.toLowerCase()) ||
        (cpf.length === 11 && u.cpf === cpf)
    );
}

function atualizarUsuario(usuarioAtualizado) {
    const lista = obterUsuarios();
    const i = lista.findIndex(u => (u.id && u.id === usuarioAtualizado.id) ||
        normalizarEmail(u.email) === normalizarEmail(usuarioAtualizado.email));
    if (i >= 0) {
        lista[i] = usuarioAtualizado;
        salvarUsuarios(lista);
    }
}

// Dados públicos da sessão (sem senha, sem CPF completo)
function dadosSessao(u) {
    return {
        id: u.id,
        nome: u.nome,
        email: u.email,
        usuario: u.usuario,
        celular: u.celular || '',
        criadoEm: u.criadoEm || null
    };
}

// ==========================================
// AJUDANTES DE FORMULÁRIO
// ==========================================
function campoDe(input) {
    return input.closest('.campo') || input.closest('.checkbox-termos');
}

function marcarErro(input, mensagem) {
    const campo = campoDe(input);
    if (!campo) return;
    campo.classList.toggle('invalido', !!mensagem);
    campo.classList.toggle('valido', !mensagem && input.value !== '');
    const erro = campo.querySelector('.campo-erro');
    if (erro) erro.textContent = mensagem || '';
    input.setAttribute('aria-invalid', mensagem ? 'true' : 'false');
}

function limparErros(form) {
    form.querySelectorAll('.campo, .checkbox-termos').forEach(c => c.classList.remove('invalido', 'valido'));
    form.querySelectorAll('.campo-erro').forEach(e => e.textContent = '');
    form.querySelectorAll('.alerta-erro').forEach(a => { a.textContent = ''; a.style.display = 'none'; });
}

function mostrarAlerta(form, texto) {
    const alerta = form.querySelector('.alerta-erro');
    if (!alerta) return;
    alerta.textContent = texto;
    alerta.style.display = texto ? 'block' : 'none';
}

function carregando(botao, ativo) {
    botao.disabled = ativo;
    botao.classList.toggle('carregando', ativo);
}

const esperar = (ms) => new Promise(r => setTimeout(r, ms));

// Mostrar / ocultar senha (todos os campos de senha)
document.querySelectorAll('.btn-mostrar-senha').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.alvo);
        const mostrar = input.type === 'password';
        input.type = mostrar ? 'text' : 'password';
        btn.textContent = mostrar ? 'Ocultar' : 'Mostrar';
        btn.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
        input.focus();
    });
});

// ==========================================
// MODAIS
// ==========================================
let ultimoFoco = null;

function abrirModal(modal) {
    ultimoFoco = document.activeElement;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    const primeiro = modal.querySelector('form:not([hidden]) input');
    if (primeiro) setTimeout(() => primeiro.focus(), 50);
}

function fecharModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
}

btnAbrirCadastro.addEventListener('click', (e) => {
    e.preventDefault();
    abrirModal(modalCadastro);
});

btnAbrirRecuperar.addEventListener('click', (e) => {
    e.preventDefault();
    irParaEtapa(1);
    const login = document.getElementById('loginEmail').value.trim();
    if (login && (Validar.email(login) || Validar.cpf(login))) {
        document.getElementById('recuperarEmail').value = login;
    }
    abrirModal(modalRecuperar);
});

document.querySelectorAll('.modal .fechar').forEach(btn =>
    btn.addEventListener('click', () => fecharModal(btn.closest('.modal'))));

[modalCadastro, modalRecuperar].forEach(modal => {
    modal.addEventListener('mousedown', (e) => {
        if (e.target === modal) fecharModal(modal);
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    [modalCadastro, modalRecuperar].forEach(m => {
        if (m.style.display === 'flex') fecharModal(m);
    });
});

// ==========================================
// LOGIN
// ==========================================
const inputLogin = document.getElementById('loginEmail');
const inputSenhaLogin = document.getElementById('loginSenha');
const lembrar = document.getElementById('lembrarUsuario');
const btnEntrar = document.getElementById('btnEntrar');

// Preenche o usuário lembrado
const lembrado = App.ler('lembrarLogin');
if (lembrado) {
    inputLogin.value = lembrado;
    lembrar.checked = true;
}

// Link vindo da landing page: login.html?cadastro=1&email=...
const params = new URLSearchParams(window.location.search);
if (params.get('cadastro') === '1') {
    const email = params.get('email');
    if (email) document.getElementById('cadastroEmail').value = email;
    abrirModal(modalCadastro);
}

function obterBloqueio() {
    return App.ler('bloqueioLogin', { tentativas: 0, ate: 0 });
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    limparErros(loginForm);

    const identificador = inputLogin.value.trim();
    const senha = inputSenhaLogin.value;
    let valido = true;

    if (!identificador) {
        marcarErro(inputLogin, 'Informe seu e-mail, usuário ou CPF.');
        valido = false;
    }
    if (!senha) {
        marcarErro(inputSenhaLogin, 'Informe sua senha.');
        valido = false;
    }
    if (!valido) return;

    const bloqueio = obterBloqueio();
    if (bloqueio.ate > Date.now()) {
        const seg = Math.ceil((bloqueio.ate - Date.now()) / 1000);
        return mostrarAlerta(loginForm, `Muitas tentativas incorretas. Tente novamente em ${seg} segundos.`);
    }

    carregando(btnEntrar, true);
    await esperar(700);

    const usuario = buscarUsuario(identificador);
    const correto = usuario ? await conferirSenha(usuario, senha) : false;

    if (!correto) {
        carregando(btnEntrar, false);
        const tentativas = bloqueio.tentativas + 1;
        if (tentativas >= MAX_TENTATIVAS) {
            App.salvar('bloqueioLogin', { tentativas: 0, ate: Date.now() + BLOQUEIO_MS });
            mostrarAlerta(loginForm, 'Muitas tentativas incorretas. Aguarde 30 segundos e tente de novo, ou recupere sua conta.');
        } else {
            App.salvar('bloqueioLogin', { tentativas, ate: 0 });
            mostrarAlerta(loginForm, usuario
                ? `Senha incorreta. Tente novamente ou redefina sua senha. (${MAX_TENTATIVAS - tentativas} tentativa(s) restante(s))`
                : 'Não encontramos uma conta com esse e-mail, usuário ou CPF. Tente novamente ou crie uma nova conta.');
        }
        inputSenhaLogin.value = '';
        inputSenhaLogin.focus();
        return;
    }

    // Migra conta antiga para hash
    if (!usuario.senhaHash) {
        if (!usuario.id) usuario.id = 'u' + Date.now().toString(36);
        await definirSenha(usuario, senha);
        atualizarUsuario(usuario);
    }

    App.remover('bloqueioLogin');
    if (lembrar.checked) App.salvar('lembrarLogin', identificador);
    else App.remover('lembrarLogin');

    App.salvar('usuarioLogado', dadosSessao(usuario));
    window.location.href = 'profiles.html';
});

// ==========================================
// CADASTRO
// ==========================================
const cad = {
    nome: document.getElementById('nomeCompleto'),
    nascimento: document.getElementById('cadastroNascimento'),
    cpf: document.getElementById('cadastroCpf'),
    email: document.getElementById('cadastroEmail'),
    celular: document.getElementById('cadastroCelular'),
    usuario: document.getElementById('cadastroUsuario'),
    senha: document.getElementById('cadastroSenha'),
    confirma: document.getElementById('confirmaSenha'),
    termos: document.getElementById('aceitoTermos')
};

aplicarMascara(cad.cpf, mascaraCPF);
aplicarMascara(cad.celular, mascaraCelular);

// Data máxima permitida = hoje - 18 anos
(function limitarData() {
    const hoje = new Date();
    const max = new Date(hoje.getFullYear() - IDADE_MINIMA, hoje.getMonth(), hoje.getDate());
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    cad.nascimento.max = iso(max);
    cad.nascimento.min = '1900-01-01';
    document.getElementById('recuperarNascimento').max = iso(hoje);
})();

// Gera um CPF válido fictício (apenas para testar o projeto)
document.getElementById('gerarCpfTeste').addEventListener('click', () => {
    const n = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
    const dig = (arr) => {
        const soma = arr.reduce((s, v, i) => s + v * (arr.length + 1 - i), 0);
        const r = (soma * 10) % 11;
        return r === 10 ? 0 : r;
    };
    n.push(dig(n));
    n.push(dig(n));
    cad.cpf.value = mascaraCPF(n.join(''));
    validarCampoCadastro('cpf');
});

function validarCampoCadastro(nome) {
    const usuarios = obterUsuarios();
    const v = cad[nome].value.trim();
    let erro = '';

    switch (nome) {
        case 'nome':
            if (!v) erro = 'Informe seu nome completo.';
            else if (!Validar.nome(v)) erro = 'Informe nome e sobrenome (apenas letras).';
            break;
        case 'nascimento': {
            const idade = Validar.idade(v);
            if (!v || isNaN(idade)) erro = 'Informe sua data de nascimento.';
            else if (idade > 120 || idade < 0) erro = 'Data de nascimento inválida.';
            else if (idade < IDADE_MINIMA) erro = `É preciso ter ${IDADE_MINIMA} anos ou mais para criar uma conta.`;
            break;
        }
        case 'cpf':
            if (!v) erro = 'Informe seu CPF.';
            else if (!Validar.cpf(v)) erro = 'CPF inválido. Confira os números digitados.';
            else if (usuarios.some(u => u.cpf === Validar.somenteDigitos(v))) erro = 'Este CPF já possui uma conta.';
            break;
        case 'email':
            if (!v) erro = 'Informe seu e-mail.';
            else if (!Validar.email(v)) erro = 'Informe um e-mail válido.';
            else if (usuarios.some(u => normalizarEmail(u.email) === normalizarEmail(v))) erro = 'Este e-mail já está cadastrado.';
            break;
        case 'celular':
            if (!v) erro = 'Informe seu celular.';
            else if (!Validar.celular(v)) erro = 'Celular inválido. Use DDD + 9 dígitos, ex.: (11) 91234-5678.';
            else if (usuarios.some(u => u.celular === Validar.somenteDigitos(v))) erro = 'Este celular já está cadastrado.';
            break;
        case 'usuario':
            if (!v) erro = 'Escolha um nome de usuário.';
            else if (!Validar.usuario(v)) erro = 'Use de 3 a 20 caracteres: letras, números, ponto ou _.';
            else if (usuarios.some(u => (u.usuario || '').toLowerCase() === v.toLowerCase())) erro = 'Este usuário já existe.';
            break;
        case 'senha':
            if (!cad.senha.value) erro = 'Crie uma senha.';
            else if (!Validar.senhaForte(cad.senha.value)) erro = 'A senha precisa de 8+ caracteres, com letras e números.';
            break;
        case 'confirma':
            if (!cad.confirma.value) erro = 'Confirme sua senha.';
            else if (cad.confirma.value !== cad.senha.value) erro = 'As senhas não coincidem.';
            break;
        case 'termos':
            if (!cad.termos.checked) erro = 'Confirme que você tem 18 anos ou mais.';
            break;
    }

    marcarErro(cad[nome], erro);
    return !erro;
}

// Valida ao sair do campo e corrige em tempo real quando já está com erro
Object.keys(cad).forEach(nome => {
    const input = cad[nome];
    const evento = input.type === 'checkbox' || input.type === 'date' ? 'change' : 'blur';
    input.addEventListener(evento, () => {
        if (input.value || input.type === 'checkbox') validarCampoCadastro(nome);
    });
    input.addEventListener('input', () => {
        if (campoDe(input)?.classList.contains('invalido')) validarCampoCadastro(nome);
    });
});

// Indicador de força da senha
function atualizarForcaSenha(senha, container) {
    const req = Validar.requisitosSenha(senha);
    const pontos = Object.values(req).filter(Boolean).length;
    const barra = container.querySelector('.forca-barra span');
    const cores = ['#E50914', '#E50914', '#e87c03', '#e8c403', '#8bc34a', '#46d369'];
    barra.style.width = `${(pontos / 5) * 100}%`;
    barra.style.background = cores[pontos];
    container.querySelectorAll('[data-req]').forEach(li =>
        li.classList.toggle('ok', req[li.dataset.req]));
}

cad.senha.addEventListener('input', () => {
    atualizarForcaSenha(cad.senha.value, document.getElementById('forcaSenha'));
    if (cad.confirma.value) validarCampoCadastro('confirma');
});

cadastroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    mostrarAlerta(cadastroForm, '');

    const campos = Object.keys(cad);
    const resultados = campos.map(validarCampoCadastro);
    if (resultados.includes(false)) {
        const primeiroErro = campos[resultados.indexOf(false)];
        cad[primeiroErro].focus();
        return mostrarAlerta(cadastroForm, 'Corrija os campos destacados para continuar.');
    }

    const botao = cadastroForm.querySelector('button[type="submit"]');
    carregando(botao, true);
    await esperar(600);

    const novo = {
        id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        nome: cad.nome.value.trim().replace(/\s+/g, ' '),
        email: normalizarEmail(cad.email.value),
        usuario: cad.usuario.value.trim(),
        cpf: Validar.somenteDigitos(cad.cpf.value),
        celular: Validar.somenteDigitos(cad.celular.value),
        nascimento: cad.nascimento.value,
        criadoEm: new Date().toISOString()
    };
    await definirSenha(novo, cad.senha.value);

    const lista = obterUsuarios();
    lista.push(novo);
    salvarUsuarios(lista);

    carregando(botao, false);
    cadastroForm.reset();
    limparErros(cadastroForm);
    atualizarForcaSenha('', document.getElementById('forcaSenha'));
    fecharModal(modalCadastro);

    inputLogin.value = novo.email;
    inputSenhaLogin.value = '';
    inputSenhaLogin.focus();
    App.toast(`Conta criada com sucesso, ${novo.nome.split(' ')[0]}! Agora é só entrar.`, 'sucesso', 4500);
});

// ==========================================
// RECUPERAR CONTA (3 etapas)
// ==========================================
let recuperacao = null; // { usuarioId, codigo, expira, tentativas }
let timerReenviar = null;

function irParaEtapa(n) {
    modalRecuperar.querySelectorAll('.recuperar-etapa').forEach(f => {
        f.hidden = Number(f.dataset.etapa) !== n;
        limparErros(f);
    });
    document.getElementById('recuperarPasso').textContent = `Passo ${n} de 3`;
    const titulos = { 1: 'Recuperar conta', 2: 'Digite o código', 3: 'Crie uma nova senha' };
    document.getElementById('tituloRecuperar').textContent = titulos[n];
    if (n === 1) {
        recuperarForm.reset();
        recuperacao = null;
    }
    const primeiro = modalRecuperar.querySelector(`.recuperar-etapa[data-etapa="${n}"] input`);
    if (primeiro && modalRecuperar.style.display === 'flex') setTimeout(() => primeiro.focus(), 50);
}

function mascararEmail(email) {
    const [nome, dominio] = String(email).split('@');
    if (!dominio) return email;
    return `${nome.slice(0, 2)}${'•'.repeat(Math.max(1, nome.length - 2))}@${dominio}`;
}

function mascararCelular(cel) {
    const d = Validar.somenteDigitos(cel);
    return d.length === 11 ? `(${d.slice(0, 2)}) •••••-${d.slice(7)}` : '';
}

function enviarCodigo(usuario) {
    const codigo = String(Math.floor(100000 + Math.random() * 900000));
    recuperacao = {
        usuarioId: usuario.id || usuario.email,
        codigo,
        expira: Date.now() + 5 * 60 * 1000,
        tentativas: 0
    };

    const destinos = [mascararEmail(usuario.email), mascararCelular(usuario.celular)].filter(Boolean);
    document.getElementById('codigoDestino').textContent =
        `Enviamos um código de 6 dígitos para ${destinos.join(' e ')}. Ele expira em 5 minutos.`;
    document.getElementById('codigoDemo').innerHTML =
        `<strong>Modo demonstração:</strong> como não há servidor de e-mail/SMS, seu código é <strong>${codigo}</strong>.`;

    codigoInputs.forEach(i => i.value = '');

    // Libera "reenviar" depois de 30s
    const btn = document.getElementById('reenviarCodigo');
    let restante = 30;
    btn.disabled = true;
    clearInterval(timerReenviar);
    btn.textContent = `Reenviar código (${restante}s)`;
    timerReenviar = setInterval(() => {
        restante--;
        if (restante <= 0) {
            clearInterval(timerReenviar);
            btn.disabled = false;
            btn.textContent = 'Reenviar código';
        } else {
            btn.textContent = `Reenviar código (${restante}s)`;
        }
    }, 1000);
}

function usuarioDaRecuperacao() {
    if (!recuperacao) return null;
    return obterUsuarios().find(u => (u.id || u.email) === recuperacao.usuarioId) || null;
}

// Etapa 1: identificar conta
recuperarForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    limparErros(recuperarForm);
    const inputId = document.getElementById('recuperarEmail');
    const inputNasc = document.getElementById('recuperarNascimento');
    const id = inputId.value.trim();

    let valido = true;
    if (!id || !(Validar.email(id) || Validar.cpf(id))) {
        marcarErro(inputId, 'Informe um e-mail ou CPF válido.');
        valido = false;
    }
    if (!inputNasc.value) {
        marcarErro(inputNasc, 'Informe sua data de nascimento.');
        valido = false;
    }
    if (!valido) return;

    const botao = recuperarForm.querySelector('button[type="submit"]');
    carregando(botao, true);
    await esperar(600);
    carregando(botao, false);

    const usuario = buscarUsuario(id);
    // Contas antigas (sem data de nascimento) também podem recuperar pelo e-mail
    const confere = usuario && (!usuario.nascimento || usuario.nascimento === inputNasc.value);

    if (!confere) {
        return mostrarAlerta(recuperarForm,
            'Não encontramos uma conta com esses dados. Confira o e-mail/CPF e a data de nascimento.');
    }

    enviarCodigo(usuario);
    irParaEtapa(2);
    codigoInputs[0].focus();
});

// Etapa 2: código
const codigoInputs = Array.from(document.querySelectorAll('#codigoInputs input'));

codigoInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
        input.value = Validar.somenteDigitos(input.value).slice(-1);
        if (input.value && i < codigoInputs.length - 1) codigoInputs[i + 1].focus();
        if (codigoInputs.every(c => c.value)) codigoForm.requestSubmit();
    });
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && i > 0) codigoInputs[i - 1].focus();
        if (e.key === 'ArrowLeft' && i > 0) codigoInputs[i - 1].focus();
        if (e.key === 'ArrowRight' && i < codigoInputs.length - 1) codigoInputs[i + 1].focus();
    });
    input.addEventListener('paste', (e) => {
        const texto = Validar.somenteDigitos((e.clipboardData || window.clipboardData).getData('text')).slice(0, 6);
        if (!texto) return;
        e.preventDefault();
        texto.split('').forEach((d, j) => { if (codigoInputs[j]) codigoInputs[j].value = d; });
        (codigoInputs[texto.length] || codigoInputs[5]).focus();
        if (texto.length === 6) codigoForm.requestSubmit();
    });
});

codigoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    mostrarAlerta(codigoForm, '');
    if (!recuperacao) return irParaEtapa(1);

    const digitado = codigoInputs.map(c => c.value).join('');
    if (digitado.length !== 6) return mostrarAlerta(codigoForm, 'Digite os 6 números do código.');

    if (Date.now() > recuperacao.expira) {
        return mostrarAlerta(codigoForm, 'O código expirou. Clique em "Reenviar código".');
    }

    if (digitado !== recuperacao.codigo) {
        recuperacao.tentativas++;
        codigoInputs.forEach(c => c.value = '');
        codigoInputs[0].focus();
        if (recuperacao.tentativas >= 3) {
            recuperacao.expira = 0;
            return mostrarAlerta(codigoForm, 'Código incorreto 3 vezes. Solicite um novo código.');
        }
        return mostrarAlerta(codigoForm, `Código incorreto. Você tem mais ${3 - recuperacao.tentativas} tentativa(s).`);
    }

    const usuario = usuarioDaRecuperacao();
    if (!usuario) return irParaEtapa(1);
    clearInterval(timerReenviar);
    document.getElementById('recuperarUsuarioInfo').innerHTML =
        `Conta verificada! Seu nome de usuário é <strong>${App.escaparHTML(usuario.usuario || usuario.email)}</strong>. ` +
        'Agora crie uma nova senha.';
    irParaEtapa(3);
});

document.getElementById('reenviarCodigo').addEventListener('click', () => {
    const usuario = usuarioDaRecuperacao();
    if (!usuario) return irParaEtapa(1);
    enviarCodigo(usuario);
    mostrarAlerta(codigoForm, '');
    App.toast('Novo código enviado.', 'sucesso');
    codigoInputs[0].focus();
});

// Etapa 3: nova senha
novaSenhaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    limparErros(novaSenhaForm);
    const nova = document.getElementById('novaSenha');
    const confirma = document.getElementById('confirmaNovaSenha');
    const usuario = usuarioDaRecuperacao();
    if (!usuario) return irParaEtapa(1);

    let valido = true;
    if (!Validar.senhaForte(nova.value)) {
        marcarErro(nova, 'A senha precisa de 8+ caracteres, com letras e números.');
        valido = false;
    } else if (await conferirSenha(usuario, nova.value)) {
        marcarErro(nova, 'A nova senha deve ser diferente da senha atual.');
        valido = false;
    }
    if (confirma.value !== nova.value) {
        marcarErro(confirma, 'As senhas não coincidem.');
        valido = false;
    }
    if (!valido) return;

    await definirSenha(usuario, nova.value);
    atualizarUsuario(usuario);
    App.remover('bloqueioLogin');

    novaSenhaForm.reset();
    recuperacao = null;
    fecharModal(modalRecuperar);
    irParaEtapa(1);

    inputLogin.value = usuario.email;
    inputSenhaLogin.value = '';
    inputSenhaLogin.focus();
    App.toast('Senha alterada com sucesso! Entre com a nova senha.', 'sucesso', 4500);
});

// Compatibilidade com código antigo
function mostrarToast(texto) {
    App.toast(texto);
}
