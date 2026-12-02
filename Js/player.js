// ==========================================
// ARQUIVO: player.js
// ==========================================

// Verificar login
const usuario = App.exigirLogin();

// Pegar dados do filme selecionado
const filme = App.ler('filmeSelecionado');
if (usuario && !filme) window.location.replace('dashboard.html');

if (usuario && filme) {
    // Preencher dados
    document.title = `${filme.titulo} - Netflix Clone`;
    document.getElementById('tituloVideo').textContent = filme.titulo;
    document.getElementById('descricaoVideo').textContent = filme.descricao;
    if (filme.ano) {
        document.getElementById('playerMeta').innerHTML =
            `<span class="relevancia">${filme.relevancia}% relevante</span> · ${filme.ano} · ` +
            `<span class="classificacao" data-idade="${App.escaparHTML(filme.classificacao)}">${App.escaparHTML(filme.classificacao)}</span> · ${App.escaparHTML(filme.duracao)}`;
    }

    // ✅ URL compatível sem erro 153
    const separador = filme.videoUrl.includes('?') ? '&' : '?';
    document.getElementById('iframeVideo').src = filme.videoUrl + separador + 'autoplay=1&modestbranding=1&showinfo=0';

    // Link alternativo caso o vídeo incorporado não carregue
    const videoId = filme.videoId || (filme.videoUrl.match(/embed\/([^?]+)/) || [])[1];
    if (videoId) document.getElementById('linkYoutube').href = `https://www.youtube.com/watch?v=${videoId}`;
    else document.getElementById('linkYoutube').hidden = true;

    // ---------- Histórico e progresso ("Continuar assistindo") ----------
    const chaveHistorico = App.chaveDoPerfil('historico');
    const DURACAO_ESTIMADA = 150; // segundos (duração média de um trailer)
    const inicio = Date.now();

    function salvarProgresso() {
        const segundos = (Date.now() - inicio) / 1000;
        const historico = App.ler(chaveHistorico, []);
        const anterior = historico.find(h => h.id === filme.id);
        const progressoAnterior = anterior ? anterior.progresso || 0 : 0;
        const progresso = Math.min(100, Math.max(5, Math.round(progressoAnterior + (segundos / DURACAO_ESTIMADA) * 100)));
        const novo = [{ id: filme.id, progresso, data: new Date().toISOString() },
            ...historico.filter(h => h.id !== filme.id)].slice(0, 20);
        App.salvar(chaveHistorico, novo);
    }

    salvarProgresso(); // registra imediatamente como "assistido recentemente"
    const salvarFinal = (() => {
        let salvo = false;
        return () => { if (!salvo) { salvo = true; salvarProgresso(); } };
    })();
    window.addEventListener('pagehide', salvarFinal);
    document.querySelector('.btn-voltar').addEventListener('click', salvarFinal);
}
