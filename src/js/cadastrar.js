// ─── CADASTRO ───────────────────────────────────────────────────────────────

function cadastrar(e) {
  if (e) e.preventDefault();

  const matricula = String(document.getElementById('username').value).trim();
  const nome      = document.getElementById('username2').value.trim();
  const email     = document.getElementById('email').value.trim();
  const senha     = document.getElementById('password').value;
  const confirma  = document.getElementById('password2').value;

  if (!matricula) { alert('⚠️ Preencha a matrícula.'); return; }
  if (!nome)      { alert('⚠️ Preencha o nome completo.'); return; }
  if (!email)     { alert('⚠️ Preencha o e-mail.'); return; }
  if (!senha)     { alert('⚠️ Preencha a senha.'); return; }
  if (!confirma)  { alert('⚠️ Confirme sua senha.'); return; }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('⚠️ E-mail inválido. Ex: nome@email.com');
    return;
  }

  if (senha.length < 6) {
    alert('⚠️ A senha deve ter pelo menos 6 caracteres.');
    return;
  }

  if (senha !== confirma) {
    alert('⚠️ As senhas não coincidem.');
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  if (usuarios.some(u => String(u.matricula) === matricula)) {
    alert('⚠️ Esta matrícula já está cadastrada.');
    return;
  }

  usuarios.push({ matricula, nome, email, senha });
  localStorage.setItem('usuarios', JSON.stringify(usuarios));

  alert(`✅ Cadastro realizado com sucesso! Bem-vindo(a), ${nome}.`);
  window.location.href = 'index.html';
}

document.querySelector('.btnLogin').addEventListener('click', cadastrar);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') cadastrar();
});
