/**
 * ══════════════════════════════════════════════════
 *  DAILY MISSIONS — script.js
 *  Sistema de missões diárias gamificado
 *  Tecnologia: HTML + CSS + JavaScript puro (sem frameworks)
 * ══════════════════════════════════════════════════
 */

/* ────────────────────────────────────────
   1. CONSTANTES E CONFIGURAÇÃO
──────────────────────────────────────── */

/** Pontuação máxima e inicial do jogador */
const MAX_SCORE = 10;
const INITIAL_SCORE = 10;

/** Chave usada no localStorage para persistência */
const STORAGE_KEY = 'dailymissions_v1';

/**
 * Lista de penalidades aplicadas ao esquecer uma tarefa.
 * Escolha aleatória a cada evento.
 */
const PENALTIES = [
  '⚔️ 2 horas sem jogar — foco total nas missões!',
  '📵 1 hora sem celular — desintoxicação digital!',
  '🚫 Sem anime hoje — você perdeu o episódio!',
  '📚 30 minutos de estudo extra antes de qualquer coisa!',
  '🏠 Organize o quarto antes de jogar qualquer jogo!',
  '😴 Dormir mais cedo hoje — reset completo do sistema!',
  '🚶 Faça uma caminhada curta antes da próxima sessão!',
];

/**
 * Mensagens motivacionais por faixa de pontuação.
 * Cada faixa tem emoji, texto e uma classe CSS opcional.
 */
const RANK_MESSAGES = [
  { min: 10, max: 10, emoji: '🏆', text: 'Rank S — Herói Lendário', class: 'rank-s' },
  { min: 8,  max: 9,  emoji: '⭐', text: 'Rank A — Aventureiro Elite' },
  { min: 6,  max: 7,  emoji: '🗡️', text: 'Rank B — Guerreiro Dedicado' },
  { min: 4,  max: 5,  emoji: '🛡️', text: 'Rank C — Iniciante Promissor' },
  { min: 2,  max: 3,  emoji: '💀', text: 'Rank D — Em Perigo!' },
  { min: 1,  max: 1,  emoji: '☠️', text: 'Rank F — Zona de Risco Crítico!' },
  { min: 0,  max: 0,  emoji: '💀', text: 'GAME OVER — Produtividade Zerada!' },
];

/* ────────────────────────────────────────
   2. ESTADO DA APLICAÇÃO
──────────────────────────────────────── */

/**
 * Estado global:
 * - tasks   : array de objetos de tarefa
 * - score   : pontuação atual (0 a 10)
 * - filter  : filtro ativo ('all' | 'pending' | 'done' | 'failed')
 */
let state = {
  tasks: [],
  score: INITIAL_SCORE,
  filter: 'all',
};

/* ────────────────────────────────────────
   3. SELETORES DO DOM
──────────────────────────────────────── */
const taskInput    = document.getElementById('taskInput');
const addBtn       = document.getElementById('addBtn');
const taskList     = document.getElementById('taskList');
const emptyState   = document.getElementById('emptyState');
const scoreBar     = document.getElementById('scoreBar');
const scoreValue   = document.getElementById('scoreValue');
const rankMessage  = document.getElementById('rankMessage');
const penaltyBanner= document.getElementById('penaltyBanner');
const penaltyText  = document.getElementById('penaltyText');
const penaltyClose = document.getElementById('penaltyClose');
const clearAllBtn  = document.getElementById('clearAllBtn');
const confirmModal = document.getElementById('confirmModal');
const modalCancel  = document.getElementById('modalCancel');
const modalConfirm = document.getElementById('modalConfirm');
const filterBtns   = document.querySelectorAll('.filter-btn');
const statTotal    = document.getElementById('statTotal');
const statDone     = document.getElementById('statDone');
const statFailed   = document.getElementById('statFailed');
const statPending  = document.getElementById('statPending');

/* ────────────────────────────────────────
   4. PERSISTÊNCIA (localStorage)
──────────────────────────────────────── */

/** Carrega os dados salvos do localStorage */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Validação mínima dos dados
      state.tasks = Array.isArray(parsed.tasks) ? parsed.tasks : [];
      state.score = typeof parsed.score === 'number'
        ? Math.max(0, Math.min(MAX_SCORE, parsed.score))
        : INITIAL_SCORE;
    }
  } catch (e) {
    console.warn('Erro ao carregar dados:', e);
  }
}

/** Persiste o estado atual no localStorage */
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tasks: state.tasks,
      score: state.score,
    }));
  } catch (e) {
    console.warn('Erro ao salvar dados:', e);
  }
}

/* ────────────────────────────────────────
   5. LÓGICA DE PONTUAÇÃO
──────────────────────────────────────── */

/**
 * Adiciona pontos ao score, respeitando o máximo de 10.
 * @param {number} amount - Quantidade de pontos a adicionar
 */
function addPoints(amount) {
  state.score = Math.min(MAX_SCORE, state.score + amount);
}

/**
 * Remove pontos do score, respeitando o mínimo de 0.
 * @param {number} amount - Quantidade de pontos a remover
 */
function removePoints(amount) {
  state.score = Math.max(0, state.score - amount);
}

/**
 * Retorna o objeto de rank correspondente à pontuação atual.
 * @returns {{ emoji: string, text: string, class?: string }}
 */
function getCurrentRank() {
  return RANK_MESSAGES.find(
    r => state.score >= r.min && state.score <= r.max
  ) || RANK_MESSAGES[RANK_MESSAGES.length - 1];
}

/* ────────────────────────────────────────
   6. ATUALIZAÇÃO DO HUD (barra de pontos)
──────────────────────────────────────── */

/** Atualiza visualmente a barra de HP e o texto de rank */
function updateHUD() {
  const pct = (state.score / MAX_SCORE) * 100;

  // Largura da barra
  scoreBar.style.width = `${pct}%`;

  // Texto "X / 10"
  scoreValue.textContent = `${state.score} / ${MAX_SCORE}`;

  // Cor da barra conforme faixa de pontuação
  scoreBar.classList.remove('bar--high', 'bar--mid', 'bar--low');
  if (state.score >= 7)      scoreBar.classList.add('bar--high');
  else if (state.score >= 4) scoreBar.classList.add('bar--mid');
  else                       scoreBar.classList.add('bar--low');

  // Rank / mensagem motivacional
  const rank = getCurrentRank();
  rankMessage.textContent = `${rank.emoji} ${rank.text}`;

  // Cor do texto do rank
  rankMessage.style.color = '';
  rankMessage.style.textShadow = '';
  if (state.score === 0) {
    rankMessage.style.color = 'var(--neon-red)';
    rankMessage.style.textShadow = '0 0 10px var(--neon-red)';
  } else if (state.score === MAX_SCORE) {
    rankMessage.style.color = 'var(--neon-cyan)';
    rankMessage.style.textShadow = '0 0 14px var(--neon-cyan)';
  } else if (state.score <= 3) {
    rankMessage.style.color = 'var(--neon-orange)';
    rankMessage.style.textShadow = '0 0 10px var(--neon-orange)';
  }

  // Atualiza o atributo ARIA da barra
  document.querySelector('.hud__bar-track')
    .setAttribute('aria-valuenow', state.score);
}

/* ────────────────────────────────────────
   7. ESTATÍSTICAS RÁPIDAS
──────────────────────────────────────── */

/** Recalcula e exibe os contadores de stats */
function updateStats() {
  const total   = state.tasks.length;
  const done    = state.tasks.filter(t => t.status === 'done').length;
  const failed  = state.tasks.filter(t => t.status === 'failed').length;
  const pending = state.tasks.filter(t => t.status === 'pending').length;

  statTotal.textContent   = total;
  statDone.textContent    = done;
  statFailed.textContent  = failed;
  statPending.textContent = pending;
}

/* ────────────────────────────────────────
   8. PENALIDADE
──────────────────────────────────────── */

/**
 * Exibe o banner de penalidade com uma punição aleatória.
 * O banner se fecha sozinho após 8 segundos ou ao clicar no X.
 */
function showPenalty() {
  const penalty = PENALTIES[Math.floor(Math.random() * PENALTIES.length)];
  penaltyText.textContent = penalty;
  penaltyBanner.hidden = false;

  // Auto-fecha após 8 segundos
  clearTimeout(penaltyBanner._timeout);
  penaltyBanner._timeout = setTimeout(() => {
    penaltyBanner.hidden = true;
  }, 8000);
}

/** Fecha o banner de penalidade manualmente */
penaltyClose.addEventListener('click', () => {
  penaltyBanner.hidden = true;
});

/* ────────────────────────────────────────
   9. RENDERIZAÇÃO DA LISTA
──────────────────────────────────────── */

/**
 * Constrói e insere o HTML de um card de tarefa.
 * @param {object} task - Objeto da tarefa
 * @param {number} index - Índice na lista filtrada (para exibição)
 */
function createTaskElement(task, index) {
  const li = document.createElement('li');
  li.classList.add('task-item', `status--${task.status}`);
  li.dataset.id = task.id;

  // Badge de status
  const badgeText = { pending: 'Em curso', done: 'Concluída', failed: 'Esquecida' };
  const badgeClass = { pending: 'badge--pending', done: 'badge--done', failed: 'badge--failed' };

  // Botões de ação — só mostra "concluir" e "esquecer" para tarefas pendentes
  const actionButtons = task.status === 'pending'
    ? `
        <button class="action-btn action-btn--done"   data-action="done"   data-id="${task.id}" title="Marcar como concluída" aria-label="Concluir missão">✔</button>
        <button class="action-btn action-btn--fail"   data-action="failed" data-id="${task.id}" title="Marcar como esquecida" aria-label="Marcar como esquecida">✘</button>
      `
    : '';

  li.innerHTML = `
    <span class="task-item__index">#${String(index + 1).padStart(2, '0')}</span>
    <span class="task-item__text">${escapeHTML(task.text)}</span>
    <span class="task-item__badge ${badgeClass[task.status]}">${badgeText[task.status]}</span>
    <div class="task-item__actions">
      ${actionButtons}
      <button class="action-btn action-btn--delete" data-action="delete" data-id="${task.id}" title="Excluir missão" aria-label="Excluir missão">🗑</button>
    </div>
  `;

  return li;
}

/**
 * Renderiza toda a lista de tarefas conforme o filtro ativo.
 * Usa DocumentFragment para performance.
 */
function renderTasks() {
  // Filtra as tarefas conforme o estado atual
  const filtered = state.filter === 'all'
    ? state.tasks
    : state.tasks.filter(t => t.status === state.filter);

  // Limpa a lista
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    filtered.forEach((task, idx) => {
      fragment.appendChild(createTaskElement(task, idx));
    });
    taskList.appendChild(fragment);
  }

  updateStats();
  updateHUD();
}

/* ────────────────────────────────────────
   10. AÇÕES SOBRE TAREFAS
──────────────────────────────────────── */

/**
 * Cria uma nova tarefa e a adiciona ao estado.
 * @param {string} text - Texto da tarefa
 */
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const task = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text: trimmed,
    status: 'pending',         // 'pending' | 'done' | 'failed'
    createdAt: Date.now(),
  };

  state.tasks.unshift(task);   // insere no topo da lista
  saveState();
  renderTasks();

  // Limpa o input
  taskInput.value = '';
  taskInput.focus();
}

/**
 * Altera o status de uma tarefa.
 * @param {string} id     - ID da tarefa
 * @param {'done'|'failed'} newStatus
 */
function changeTaskStatus(id, newStatus) {
  const task = state.tasks.find(t => t.id === id);
  if (!task || task.status !== 'pending') return;

  task.status = newStatus;

  if (newStatus === 'done') {
    // Concluiu: ganha 1 ponto (máximo 10)
    addPoints(1);
  } else if (newStatus === 'failed') {
    // Esqueceu: perde 1 ponto + penalidade
    removePoints(1);
    showPenalty();
  }

  saveState();
  renderTasks();
}

/**
 * Remove uma tarefa da lista.
 * @param {string} id - ID da tarefa a remover
 */
function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
}

/** Limpa todas as tarefas e reseta a pontuação */
function clearAll() {
  state.tasks = [];
  state.score = INITIAL_SCORE;
  saveState();
  renderTasks();
}

/* ────────────────────────────────────────
   11. DELEGAÇÃO DE EVENTOS (lista)
──────────────────────────────────────── */

/**
 * Usa delegação de eventos na UL para capturar cliques
 * em qualquer botão de ação dos cards.
 */
taskList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === 'done')   changeTaskStatus(id, 'done');
  if (action === 'failed') changeTaskStatus(id, 'failed');
  if (action === 'delete') deleteTask(id);
});

/* ────────────────────────────────────────
   12. ADICIONAR TAREFA
──────────────────────────────────────── */

/** Botão Adicionar */
addBtn.addEventListener('click', () => {
  addTask(taskInput.value);
});

/** Pressionar Enter no campo de texto também adiciona */
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask(taskInput.value);
});

/* ────────────────────────────────────────
   13. FILTROS
──────────────────────────────────────── */

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Atualiza o filtro no estado
    state.filter = btn.dataset.filter;

    // Atualiza visual dos botões de filtro
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    renderTasks();
  });
});

/* ────────────────────────────────────────
   14. LIMPAR TUDO (com modal de confirmação)
──────────────────────────────────────── */

clearAllBtn.addEventListener('click', () => {
  confirmModal.hidden = false;
});

modalCancel.addEventListener('click', () => {
  confirmModal.hidden = true;
});

modalConfirm.addEventListener('click', () => {
  confirmModal.hidden = true;
  clearAll();
});

/** Fecha o modal ao clicar no overlay (fora do painel) */
confirmModal.addEventListener('click', (e) => {
  if (e.target === confirmModal) confirmModal.hidden = true;
});

/** Fecha modal com Escape */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') confirmModal.hidden = true;
});

/* ────────────────────────────────────────
   15. UTILITÁRIOS
──────────────────────────────────────── */

/**
 * Escapa caracteres HTML especiais para evitar XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ────────────────────────────────────────
   16. INICIALIZAÇÃO
──────────────────────────────────────── */

/**
 * Ponto de entrada: carrega dados salvos e renderiza a UI.
 * Chamado assim que o script é executado.
 */
function init() {
  loadState();
  renderTasks(); // já chama updateHUD e updateStats internamente
  taskInput.focus();

  console.log('%c⚔️ Daily Missions iniciado!', 'color:#00f5ff; font-size:14px; font-weight:bold;');
}

init();
