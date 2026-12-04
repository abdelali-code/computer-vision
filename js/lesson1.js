// Lesson 1 demos: sampling, pixel grid, bit depth, RGB, size calculator, quiz.
{
const $ = id => document.getElementById(id);
const clamp = v => Math.max(0, Math.min(255, Math.round(v)));

// The procedural "world": u (x) and v (y, downward) in [0, 1] -> [R, G, B]
function scene(u, v) {
  let r = 110 + 90 * v, g = 165 + 65 * v, b = 240;
  if (Math.hypot(u - .72, v - .27) < .13) { r = 255; g = 205; b = 60; }
  if (v > .6 + .07 * Math.sin(u * 6.3 + 1)) { r = 80; g = 160; b = 75; }
  if (u > .17 && u < .39 && v > .5 && v < .74) { r = 232; g = 226; b = 214; }
  if (v <= .5 && v > .35 && Math.abs(u - .28) < (v - .35) / .15 * .14) { r = 200; g = 55; b = 48; }
  if (u > .25 && u < .31 && v > .63 && v < .74) { r = 110; g = 70; b = 40; }
  if (v > .8 + .05 * Math.sin(u * 9 + 3)) { r = 40; g = 105; b = 55; }
  return [r, g, b];
}
const luma = ([r, g, b]) => clamp(.299 * r + .587 * g + .114 * b);
function paint(cv, N, f) {
  cv.width = N; cv.height = N;
  const x = cv.getContext('2d'), d = x.createImageData(N, N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const p = f((i + .5) / N, (j + .5) / N), k = (j * N + i) * 4;
    d.data[k] = p[0]; d.data[k + 1] = p[1]; d.data[k + 2] = p[2]; d.data[k + 3] = 255;
  }
  x.putImageData(d, 0, 0);
}

// Sampling
paint($('world'), 256, scene);
const res = () => {
  const N = +$('res').value;
  $('resv').textContent = N + ' × ' + N;
  $('sampcap').textContent = N + ' × ' + N + ' = ' + (N * N).toLocaleString('en') + ' pixels';
  paint($('samp'), N, scene);
};
$('res').addEventListener('input', res); res();

// 10 x 10 grey grid
const G = [];
for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) G.push(luma(scene((c + .5) / 10, (r + .5) / 10)));
$('grid').innerHTML = G.map((v, k) => `<button data-k="${k}" aria-label="row ${k / 10 | 0} column ${k % 10} value ${v}" style="background:rgb(${v},${v},${v});color:${v > 140 ? '#111' : '#f2f2f2'}">${v}</button>`).join('');
$('grid').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  $('grid').querySelectorAll('.sel').forEach(b => b.classList.remove('sel')); t.classList.add('sel');
  const k = +t.dataset.k, r = k / 10 | 0, c = k % 10;
  $('readout').innerHTML = `img[${r}, ${c}] = ${G[k]}<br>row ${r}, column ${c} &nbsp;→&nbsp; (x, y) = (${c}, ${r})`;
});

// Bit depth
const bd = () => {
  const b = +$('bd').value, L = 2 ** b, q = v => Math.round(Math.round(v / 255 * (L - 1)) * 255 / (L - 1));
  $('bdv').textContent = b + ' → ' + L + ' levels';
  paint($('bdimg'), 120, (u, v) => { const y = q(luma(scene(u, v))); return [y, y, y]; });
  const s = $('bdstrip'); s.width = 256; s.height = 1;
  const x = s.getContext('2d'), d = x.createImageData(256, 1);
  for (let i = 0; i < 256; i++) { const y = q(i); d.data.set([y, y, y, 255], i * 4); }
  x.putImageData(d, 0, 0);
  const lv = [...Array(L)].map((_, i) => Math.round(i * 255 / (L - 1)));
  $('bdlv').textContent = L <= 16 ? 'Allowed values: ' + lv.join(', ')
    : 'Allowed values: 0, ' + lv[1] + ', ' + lv[2] + ', … ' + lv[L - 1] + ' (step of about ' + (255 / (L - 1)).toFixed(1) + ')';
};
$('bd').addEventListener('input', bd); bd();

// RGB mixer and channels
const mix = () => {
  const r = +$('mr').value, g = +$('mg').value, b = +$('mb').value;
  $('mrv').textContent = r; $('mgv').textContent = g; $('mbv').textContent = b;
  $('sw').style.background = `rgb(${r},${g},${b})`;
};
['mr', 'mg', 'mb'].forEach(i => $(i).addEventListener('input', mix)); mix();
const P = [['Red', 255, 0, 0], ['Yellow', 255, 255, 0], ['Cyan', 0, 255, 255], ['Orange', 255, 140, 0], ['Grey', 128, 128, 128], ['White', 255, 255, 255], ['Black', 0, 0, 0]];
$('pre').innerHTML = P.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join('');
$('pre').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const p = P[+t.dataset.i]; $('mr').value = p[1]; $('mg').value = p[2]; $('mb').value = p[3]; mix();
});
paint($('c0'), 64, scene);
[1, 2, 3].forEach(n => paint($('c' + n), 64, (u, v) => { const y = scene(u, v)[n - 1]; return [y, y, y]; }));

// Size calculator
const fmt = n => n.toLocaleString('en');
const sz = () => {
  const H = Math.max(1, +$('h').value || 1), W = Math.max(1, +$('w').value || 1), C = +$('c').value, B = +$('bt').value, V = H * W * C, by = V * B / 8;
  $('sz').textContent = by >= 1e6 ? (by / 1e6).toFixed(2) + ' MB' : by >= 1e3 ? (by / 1e3).toFixed(1) + ' kB' : by + ' bytes';
  $('szd').textContent = `shape (${H}, ${W}${C > 1 ? ', ' + C : ''}) → ${fmt(H)} × ${fmt(W)} × ${C} = ${fmt(V)} values × ${B / 8} byte = ${fmt(by)} bytes`;
};
['h', 'w', 'c', 'bt'].forEach(i => $(i).addEventListener('input', sz));
const S = [['Full HD', 1080, 1920, 3], ['Phone photo', 3024, 4032, 3], ['MNIST digit', 28, 28, 1], ['CIFAR-10', 32, 32, 3]];
$('szpre').innerHTML = S.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join('');
$('szpre').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const p = S[+t.dataset.i]; $('h').value = p[1]; $('w').value = p[2]; $('c').value = p[3]; $('bt').value = 8; sz();
});
sz();

// Copy buttons
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($(b.dataset.copy).textContent); b.textContent = 'Copied'; }
  catch (e) { b.textContent = 'Select and copy'; }
  setTimeout(() => b.textContent = 'Copy', 1500);
}));

// Quiz
const Q = [
  ['A grey image is 640 pixels wide and 480 tall. What is its NumPy shape?', ['(640, 480)', '(480, 640)', '(480, 640, 3)'], 1, 'NumPy puts height (rows) first: (H, W). No third axis because grey has one channel.'],
  ['What values can an 8-bit pixel take?', ['0 to 100', '0 to 255', '0 to 256', '−128 to 127'], 1, '8 bits give 2⁸ = 256 values, numbered 0 to 255.'],
  ['img[2, 3] is the pixel at which (x, y)?', ['(2, 3)', '(3, 2)', '(1, 2)'], 1, 'Row 2 is y = 2, column 3 is x = 3, so (x, y) = (3, 2).'],
  ['Which colour is RGB (255, 255, 0)?', ['Yellow', 'Cyan', 'White', 'Magenta'], 0, 'Full red light plus full green light, no blue, makes yellow.'],
  ['How many grey levels does a 3-bit image have?', ['3', '6', '8', '9'], 2, '2³ = 8 levels.'],
  ['How many bytes does a 100 × 200 RGB 8-bit image take (uncompressed)?', ['20,000', '60,000', '600,000'], 1, '100 × 200 × 3 = 60,000 values, 1 byte each.'],
  ['In a grey image, a pixel is 0. What colour is it?', ['White', 'Black', 'Middle grey'], 1, '0 means no light: black. 255 is white.']
];
let score = 0, done = 0;
$('qz').innerHTML = Q.map((q, i) => `<div class="q"><p>${i + 1}. ${q[0]}</p><div class="opts" data-q="${i}">${q[1].map((o, j) => `<button data-j="${j}">${o}</button>`).join('')}</div><div class="fb" id="fb${i}"></div></div>`).join('');
$('qz').addEventListener('click', e => {
  const t = e.target.closest('button'), box = t && t.parentElement;
  if (!t || box.dataset.done) return;
  const i = +box.dataset.q, j = +t.dataset.j, ok = j === Q[i][2];
  box.dataset.done = 1; done++; if (ok) score++;
  t.classList.add(ok ? 'ok' : 'no'); box.children[Q[i][2]].classList.add('ok');
  $('fb' + i).textContent = (ok ? 'Correct. ' : 'Not quite. ') + Q[i][3];
  $('score').textContent = `Score: ${score} / ${done}` + (done === Q.length ? ' · reload the page to try again' : '');
});
}
