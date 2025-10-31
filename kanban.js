// Simulação de tarefas e usuários (substituir por fetch da API futuramente)
const usuarios = [
  { id: 1, nome: 'Maria Silva' },
  { id: 2, nome: 'João Souza' }
];
let tarefas = [
  { id: 1, user_id: 1, descricao: 'Revisar estoque de farinha', setor: 'Produção', prioridade: 'alta', data_cadastro: '2025-10-31', status: 'a fazer' },
  { id: 2, user_id: 2, descricao: 'Atualizar planilha de vendas', setor: 'Comercial', prioridade: 'media', data_cadastro: '2025-10-31', status: 'fazendo' }
];

function renderKanban() {
  ['afazer','fazendo','pronto'].forEach(st => {
    document.getElementById('tarefas-' + st).innerHTML = '';
  });
  tarefas.forEach(t => {
    const col = t.status.replace(' ', '');
    const usuario = usuarios.find(u => u.id === t.user_id);
    const card = document.createElement('div');
    card.className = 'task-card';
    card.setAttribute('data-prioridade', t.prioridade);
    card.innerHTML = `
      <div><span class="chip ${t.prioridade}">${t.prioridade.toUpperCase()}</span>
        <span class="chip setor">${t.setor}</span>
        <span class="chip usuario">${usuario ? usuario.nome : ''}</span>
      </div>
      <div style="margin:0.5em 0;">${t.descricao}</div>
      <small>Data: ${t.data_cadastro}</small>
      <div class="task-actions">
        <button class="btn" onclick="editarTarefa(${t.id})">Editar</button>
        <button class="btn" style="background:var(--danger);color:#fff;" onclick="confirmarExcluir(${t.id})">Excluir</button>
        <select onchange="alterarStatus(${t.id}, this.value)">
          <option value="a fazer" ${t.status==='a fazer'?'selected':''}>A Fazer</option>
          <option value="fazendo" ${t.status==='fazendo'?'selected':''}>Fazendo</option>
          <option value="pronto" ${t.status==='pronto'?'selected':''}>Pronto</option>
        </select>
      </div>
    `;
    document.getElementById('tarefas-' + t.status.replace(' ', '')).appendChild(card);
  });
}

function editarTarefa(id) {
  alert('Redirecionar para tela de edição da tarefa ' + id + ' (não implementado neste protótipo).');
}

function confirmarExcluir(id) {
  const modal = document.getElementById('modal');
  modal.innerHTML = `<div style='background:#fff;padding:2em;border-radius:8px;box-shadow:0 2px 8px #0002;max-width:320px;margin:5em auto;text-align:center;'>
    <p>Deseja realmente excluir esta tarefa?</p>
    <button class='btn' onclick='excluirTarefa(${id})'>Sim, excluir</button>
    <button class='btn' style='background:var(--muted);color:#fff;' onclick='fecharModal()'>Cancelar</button>
  </div>`;
  modal.style.display = 'block';
}
function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}
function excluirTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  fecharModal();
  renderKanban();
}
function alterarStatus(id, novoStatus) {
  const t = tarefas.find(t => t.id === id);
  if (t) {
    t.status = novoStatus;
    renderKanban();
  }
}

window.onload = renderKanban;
