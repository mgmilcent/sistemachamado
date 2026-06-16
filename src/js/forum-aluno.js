// ─── FÓRUM ALUNO ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  // ── Sessão ──
  let usuarioLogado;
  try {
    usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
  } catch(e) { usuarioLogado = null; }

  if (!usuarioLogado) {
    alert('⚠️ Você precisa estar logado.');
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('nomeAluno').textContent = 'Olá, ' + usuarioLogado.nome + '!';

  // ── Estado ──
  let perguntaSelecionada = null;

  function carregarPerguntas() {
    return JSON.parse(localStorage.getItem('forumPerguntas') || '[]');
  }

  function salvarPerguntas(perguntas) {
    localStorage.setItem('forumPerguntas', JSON.stringify(perguntas));
  }

  function agora() {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  function dataHoje() {
    return new Date().toLocaleDateString('pt-BR');
  }

  // ── Renderiza lista de perguntas ──
  function renderizarPerguntas() {
    const perguntas = carregarPerguntas();
    const lista = document.getElementById('listaPerguntas');
    lista.innerHTML = '';

    if (perguntas.length === 0) {
      lista.innerHTML = '<p style="color:rgba(255,255,255,.5);text-align:center">Nenhuma pergunta ainda. Seja o primeiro!</p>';
      return;
    }

    perguntas.forEach(function(p, i) {
      const temResposta = p.mensagens.some(m => m.tipo === 'professor');
      const card = document.createElement('div');
      card.className = 'pergunta-card' + (perguntaSelecionada === i ? ' ativa' : '');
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
        perguntaSelecionada = i;
        renderizarPerguntas();
        renderizarChat();
      });

      lista.appendChild(card);
    });
  }

  // ── Renderiza chat da pergunta selecionada ──
  function renderizarChat() {
    const chatArea   = document.getElementById('chatArea');
    const chatInput  = document.getElementById('chatInput');

    if (perguntaSelecionada === null) {
      chatArea.innerHTML = '<div class="chat-placeholder"><i class="fa-solid fa-comments"></i><p>Selecione uma pergunta para ver o chat</p></div>';
      chatInput.style.display = 'none';
      return;
    }

    const perguntas = carregarPerguntas();
    const p = perguntas[perguntaSelecionada];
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

  // ── Enviar nova pergunta ──
  document.getElementById('btnPerguntar').addEventListener('click', function() {
    const titulo  = document.getElementById('inputPergunta').value.trim();
    const materia = document.getElementById('selectMateria').value;

    if (!titulo)  { alert('⚠️ Digite sua dúvida.'); return; }
    if (!materia) { alert('⚠️ Selecione a matéria.'); return; }

    const perguntas = carregarPerguntas();
    perguntas.unshift({
      titulo:    titulo,
      materia:   materia,
      autor:     usuarioLogado.nome,
      data:      dataHoje(),
      mensagens: [{ tipo: 'aluno', autor: usuarioLogado.nome, texto: titulo, hora: agora() }],
    });
    salvarPerguntas(perguntas);

    document.getElementById('inputPergunta').value = '';
    document.getElementById('selectMateria').value = '';
    perguntaSelecionada = 0;
    renderizarPerguntas();
    renderizarChat();
  });

  // ── Enviar mensagem no chat ──
  document.getElementById('btnEnviarMsg').addEventListener('click', enviarMensagem);
  document.getElementById('inputMensagem').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') enviarMensagem();
  });

  function enviarMensagem() {
    if (perguntaSelecionada === null) return;
    const input = document.getElementById('inputMensagem');
    const texto = input.value.trim();
    if (!texto) return;

    const perguntas = carregarPerguntas();
    perguntas[perguntaSelecionada].mensagens.push({
      tipo:  'aluno',
      autor: usuarioLogado.nome,
      texto: texto,
      hora:  agora(),
    });
    salvarPerguntas(perguntas);
    input.value = '';
    renderizarChat();
  }

  // ── Init ──
  renderizarPerguntas();
  renderizarChat();

});
