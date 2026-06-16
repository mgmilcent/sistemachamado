// ─── LOGIN INTERNO (PROFESSOR) ───────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  const btnEntrar = document.querySelector('.btnEntrar');

  function entrar() {
    const matricula = document.getElementById('username').value.trim();
    const senha     = document.getElementById('password').value;

    if (!matricula) { alert('⚠️ Informe sua matrícula.'); return; }
    if (!senha)     { alert('⚠️ Informe sua senha.'); return; }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const professor = usuarios.find(u => String(u.matricula) === matricula && u.senha === senha);

    if (!professor) {
      alert('⚠️ Matrícula ou senha incorretos.');
      return;
    }

    localStorage.setItem('professorLogado', JSON.stringify({
      matricula: professor.matricula,
      nome:      professor.nome,
      email:     professor.email,
    }));
    window.location.href = 'professor.html';
  }

  btnEntrar.addEventListener('click', function (e) { e.preventDefault(); entrar(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') entrar();
  });

});
