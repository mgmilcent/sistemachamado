// ─── LOGIN (ALUNO) ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  const btnEntrar = document.querySelector('.btnEntrar');

  function entrar() {
    const matricula = String(document.getElementById('username').value).trim();
    const senha     = document.getElementById('password').value;

    if (!matricula) { alert('⚠️ Informe sua matrícula.'); return; }
    if (!senha)     { alert('⚠️ Informe sua senha.'); return; }

    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario  = usuarios.find(u => String(u.matricula) === matricula && u.senha === senha);

    if (!usuario) {
      alert('⚠️ Matrícula ou senha incorretos.');
      return;
    }

    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    alert('✅ Login realizado com sucesso! Bem-vindo(a), ' + usuario.nome + '.');
    window.location.href = 'aluno.html';
  }

  btnEntrar.addEventListener('click', function (e) { e.preventDefault(); entrar(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') entrar();
  });

});
