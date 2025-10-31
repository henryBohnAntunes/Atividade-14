// Simulação de cadastro de tarefa (frontend)
// Usuários de exemplo (substituir por fetch da API futuramente)
const usuarios = [
  { id: 1, nome: 'Maria Silva' },
  { id: 2, nome: 'João Souza' }
];
const usuarioSelect = document.getElementById('usuario');
usuarios.forEach(u => {
  const opt = document.createElement('option');
  opt.value = u.id;
  opt.textContent = u.nome;
  usuarioSelect.appendChild(opt);
});

document.getElementById('formTarefa').onsubmit = function(e) {
  e.preventDefault();
  const usuario = usuarioSelect.value;
  const descricao = document.getElementById('descricao').value.trim();
  const setor = document.getElementById('setor').value.trim();
  const prioridade = document.getElementById('prioridade').value;
  const msg = document.getElementById('msg');
  msg.textContent = '';
  msg.className = '';
  if (!usuario || !descricao || !setor || !prioridade) {
    msg.textContent = 'Preencha todos os campos.';
    msg.className = 'error';
    return;
  }
  // Aqui faria o POST para a API real
  msg.textContent = 'Cadastro concluído com sucesso';
  msg.className = 'success';
  document.getElementById('formTarefa').reset();
  usuarioSelect.value = '';
};
