/**
 * Companion – Example HITL (Human-in-the-Loop) agent
 * Flow: Alert → Enter Companion → Prioritised actions → One-click confirm → Agent runs → ATS updated
 */

const state = {
  pendingActions: [
    {
      id: 'act-1',
      priority: 'high',
      title: 'Schedule interview with Sarah Chen',
      detail: 'Candidate for Senior Engineer – suggest Tue 10:00 or Wed 14:00',
      agent: 'scheduling-agent',
    },
    {
      id: 'act-2',
      priority: 'medium',
      title: 'Send rejection email to Michael Torres',
      detail: 'After phone screen – use standard template',
      agent: 'outreach-agent',
    },
    {
      id: 'act-3',
      priority: 'high',
      title: 'Move Jake Wilson to "Offer extended"',
      detail: 'Offer accepted; update pipeline stage',
      agent: 'ats-sync-agent',
    },
  ],
  activityLog: [],
};

const elements = {
  alertBanner: document.getElementById('alert-banner'),
  pendingCount: document.getElementById('pending-count'),
  goToCompanion: document.getElementById('go-to-companion'),
  actionsList: document.getElementById('actions-list'),
  activityLog: document.getElementById('activity-log'),
};

function formatTime() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function logActivity(message, isSuccess = false) {
  const entry = { time: formatTime(), message, isSuccess };
  state.activityLog.unshift(entry);
  renderActivityLog();
}

function renderActivityLog() {
  if (!elements.activityLog) return;
  if (state.activityLog.length === 0) {
    elements.activityLog.innerHTML = '<li class="empty-state">No activity yet. Confirm an action to see updates here.</li>';
    return;
  }
  elements.activityLog.innerHTML = state.activityLog
    .map(
      (e) =>
        `<li><span class="activity-time">${e.time}</span><span class="activity-msg${e.isSuccess ? ' success' : ''}">${e.message}</span></li>`
    )
    .join('');
}

function updateAlertBanner() {
  const count = state.pendingActions.length;
  if (elements.pendingCount) elements.pendingCount.textContent = count;
  if (elements.alertBanner) {
    elements.alertBanner.classList.toggle('hidden', count === 0);
  }
}

function renderActions() {
  if (!elements.actionsList) return;
  if (state.pendingActions.length === 0) {
    elements.actionsList.innerHTML = '<li class="empty-state">No actions pending. All set!</li>';
    return;
  }
  elements.actionsList.innerHTML = state.pendingActions
    .map(
      (action) => `
      <li class="action-card" data-action-id="${action.id}">
        <span class="priority-badge ${action.priority}">${action.priority}</span>
        <div class="action-content">
          <p class="action-title">${escapeHtml(action.title)}</p>
          <p class="action-detail">${escapeHtml(action.detail)}</p>
          <p class="action-agent">Agent: ${escapeHtml(action.agent)}</p>
        </div>
        <button type="button" class="confirm-btn" data-action-id="${action.id}" aria-label="Confirm ${escapeHtml(action.title)}">Confirm</button>
      </li>
    `
    )
    .join('');

  elements.actionsList.querySelectorAll('.confirm-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleConfirm(btn.dataset.actionId));
  });
}

function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

async function handleConfirm(actionId) {
  const action = state.pendingActions.find((a) => a.id === actionId);
  if (!action) return;

  const card = elements.actionsList.querySelector(`[data-action-id="${actionId}"]`);
  if (card) card.classList.add('confirming');

  logActivity(`Confirming: ${action.title}`, false);

  // Simulate: Companion runs the correct agent
  await delay(800);
  logActivity(`Agent "${action.agent}" executed successfully.`, true);

  // Simulate: ATS updated with action taken
  await delay(600);
  logActivity(`ATS updated with action: ${action.title}`, true);

  state.pendingActions = state.pendingActions.filter((a) => a.id !== actionId);
  if (card) card.classList.remove('confirming');
  renderActions();
  updateAlertBanner();
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function init() {
  updateAlertBanner();
  renderActions();
  renderActivityLog();
  logActivity('Companion loaded. You have actions awaiting confirmation.', false);
}

init();
