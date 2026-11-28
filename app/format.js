// Format angka dan tanggal untuk tampilan berbahasa Indonesia.

export function rupiah(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

export function rupiahShort(amount) {
  if (amount >= 1000000) {
    const jt = amount / 1000000;
    return 'Rp ' + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (amount >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return rupiah(amount);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function tanggal(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTHS[m - 1] + ' ' + y;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
