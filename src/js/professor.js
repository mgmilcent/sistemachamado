// ─── PAINEL PROFESSOR ────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  // ── Protege a rota ──
  const dadosSalvos = localStorage.getItem('professorLogado');
  if (!dadosSalvos) {
    alert('⚠️ Você precisa estar logado para acessar esta página.');
    window.location.href = 'interno.html';
    return;
  }

  const professorLogado = JSON.parse(dadosSalvos);

  // ── Exibe o nome do professor ──
  document.querySelector('.user-area span').textContent = `Olá, ${professorLogado.nome}!`;

  // ─── DADOS DE EXEMPLO ──────────────────────────────────────────────────────

  const chamadosMaterias = [
    {
      numero: '001', titulo: 'Dúvida sobre exercício',
      aluno: 'João Silva', materia: 'Matemática',
      status: 'Aberto', data: '01/06/2025', prioridade: 'Alta',
    },
    {
      numero: '002', titulo: 'Pedido de revisão de nota',
      aluno: 'Maria Souza', materia: 'Português',
      status: 'Em andamento', data: '30/05/2025', prioridade: 'Média',
    },
  ];

  const chamadosTurmas = [
    {
      numero: '003', titulo: 'Conflito de horário de aula',
      aluno: 'Carlos Mendes', turma: 'Turma A',
      status: 'Aguardando', data: '28/05/2025', prioridade: 'Baixa',
    },
  ];

  const stats = [
    { valor: 12, label: 'Solicitações em Aberto' },
    { valor: 7,  label: 'Solicitações em Execução' },
    { valor: 3,  label: 'Solicitações em Aguardo' },
    { valor: 5,  label: 'Solicitações Finalizadas' },
  ];

  // ─── RENDERIZAÇÃO ──────────────────────────────────────────────────────────

  const coresStatus = {
    'Aberto':       '#7fe5ea',
    'Em andamento': '#f5a623',
    'Aguardando':   '#b0b0b0',
    'Fechado':      '#4caf50',
  };

  function criarTicket({ numero, titulo, aluno, materia, turma, status, data, prioridade }) {
    const cor = coresStatus[status] || '#7fe5ea';
    return `
      <div class="ticket">
        <div class="ticket-user"><i class="fa-solid fa-user"></i></div>
        <div class="ticket-info">
          <p>[${numero}] ${titulo}</p>
          <span>${aluno}</span>
          <small>${materia || turma}</small>
        </div>
        <div class="ticket-status">
          <span style="background:${cor}">${status}</span>
        </div>
        <div class="ticket-date">
          <p>${data}</p>
          <small>${prioridade}</small>
        </div>
      </div>`;
  }

  function renderizarChamados() {
    const secoes = document.querySelectorAll('.section');

    const boxMaterias = secoes[0].querySelector('.box');
    boxMaterias.innerHTML = chamadosMaterias.length
      ? chamadosMaterias.map(criarTicket).join('')
      : '<p style="color:#ccc;text-align:center">Nenhum chamado.</p>';

    const boxTurmas = secoes[1].querySelector('.box');
    boxTurmas.innerHTML = chamadosTurmas.length
      ? chamadosTurmas.map(criarTicket).join('')
      : '<p style="color:#ccc;text-align:center">Nenhum chamado.</p>';

    const total = chamadosMaterias.length + chamadosTurmas.length;
    document.querySelector('.header h2').textContent =
      `Você tem ${total} chamado${total !== 1 ? 's' : ''} aberto${total !== 1 ? 's' : ''}`;
  }

  function renderizarStats() {
    const container = document.querySelector('.stats');
    container.innerHTML = stats
      .map(s => `
        <div class="card">
          <h1>${s.valor}</h1>
          <p>${s.label}</p>
        </div>`)
      .join('');
  }

  // ─── LOGOUT ────────────────────────────────────────────────────────────────

  const userArea = document.querySelector('.user-area');
  const btnLogout = document.createElement('button');
  const btnForum = document.createElement('button');
  btnForum.textContent = 'Fórum';
  btnForum.style.cssText = 'margin-left:10px;padding:6px 16px;cursor:pointer;border:none;border-radius:20px;background:#7fe5ea;color:white;font-size:14px;';
  btnForum.addEventListener('click', () => { window.location.href = 'forum-professor.html'; });
  userArea.appendChild(btnForum);

  btnLogout.textContent = 'Sair';
  btnLogout.style.cssText = 'margin-left:10px;padding:6px 16px;cursor:pointer;border:none;border-radius:20px;background:#8f79ff;color:white;font-size:14px;';
  btnLogout.addEventListener('click', () => {
    localStorage.removeItem('professorLogado');
    window.location.href = 'interno.html';
  });
  userArea.appendChild(btnLogout);

  // ─── INIT ──────────────────────────────────────────────────────────────────

  renderizarChamados();
  renderizarStats();

}); // fim DOMContentLoaded
