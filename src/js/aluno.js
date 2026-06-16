// ─── PAINEL ALUNO ────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  // Tenta ler a sessão — se não existir, usa um usuário genérico para simulação
  let usuarioLogado;
  try {
    const dadosSalvos = localStorage.getItem('usuarioLogado');
    usuarioLogado = dadosSalvos ? JSON.parse(dadosSalvos) : null;
  } catch (e) {
    usuarioLogado = null;
  }

  // Se não encontrou sessão, redireciona de volta ao login
  if (!usuarioLogado) {
    alert('⚠️ Você precisa estar logado para acessar esta página.');
    window.location.href = 'index.html';
    return;
  }

  // ── Exibe o nome do aluno ──
  document.querySelector('.topo h3').textContent = 'Olá, ' + usuarioLogado.nome + '!';

  // ─── DADOS DE EXEMPLO ──────────────────────────────────────────────────────

  const chamados = [
    {
      numero: '001', titulo: 'Dúvida sobre atividade',
      aluno: usuarioLogado.nome, materia: 'Matemática',
      status: 'Aberto', data: '01/06/2025', prioridade: 'Alta',
    },
    {
      numero: '002', titulo: 'Problema no acesso ao portal',
      aluno: usuarioLogado.nome, materia: 'TI / Suporte',
      status: 'Em andamento', data: '28/05/2025', prioridade: 'Média',
    },
    {
      numero: '003', titulo: 'Revisão de nota da prova',
      aluno: usuarioLogado.nome, materia: 'Português',
      status: 'Aguardando', data: '25/05/2025', prioridade: 'Baixa',
    },
  ];

  const cursos = [
    { professor: 'Prof. Ana Lima',      nome: 'Matemática', horario: 'Seg 08h', alunos: '32 alunos' },
    { professor: 'Prof. Carlos Melo',   nome: 'Português',  horario: 'Ter 10h', alunos: '28 alunos' },
    { professor: 'Prof. Beatriz Nunes', nome: 'História',   horario: 'Qua 14h', alunos: '25 alunos' },
    { professor: 'Prof. Jorge Santos',  nome: 'Ciências',   horario: 'Sex 09h', alunos: '30 alunos' },
  ];

  // ─── RENDERIZAÇÃO ──────────────────────────────────────────────────────────

  const coresStatus = {
    'Aberto':       '#79d9dd',
    'Em andamento': '#f5a623',
    'Aguardando':   '#b0b0b0',
    'Fechado':      '#4caf50',
  };

  function renderizarChamados() {
    const container = document.querySelector('.chamados');
    container.innerHTML = '';

    if (chamados.length === 0) {
      container.innerHTML = '<p style="color:#ccc;text-align:center">Nenhum chamado aberto.</p>';
      return;
    }

    chamados.forEach(function(c) {
      const cor = coresStatus[c.status] || '#79d9dd';
      container.innerHTML += '<div class="chamado">' +
        '<i class="fa-solid fa-user"></i>' +
        '<div class="infos">' +
          '<p>[' + c.numero + '] ' + c.titulo + '</p>' +
          '<span>' + c.aluno + '</span>' +
          '<small>' + c.materia + '</small>' +
        '</div>' +
        '<div class="status" style="background:' + cor + '">' + c.status + '</div>' +
        '<div class="data">' +
          '<p>' + c.data + '</p>' +
          '<span>' + c.prioridade + '</span>' +
        '</div>' +
      '</div>';
    });
  }

  function renderizarCursos() {
    const container = document.querySelector('.cursos');
    container.innerHTML = '';

    cursos.forEach(function(c) {
      container.innerHTML += '<div class="curso-card">' +
        '<div class="icone"><i class="fa-solid fa-book-open-reader"></i></div>' +
        '<div class="curso-info">' +
          '<p>' + c.professor + '</p>' +
          '<span>' + c.nome + '</span>' +
        '</div>' +
        '<div class="curso-extra">' +
          '<p>' + c.horario + '</p>' +
          '<span>' + c.alunos + '</span>' +
        '</div>' +
      '</div>';
    });
  }

  // ─── BUSCA ─────────────────────────────────────────────────────────────────

  document.querySelector('.search input').addEventListener('input', function () {
    const termo = this.value.toLowerCase();
    document.querySelectorAll('.chamado').forEach(function(el) {
      el.style.display = el.textContent.toLowerCase().includes(termo) ? 'flex' : 'none';
    });
  });

  // ─── BOTÃO ABRIR CHAMADO ───────────────────────────────────────────────────

  document.querySelectorAll('.acoes button').forEach(function(btn) {
    btn.addEventListener('click', function () {
      if (this.textContent.trim() === 'Abrir Chamado') {
        const titulo = prompt('Título do chamado:');
        if (!titulo) { alert('⚠️ O título não pode estar vazio.'); return; }

        const materia = prompt('Matéria relacionada:');
        if (!materia) { alert('⚠️ Informe a matéria.'); return; }

        chamados.unshift({
          numero:     String(chamados.length + 1).padStart(3, '0'),
          titulo:     titulo,
          aluno:      usuarioLogado.nome,
          materia:    materia,
          status:     'Aberto',
          data:       new Date().toLocaleDateString('pt-BR'),
          prioridade: 'Média',
        });

        alert('✅ Chamado aberto com sucesso!');
        renderizarChamados();
      }
    });
  });

  // ─── LOGOUT ────────────────────────────────────────────────────────────────

  const acoes = document.querySelector('.acoes');
  const btnLogout = document.createElement('button');
  const btnForum = document.createElement('button');
  btnForum.innerHTML = '<i class="fa-solid fa-comments"></i> Fórum';
  btnForum.addEventListener('click', function() { window.location.href = 'forum-aluno.html'; });
  acoes.appendChild(btnForum);

  btnLogout.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i> Sair';
  btnLogout.addEventListener('click', function() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
  });
  acoes.appendChild(btnLogout);

  // ─── INIT ──────────────────────────────────────────────────────────────────

  renderizarChamados();
  renderizarCursos();

});
