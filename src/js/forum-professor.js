// ─── FÓRUM PROFESSOR ─────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  // ── Sessão ──
  let professorLogado;
  try {
    professorLogado = JSON.parse(localStorage.getItem('professorLogado'));
  } catch(e) { professorLogado = null; }

  if (!professorLogado) {
    alert('⚠️ Você precisa estar logado.');
    window.location.href = 'interno.html';
    return;
  }

  document.getElementById('nomeProfessor').textContent = 'Olá, ' + professorLogado.nome + '!';

  // ── Estado ──
  let perguntaSelecionada = null; // índice real no array do localStorage
  let filtroAtivo = 'todas';

  function carregarPerguntas() {
    return JSON.parse(localStorage.getItem('forumPerguntas') || '[]');
  }

  function salvarPerguntas(perguntas) {
    localStorage.setItem('forumPerguntas', JSON.stringify(perguntas));
  }

  function agora() {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  // ── Filtros ──
  document.querySelectorAll('.filtro').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filtro').forEach(b => b.classList.remove('ativo'));
      this.classList.add('ativo');
      filtroAtivo = this.dataset.filtro;
      perguntaSelecionada = null;
      renderizarPerguntas();
      renderizarChat();
    });
  });

  // ── Renderiza lista ──
  function renderizarPerguntas() {
    const todasPerguntas = carregarPerguntas();
    const lista = document.getElementById('listaPerguntas');
    lista.innerHTML = '';

    // Filtra mas mantém o índice original de cada pergunta
    const perguntasFiltradas = todasPerguntas
      .map(function(p, i) { return { pergunta: p, idxReal: i }; })
      .filter(function(item) {
        const temResposta = item.pergunta.mensagens.some(m => m.tipo === 'professor');
        if (filtroAtivo === 'sem-resposta') return !temResposta;
        if (filtroAtivo === 'respondidas')  return temResposta;
        return true;
      });

    if (perguntasFiltradas.length === 0) {
      lista.innerHTML = '<p style="color:rgba(255,255,255,.5);text-align:center;padding:20px">Nenhuma dúvida encontrada.</p>';
      return;
    }

    perguntasFiltradas.forEach(function(item) {
      const p          = item.pergunta;
      const idxReal    = item.idxReal;
      const temResposta = p.mensagens.some(m => m.tipo === 'professor');

      const card = document.createElement('div');
      card.className = 'pergunta-card' + (perguntaSelecionada === idxReal ? ' ativa' : '');
      card.innerHTML =
        '<div class="topo-card">' +
          '<span class="titulo">' + p.titulo + '</span>' +
          '<span class="materia-tag">' + p.materia + '</span>' +
        '</div>' +
        '<div class="meta">' +
          '<span><i class="fa-solid fa-user"></i> ' + p.autor + '</span>' +
          '<span>' + p.data + '</span>' +
          (temResposta
            ? '<span class="badge-resp"><i class="fa-solid fa-check"></i> Respondida</span>'
            : '<span class="badge-sem">Sem resposta</span>') +
        '</div>';

      card.addEventListener('click', function() {
        perguntaSelecionada = idxReal;
        renderizarPerguntas();
        renderizarChat();
      });

      lista.appendChild(card);
    });
  }

  // ── Renderiza chat ──
  function renderizarChat() {
    const chatArea  = document.getElementById('chatArea');
    const chatInput = document.getElementById('chatInput');

    if (perguntaSelecionada === null) {
      chatArea.innerHTML = '<div class="chat-placeholder"><i class="fa-solid fa-comments"></i><p>Selecione uma dúvida para responder</p></div>';
      chatInput.style.display = 'none';
      return;
    }

    const perguntas = carregarPerguntas();
    const p = perguntas[perguntaSelecionada];

    if (!p) return;

    chatArea.innerHTML = '';
    chatInput.style.display = 'flex';

    p.mensagens.forEach(function(m) {
      const div = document.createElement('div');
      div.className = 'mensagem ' + m.tipo;
      div.innerHTML =
        '<div class="remetente">' + m.autor + '</div>' +
        '<div>' + m.texto + '</div>' +
        '<div class="hora">' + m.hora + '</div>';
      chatArea.appendChild(div);
    });

    chatArea.scrollTop = chatArea.scrollHeight;
  }

  // ── Enviar resposta ──
  document.getElementById('btnEnviarMsg').addEventListener('click', enviarResposta);
  document.getElementById('inputMensagem').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') enviarResposta();
  });

  function enviarResposta() {
    if (perguntaSelecionada === null) return;
    const input = document.getElementById('inputMensagem');
    const texto = input.value.trim();
    if (!texto) return;

    const perguntas = carregarPerguntas();
    perguntas[perguntaSelecionada].mensagens.push({
      tipo:  'professor',
      autor: professorLogado.nome,
      texto: texto,
      hora:  agora(),
    });
    salvarPerguntas(perguntas);
    input.value = '';
    renderizarPerguntas();
    renderizarChat();
  }

  // ── Init ──
  renderizarPerguntas();
  renderizarChat();

});
