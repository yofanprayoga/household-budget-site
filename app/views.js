// Halaman-halaman situs: tiap fungsi mengembalikan HTML satu halaman,
// dihitung dari data yang sama sehingga angka di kartu, grafik, dan tabel cocok.

import { rupiah, rupiahShort, pct, tanggal, escapeHtml } from './format.js';
import { barRow, donut, legend } from './charts.js';

function pageHead(tag, title, intro) {
  return '<div class="page-head"><span class="month-tag">' + tag + '</span><h1>'
    + title + '</h1><p>' + intro + '</p></div>';
}

function statCard(label, value, note, tone) {
  return '<div class="card stat"><div class="label">' + label + '</div>'
    + '<div class="value' + (tone ? ' ' + tone : '') + '">' + value + '</div>'
    + '<div class="note">' + note + '</div></div>';
}

function transactionRows(list, db, showType) {
  return list.map((t) => {
    const cat = t.category ? db.categoryById(t.category) : null;
    return '<tr><td>' + tanggal(t.date) + '</td><td>' + escapeHtml(t.desc) + '</td>'
      + '<td>' + (cat ? '<span class="cat">' + cat.name + '</span>' : '<span class="cat">Pemasukan</span>') + '</td>'
      + (showType ? '<td>' + (t.type === 'in' ? 'Masuk' : 'Keluar') + '</td>' : '')
      + '<td class="num ' + (t.type === 'in' ? 'pos' : 'neg') + '">'
      + (t.type === 'in' ? '+' : '&minus;') + ' ' + rupiah(t.amount) + '</td>'
      + '<td class="num"><button class="ghost small" data-delete="' + t.id + '" type="button">Hapus</button></td></tr>';
  }).join('');
}

function addTransactionForm(db, presetType) {
  const options = db.state.categories.map((c) =>
    '<option value="' + c.id + '">' + c.name + '</option>').join('');
  return '<form class="add-form" data-form="transaction">'
    + '<div class="form-row">'
    + '<div><label for="f-desc">Keterangan</label><input id="f-desc" name="desc" required maxlength="80" placeholder="cth. Belanja mingguan di pasar"></div>'
    + '<div><label for="f-amount">Jumlah (Rp)</label><input id="f-amount" name="amount" type="number" min="1000" step="500" required placeholder="150000"></div>'
    + '</div><div class="form-row">'
    + '<div><label for="f-date">Tanggal</label><input id="f-date" name="date" type="date" value="2026-11-28" required></div>'
    + '<div><label for="f-type">Jenis</label><select id="f-type" name="type">'
    + '<option value="out"' + (presetType === 'out' ? ' selected' : '') + '>Pengeluaran</option>'
    + '<option value="in"' + (presetType === 'in' ? ' selected' : '') + '>Pemasukan</option>'
    + '</select></div></div>'
    + '<div><label for="f-cat">Kategori (untuk pengeluaran)</label><select id="f-cat" name="category">' + options + '</select></div>'
    + '<div><button type="submit">Tambah transaksi</button></div>'
    + '<p class="form-note">Transaksi baru langsung mengubah ringkasan, grafik, dan anggaran di semua halaman.</p>'
    + '</form>';
}

export function renderDashboard(db) {
  const income = db.totalIncome();
  const spent = db.totalSpent();
  const balance = income - spent;
  const rate = pct(balance, income);
  const over = db.overBudgetCategories();
  const recent = db.sortedTransactions().slice(0, 6);
  const parts = db.categoryParts();
  const history = db.state.history;

  const trendMax = Math.max(...history.map((h) => Math.max(h.income, h.spent)));
  const trend = history.map((h) => {
    const inH = Math.round((h.income / trendMax) * 110);
    const outH = Math.round((h.spent / trendMax) * 110);
    return '<div class="trend-col"><span class="t-value">' + rupiahShort(h.income) + '</span>'
      + '<div class="t-bar" style="height:' + inH + 'px"></div>'
      + '<div class="t-bar out" style="height:' + outH + 'px"></div>'
      + '<span class="t-month">' + h.month + '</span></div>';
  }).join('');

  const callout = over.length === 0
    ? '<div class="callout good"><strong>Kabar baik:</strong> semua kategori masih dalam anggaran bulan ini.</div>'
    : '<div class="callout warn"><strong>Perhatian:</strong> ' + over.map((c) => c.name).join(' dan ')
      + ' sudah melewati anggaran. Lihat <a href="#/anggaran">halaman Anggaran</a> untuk menyesuaikannya.</div>';

  return pageHead('November 2026', 'Dashboard Keluarga Prasetyo',
    'Ringkasan uang keluarga bulan ini: berapa yang masuk, ke mana perginya, dan berapa yang tersisa untuk ditabung.')
    + '<div class="grid cols-4">'
    + statCard('Pemasukan', rupiah(income), 'Dari ' + db.state.income.length + ' sumber pemasukan', 'good')
    + statCard('Pengeluaran', rupiah(spent), 'Dari ' + db.state.transactions.filter((t) => t.type === 'out').length + ' transaksi', 'warn')
    + statCard('Sisa bulan ini', rupiah(balance), 'Tingkat tabungan ' + rate + '% dari pemasukan')
    + statCard('Kategori lewat anggaran', String(over.length) + ' dari ' + db.state.categories.length, over.length ? over.map((c) => c.name).join(', ') : 'Tidak ada')
    + '</div>'
    + '<div class="grid cols-2" style="margin-top:16px">'
    + '<section class="card"><h2>Ke mana uang pergi</h2><p class="sub">Pembagian pengeluaran November 2026 per kategori.</p>'
    + '<div class="donut-wrap">' + donut(parts) + legend(parts) + '</div></section>'
    + '<section class="card"><h2>Tren lima bulan terakhir</h2><p class="sub">Pemasukan (hijau) dan pengeluaran (kuning) Juli–November 2026.</p>'
    + '<div class="trend">' + trend + '</div>'
    + '<div class="trend-key"><span><span class="dot" style="background:#1d5c46"></span>Pemasukan</span><span><span class="dot" style="background:#d9a441"></span>Pengeluaran</span></div></section>'
    + '</div>'
    + '<div style="margin-top:16px">' + callout + '</div>'
    + '<div class="grid cols-2" style="margin-top:16px">'
    + '<section class="card"><h2>Transaksi terbaru</h2><p class="sub">Enam transaksi terakhir bulan ini.</p>'
    + '<table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>'
    + recent.map((t) => '<tr><td>' + tanggal(t.date) + '</td><td>' + escapeHtml(t.desc) + '</td>'
      + '<td class="num ' + (t.type === 'in' ? 'pos' : 'neg') + '">' + (t.type === 'in' ? '+' : '&minus;') + ' ' + rupiah(t.amount) + '</td></tr>').join('')
    + '</tbody></table><p style="margin:12px 0 0"><a href="#/transaksi">Lihat semua transaksi &rarr;</a></p></section>'
    + '<section class="card"><h2>Tabungan keluarga</h2><p class="sub">Empat target yang sedang dikejar.</p>'
    + db.state.goals.map((g) => {
      const p = pct(g.saved, g.target);
      return '<div class="bar-row"><div class="bar-label"><span>' + g.name + '</span><b>' + p + '%</b></div>'
        + '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, p) + '%"></div></div>'
        + '<div class="budget-line"><span>' + rupiah(g.saved) + ' dari ' + rupiah(g.target) + '</span><span>Sisa ' + rupiah(g.target - g.saved) + '</span></div></div>';
    }).join('')
    + '<p style="margin:12px 0 0"><a href="#/tabungan">Kelola tabungan &rarr;</a></p></section>'
    + '</div>';
}

export function renderIncome(db) {
  const total = db.totalIncome();
  return pageHead('November 2026', 'Pemasukan',
    'Semua uang yang masuk ke keluarga bulan ini, dari gaji sampai bunga tabungan.')
    + '<div class="grid cols-2">'
    + '<section class="card"><h2>Sumber pemasukan</h2><p class="sub">Total ' + rupiah(total) + ' dari ' + db.state.income.length + ' sumber.</p>'
    + '<table><thead><tr><th>Sumber</th><th class="num">Jumlah</th></tr></thead><tbody>'
    + db.state.income.map((s) => '<tr><td><strong>' + escapeHtml(s.name) + '</strong><br><span style="color:var(--muted);font-size:0.85rem">' + escapeHtml(s.note) + '</span></td><td class="num pos">' + rupiah(s.amount) + '</td></tr>').join('')
    + '<tr class="total"><td>Total pemasukan</td><td class="num">' + rupiah(total) + '</td></tr>'
    + '</tbody></table></section>'
    + '<section class="card"><h2>Tambah pemasukan</h2><p class="sub">Catat uang masuk baru — gaji, usaha, atau penghasilan lain.</p>'
    + '<form class="add-form" data-form="income">'
    + '<div><label for="i-name">Sumber pemasukan</label><input id="i-name" name="name" required maxlength="80" placeholder="cth. THR / bonus proyek"></div>'
    + '<div class="form-row"><div><label for="i-amount">Jumlah (Rp)</label><input id="i-amount" name="amount" type="number" min="1000" step="500" required placeholder="500000"></div>'
    + '<div><label for="i-note">Catatan</label><input id="i-note" name="note" maxlength="80" placeholder="cth. Diterima tanggal 28"></div></div>'
    + '<div><button type="submit">Tambah pemasukan</button></div>'
    + '<p class="form-note">Pemasukan baru langsung menaikkan total di dashboard dan sisa bulan ini.</p></form></section>'
    + '</div>'
    + '<section class="card" style="margin-top:16px"><h2>Riwayat pemasukan bulan ini</h2>'
    + '<table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>'
    + transactionRows(db.sortedTransactions().filter((t) => t.type === 'in'), db, false)
    + '</tbody></table></section>';
}

export function renderExpenses(db) {
  const parts = db.categoryParts();
  const maxSpent = Math.max(...parts.map((p) => p.value), 1);
  const cards = parts.map((p) => {
    const cat = db.categoryById(p.id);
    return '<div class="card"><h3>' + p.name + '</h3>'
      + '<div class="value" style="font-size:1.35rem;font-weight:800;color:var(--green-deep)">' + rupiah(p.value) + '</div>'
      + '<p class="sub">' + p.count + ' transaksi &middot; ' + pct(p.value, db.totalSpent()) + '% dari total pengeluaran</p>'
      + barRow('Terhadap kategori terbesar', p.value, maxSpent, p.color, '')
      + '<p style="margin:10px 0 0"><a href="#/anggaran">Lihat anggarannya &rarr;</a></p></div>';
  }).join('');
  return pageHead('November 2026', 'Pengeluaran per Kategori',
    'Sembilan kategori pengeluaran keluarga, diurutkan dari yang terbesar, lengkap dengan jumlah transaksi dan bagiannya dari total.')
    + '<div class="grid cols-3">' + cards + '</div>'
    + '<section class="card" style="margin-top:16px"><h2>Tambah pengeluaran</h2><p class="sub">Catat belanja baru ke kategori yang sesuai.</p>'
    + addTransactionForm(db, 'out') + '</section>';
}

export function renderBudget(db) {
  const rows = db.state.categories.map((cat) => {
    const spent = db.spentByCategory(cat.id);
    const p = pct(spent, cat.budget);
    const over = spent > cat.budget;
    const remaining = cat.budget - spent;
    const status = over
      ? '<span class="over">Lewat ' + rupiah(-remaining) + ' (' + p + '%)</span>'
      : '<span class="under">Sisa ' + rupiah(remaining) + ' (' + p + '% terpakai)</span>';
    return '<section class="card"><h3>' + cat.name + '</h3>'
      + '<div class="bar-row"><div class="bar-label"><span>Terpakai ' + rupiah(spent) + '</span><b>' + p + '%</b></div>'
      + '<div class="bar-track"><div class="bar-fill' + (over ? ' over' : '') + '" style="width:' + Math.min(100, p) + '%"></div></div>'
      + '<div class="budget-line"><span>Anggaran ' + rupiah(cat.budget) + '</span>' + status + '</div></div>'
      + '<form class="add-form" data-form="budget" style="margin-top:12px"><div class="form-row">'
      + '<div><label for="b-' + cat.id + '">Ubah anggaran (Rp)</label><input id="b-' + cat.id + '" name="amount" type="number" min="0" step="50000" value="' + cat.budget + '" required></div>'
      + '<div><label>&nbsp;</label><input type="hidden" name="category" value="' + cat.id + '"><button type="submit">Simpan anggaran</button></div>'
      + '</div></form></section>';
  }).join('');

  const totalBudget = db.state.categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = db.totalSpent();
  return pageHead('November 2026', 'Anggaran vs Realisasi',
    'Tiap kategori punya batas belanja bulanan. Bilah hijau berarti masih aman, bilah merah berarti sudah lewat — ubah anggarannya langsung dari kartu ini.')
    + '<div class="callout ' + (totalSpent > totalBudget ? 'warn' : 'good') + '"><strong>Total anggaran ' + rupiah(totalBudget)
    + ' &middot; terpakai ' + rupiah(totalSpent) + ' (' + pct(totalSpent, totalBudget) + '%).</strong> '
    + (totalSpent > totalBudget
      ? 'Keluarga memakai lebih dari rencana bulan ini — kurangi kategori yang lewat atau naikkan anggarannya.'
      : 'Keluarga masih di bawah total rencana bulan ini.') + '</div>'
    + '<div class="grid cols-2" style="margin-top:16px">' + rows + '</div>';
}

export function renderSavings(db) {
  const totalSaved = db.state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = db.state.goals.reduce((s, g) => s + g.target, 0);
  const cards = db.state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return '<section class="card"><h3>' + g.name + '</h3><p class="sub">' + g.note + '</p>'
      + '<div class="value" style="font-size:1.35rem;font-weight:800;color:var(--green-deep)">' + rupiah(g.saved) + '</div>'
      + '<p class="goal-progress">dari target ' + rupiah(g.target) + ' &middot; ' + p + '% tercapai &middot; sisa ' + rupiah(g.target - g.saved) + '</p>'
      + '<div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, p) + '%"></div></div>'
      + '<div class="goal-actions"><form data-form="goal" style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<input type="hidden" name="goal" value="' + g.id + '">'
      + '<input name="amount" type="number" min="1000" step="1000" value="100000" required style="width:150px" aria-label="Jumlah setoran">'
      + '<button type="submit" class="small">+ Setor ke target ini</button></form></div></section>';
  }).join('');
  return pageHead('Tabungan & Target', 'Tabungan Keluarga',
    'Empat target jangka panjang keluarga. Setor kapan saja — progresnya langsung berubah di sini dan di dashboard.')
    + '<div class="callout neutral"><strong>Total terkumpul ' + rupiah(totalSaved) + ' dari ' + rupiah(totalTarget)
    + ' (' + pct(totalSaved, totalTarget) + '%).</strong> Target terdekat: Liburan Keluarga, kurang ' + rupiah(12000000 - 7800000) + ' lagi.</div>'
    + '<div class="grid cols-2" style="margin-top:16px">' + cards + '</div>'
    + '<section class="card" style="margin-top:16px"><h2>Buat target baru</h2><p class="sub">Punya rencana lain? Tambahkan target tabungan sendiri.</p>'
    + '<form class="add-form" data-form="new-goal"><div class="form-row">'
    + '<div><label for="g-name">Nama target</label><input id="g-name" name="name" required maxlength="60" placeholder="cth. Renovasi dapur"></div>'
    + '<div><label for="g-target">Target (Rp)</label><input id="g-target" name="target" type="number" min="10000" step="10000" required placeholder="5000000"></div></div>'
    + '<div><label for="g-note">Catatan</label><input id="g-note" name="note" maxlength="120" placeholder="cth. Mulai ditabung Januari 2027"></div>'
    + '<div><button type="submit">Buat target</button></div></form></section>';
}

export function renderTransactions(db, query) {
  const q = (query.get('q') || '').toLowerCase();
  const type = query.get('type') || 'all';
  const cat = query.get('cat') || 'all';
  let list = db.sortedTransactions();
  if (type !== 'all') list = list.filter((t) => t.type === type);
  if (cat !== 'all') list = list.filter((t) => t.category === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));

  const inSum = list.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const outSum = list.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  const catOptions = '<option value="all">Semua kategori</option>' + db.state.categories.map((c) =>
    '<option value="' + c.id + '"' + (cat === c.id ? ' selected' : '') + '>' + c.name + '</option>').join('');

  return pageHead('November 2026', 'Semua Transaksi',
    'Buku kas lengkap bulan ini: ' + db.state.transactions.length + ' transaksi. Saring berdasarkan jenis, kategori, atau kata kunci.')
    + '<section class="card"><div class="toolbar">'
    + '<div class="field"><label for="flt-q">Cari keterangan</label><input id="flt-q" data-filter="q" type="search" value="' + escapeHtml(query.get('q') || '') + '" placeholder="cth. pasar, bensin, SPP"></div>'
    + '<div class="field"><label for="flt-type">Jenis</label><select id="flt-type" data-filter="type">'
    + '<option value="all"' + (type === 'all' ? ' selected' : '') + '>Masuk &amp; keluar</option>'
    + '<option value="in"' + (type === 'in' ? ' selected' : '') + '>Pemasukan saja</option>'
    + '<option value="out"' + (type === 'out' ? ' selected' : '') + '>Pengeluaran saja</option></select></div>'
    + '<div class="field"><label for="flt-cat">Kategori</label><select id="flt-cat" data-filter="cat">' + catOptions + '</select></div>'
    + '</div>'
    + '<p class="sub">Menampilkan <strong>' + list.length + ' transaksi</strong> &middot; masuk ' + rupiah(inSum) + ' &middot; keluar ' + rupiah(outSum) + ' &middot; selisih ' + rupiah(inSum - outSum) + '.</p>'
    + (list.length === 0
      ? '<p class="empty">Tidak ada transaksi yang cocok dengan saringan ini.</p>'
      : '<table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="hide-mobile">Jenis</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>'
        + transactionRows(list, db, true) + '</tbody></table>')
    + '</section>'
    + '<section class="card" style="margin-top:16px"><h2>Tambah transaksi</h2>' + addTransactionForm(db, 'out') + '</section>';
}
