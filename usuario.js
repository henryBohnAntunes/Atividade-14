// Simulação de cadastro de usuário (frontend)
document.getElementById('formUsuario').onsubmit = async function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg');
  msg.textContent = '';
  msg.className = '';
  if (!nome || !email) {
    msg.textContent = 'Preencha todos os campos.';
    msg.className = 'error';
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = 'E-mail inválido.';
    msg.className = 'error';
    return;
  }
  // Aqui faria o POST para a API real
  msg.textContent = 'Cadastro concluído com sucesso';
  msg.className = 'success';
  document.getElementById('formUsuario').reset();
};
