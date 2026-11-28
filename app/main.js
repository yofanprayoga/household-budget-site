// Rumah Tangga Seimbang — pengatur situs.
// Satu state untuk seluruh situs: dimuat dari data awal (data.js), disimpan ke
// localStorage setiap kali berubah, dan dirender ulang lewat hash router.
// Tidak ada permintaan jaringan: semua yang ditampilkan berasal dari file ini.

import { HOUSEHOLD, INCOME_SOURCES, CATEGORIES, GOALS, MONTHLY_HISTORY, TRANSACTIONS } from './data.js';
import { renderDashboard, renderIncome, renderExpenses, renderBudget, renderSavings, renderTransactions } from './views.js';

const STORAGE_KEY = 'rumah-tangga-seimbang-v1';

function freshState() {
  return {
    income: INCOME_SOURCES.map((s) => ({ ...s })),
    categories: CATEGORIES.map((c) => ({ ...c })),
    goals: GOALS.map((g) => ({ ...g })),
    history: MONTHLY_HISTORY.map((h) => ({ ...h })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const base = freshState();
    return {
      income: Array.isArray(saved.income) ? saved.income : base.income,
      categories: Array.isArray(saved.categories) ? saved.categories : base.categories,
      goals: Array.isArray(saved.goals) ? saved.goals : base.goals,
      history: base.history,
      transactions: Array.isArray(saved.transactions) ? saved.transactions : base.transactions,
    };
  } catch {
    return freshState();
  }
}

const db = {
  state: loadState(),
  save() {
    try {
      const { income, categories, goals, transactions } = this.state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ income, categories, goals, transactions }));
    } catch {
      // Penyimpanan penuh atau diblokir: situs tetap jalan dari memori.
    }
  },
  categoryById(id) {
    return this.state.categories.find((c) => c.id === id) || null;
  },
  totalIncome() {
    return this.state.transactions.filter((t) => t.type === 'in')
      .reduce((sum, t) => sum + t.amount, 0);
  },
  totalSpent() {
    return this.state.transactions.filter((t) => t.type === 'out')
      .reduce((sum, t) => sum + t.amount, 0);
  },
  spentByCategory(id) {
    return this.state.transactions
      .filter((t) => t.type === 'out' && t.category === id)
      .reduce((sum, t) => sum + t.amount, 0);
  },
  overBudgetCategories() {
    return this.state.categories.filter((c) => this.spentByCategory(c.id) > c.budget);
  },
  categoryParts() {
    return this.state.categories
      .map((c) => {
        const value = this.spentByCategory(c.id);
        const count = this.state.transactions.filter((t) => t.type === 'out' && t.category === c.id).length;
        return { id: c.id, name: c.name, color: c.color, value, count };
      })
      .sort((a, b) => b.value - a.value);
  },
  sortedTransactions() {
    return [...this.state.transactions].sort((a, b) =>
      b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  },
};

function nextId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return now.getFullYear() + '-' + month + '-' + day;
}

const ROUTES = {
  '': renderDashboard,
  pemasukan: renderIncome,
  pengeluaran: renderExpenses,
  anggaran: renderBudget,
  tabungan: renderSavings,
  transaksi: renderTransactions,
};

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path, queryString] = raw.split('?');
  return { route: path.split('/')[0], query: new URLSearchParams(queryString || '') };
}

function render() {
  const { route, query } = parseHash();
  const view = document.getElementById('view');
  const renderPage = ROUTES[route] || renderDashboard;
  view.innerHTML = renderPage(db, query);
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });
  document.title = 'Rumah Tangga Seimbang — ' + HOUSEHOLD.name + ' · ' + HOUSEHOLD.month;
  window.scrollTo(0, 0);
}

function handleForm(form) {
  const kind = form.dataset.form;
  const data = new FormData(form);
  if (kind === 'transaction') {
    const amount = Number(data.get('amount'));
    const type = data.get('type');
    if (!data.get('desc') || !(amount > 0)) return;
    db.state.transactions.push({
      id: nextId('u'),
      date: data.get('date') || todayIso(),
      desc: String(data.get('desc')).trim(),
      category: type === 'out' ? String(data.get('category')) : null,
      type,
      amount: Math.round(amount),
    });
  } else if (kind === 'income') {
    const amount = Number(data.get('amount'));
    if (!data.get('name') || !(amount > 0)) return;
    const name = String(data.get('name')).trim();
    db.state.income.push({ id: nextId('i'), name, note: String(data.get('note') || '').trim(), amount: Math.round(amount) });
    db.state.transactions.push({
      id: nextId('u'), date: todayIso(), desc: name, category: null, type: 'in', amount: Math.round(amount),
    });
  } else if (kind === 'budget') {
    const amount = Number(data.get('amount'));
    const cat = db.categoryById(String(data.get('category')));
    if (cat && amount >= 0) cat.budget = Math.round(amount);
  } else if (kind === 'goal') {
    const amount = Number(data.get('amount'));
    const goal = db.state.goals.find((g) => g.id === String(data.get('goal')));
    if (goal && amount > 0) goal.saved = Math.min(goal.target, goal.saved + Math.round(amount));
  } else if (kind === 'new-goal') {
    const target = Number(data.get('target'));
    if (!data.get('name') || !(target > 0)) return;
    db.state.goals.push({
      id: nextId('g'),
      name: String(data.get('name')).trim(),
      note: String(data.get('note') || '').trim(),
      target: Math.round(target),
      saved: 0,
    });
  }
  db.save();
  render();
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form instanceof HTMLFormElement && form.dataset.form) {
    event.preventDefault();
    handleForm(form);
  }
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-delete]');
  if (!button) return;
  const id = button.dataset.delete;
  db.state.transactions = db.state.transactions.filter((t) => t.id !== id);
  db.save();
  render();
});

document.addEventListener('change', (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) return;
  if (!input.dataset.filter) return;
  const { route, query } = parseHash();
  query.set(input.dataset.filter, input.value);
  if (input.dataset.filter === 'q' && !input.value) query.delete('q');
  location.hash = '#/' + route + (query.toString() ? '?' + query.toString() : '');
});

document.addEventListener('input', (event) => {
  const input = event.target;
  if (input instanceof HTMLInputElement && input.dataset.filter === 'q') {
    const { route, query } = parseHash();
    if (input.value) query.set('q', input.value);
    else query.delete('q');
    history.replaceState(null, '', '#/' + route + (query.toString() ? '?' + query.toString() : ''));
    render();
  }
});

window.addEventListener('hashchange', render);
render();
