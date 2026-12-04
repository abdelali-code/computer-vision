// LeetCode tracker: renders every <section data-leetcode-lesson="N"> from data/leetcode.js,
// remembers ticks in this browser (localStorage) and exports an updated data/leetcode.js to commit.
{
  const KEY = 'cvreview.leetcode.v1';
  const DATA = Array.isArray(window.LEETCODE) ? window.LEETCODE : [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  let local = {};
  try { local = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { local = {}; }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(local)); } catch (e) {} };

  // A tick in this browser wins over the committed file; otherwise the file decides.
  const state = p => local[p.id] ?? { solved: !!p.solved, solvedOn: p.solvedOn || null };

  const card = p => {
    const s = state(p), cls = { Easy: 'e', Medium: 'm', Hard: 'h' }[p.difficulty] || '';
    return `<li class="${s.solved ? 'done' : ''}">
      <a class="t" href="https://leetcode.com/problems/${esc(p.slug)}/" target="_blank" rel="noopener">${esc(p.id)}. ${esc(p.title)}</a>
      <div class="meta"><span class="${cls}">${esc(p.difficulty)}</span><span>${esc(p.concept)}</span></div>
      <p>${esc(p.why)}</p>
      <p class="hint">Hint: ${esc(p.hint)}</p>
      <div class="foot">
        <label class="chk"><input type="checkbox" data-id="${esc(p.id)}" ${s.solved ? 'checked' : ''}>Solved</label>
        ${s.solved && s.solvedOn ? `<span class="when">on ${esc(s.solvedOn)}</span>` : ''}
        ${p.solution ? `<a href="${esc(p.solution)}" target="_blank" rel="noopener">My solution</a>` : ''}
      </div></li>`;
  };

  const render = sec => {
    const lesson = +sec.dataset.leetcodeLesson, filter = sec.dataset.filter || 'all';
    const all = DATA.filter(p => p.lesson === lesson);
    const done = all.filter(p => state(p).solved).length;
    const shown = all.filter(p => filter === 'all' || (filter === 'done') === state(p).solved);
    sec.querySelector('.fill').style.width = all.length ? (done / all.length * 100) + '%' : '0';
    sec.querySelector('.txt').textContent = `${done} of ${all.length} solved`;
    sec.querySelectorAll('.filt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filter));
    sec.querySelector('.lc').innerHTML = shown.length ? shown.map(card).join('')
      : `<li class="empty">${filter === 'done' ? 'Nothing solved yet. Start with the first one!' : 'All solved. Well done.'}</li>`;
  };

  const exportText = () => {
    const out = DATA.map(p => ({ ...p, ...state(p) }));
    return '// LeetCode problems linked to each lesson.\n'
      + '// Your progress lives here: set solved: true and solvedOn: "YYYY-MM-DD",\n'
      + '// or tick the box on the site and use "Export progress" to regenerate this file.\n'
      + '// solution: optional path to your own code, e.g. "solutions/0867-transpose-matrix.java"\n'
      + 'window.LEETCODE = ' + JSON.stringify(out, null, 2) + ';\n';
  };

  document.querySelectorAll('[data-leetcode-lesson]').forEach(sec => {
    sec.addEventListener('change', e => {
      const box = e.target.closest('input[type=checkbox][data-id]'); if (!box) return;
      const id = +box.dataset.id;
      local[id] = { solved: box.checked, solvedOn: box.checked ? today() : null };
      persist();
      document.querySelectorAll('[data-leetcode-lesson]').forEach(render);
    });
    sec.addEventListener('click', e => {
      const f = e.target.closest('.filt button');
      if (f) { sec.dataset.filter = f.dataset.f; render(sec); return; }
      const ex = e.target.closest('[data-export]');
      if (ex) {
        const panel = sec.querySelector('.exp'), text = exportText();
        panel.hidden = false; panel.querySelector('textarea').value = text;
        try {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
          a.download = 'leetcode.js'; document.body.appendChild(a); a.click(); a.remove();
        } catch (err) {}
        return;
      }
      const cp = e.target.closest('[data-copyexp]');
      if (cp) {
        const ta = sec.querySelector('.exp textarea');
        navigator.clipboard.writeText(ta.value).then(() => cp.textContent = 'Copied', () => { ta.select(); cp.textContent = 'Press Ctrl+C'; });
        setTimeout(() => cp.textContent = 'Copy', 1600);
      }
      if (e.target.closest('[data-closeexp]')) sec.querySelector('.exp').hidden = true;
    });
    render(sec);
  });
}
