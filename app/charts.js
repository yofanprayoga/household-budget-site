// Grafik kecil tanpa pustaka: bilah horizontal dan donat SVG,
// dirender dari angka yang sama dengan tabel, supaya gambar dan angka selalu cocok.

import { rupiah } from './format.js';

export function barRow(label, value, max, color, note) {
  const width = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return '<div class="bar-row">'
    + '<div class="bar-label"><span>' + label + '</span><b>' + rupiah(value) + '</b></div>'
    + '<div class="bar-track"><div class="bar-fill" style="width:' + width.toFixed(1) + '%;background:' + color + '"></div></div>'
    + (note ? '<div class="budget-line"><span>' + note + '</span></div>' : '')
    + '</div>';
}

// Donat SVG: tiap irisan adalah satu kategori pengeluaran.
export function donut(parts) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  if (total <= 0) return '<p class="empty">Belum ada pengeluaran bulan ini.</p>';
  const size = 180;
  const radius = 70;
  const cx = size / 2;
  const cy = size / 2;
  let angle = -Math.PI / 2;
  let slices = '';
  for (const part of parts) {
    if (part.value <= 0) continue;
    const sweep = (part.value / total) * Math.PI * 2;
    const x1 = cx + radius * Math.cos(angle);
    const y1 = cy + radius * Math.sin(angle);
    const x2 = cx + radius * Math.cos(angle + sweep);
    const y2 = cy + radius * Math.sin(angle + sweep);
    const large = sweep > Math.PI ? 1 : 0;
    slices += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
      + ' A ' + radius + ' ' + radius + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1)
      + ' Z" fill="' + part.color + '"/>';
    angle += sweep;
  }
  const hole = '<circle cx="' + cx + '" cy="' + cy + '" r="42" fill="#fff"/>'
    + '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#123f30">Total</text>'
    + '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="#6b7a72">' + rupiah(total).replace('Rp ', 'Rp\u00a0') + '</text>';
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size
    + '" role="img" aria-label="Pembagian pengeluaran per kategori">' + slices + hole + '</svg>';
}

export function legend(parts) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  return '<ul class="donut-legend">' + parts.filter((p) => p.value > 0).map((part) => {
    const share = total > 0 ? Math.round((part.value / total) * 100) : 0;
    return '<li><span class="dot" style="background:' + part.color + '"></span>'
      + part.name + ' &middot; ' + share + '%<span class="amt">' + rupiah(part.value) + '</span></li>';
  }).join('') + '</ul>';
}
