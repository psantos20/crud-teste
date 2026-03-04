// ===== CRUD DATA LAYER =====
const DB_KEY = 'crud_data';

function getAll() {
  return JSON.parse(localStorage.getItem(DB_KEY) || '[]');
}
function saveAll(data) {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
}
function getById(id) {
  return getAll().find(r => r.id === id);
}
function create(record) {
  const data = getAll();
  record.id = 'R' + Date.now().toString(36).toUpperCase();
  record.createdAt = new Date().toISOString();
  data.push(record);
  saveAll(data);
  return record;
}
function update(id, updated) {
  const data = getAll().map(r => r.id === id ? { ...r, ...updated, updatedAt: new Date().toISOString() } : r);
  saveAll(data);
}
function remove(id) {
  saveAll(getAll().filter(r => r.id !== id));
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

// ===== QUERY PARAMS =====
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ===== ACTIVE NAV =====
document.querySelectorAll('.nav-item').forEach(a => {
  if (a.href.split('/').pop() === location.pathname.split('/').pop()) {
    a.classList.add('active');
  } else {
    a.classList.remove('active');
  }
});