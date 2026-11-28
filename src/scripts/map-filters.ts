// Map filters. State lives in the URL query (?q=&stage=&window=&payer=&result=&grade=) so a
// filtered view can be shared. Every chip and harm item is rendered at build time with data
// attributes; this script only hides the ones that do not match. Without JavaScript the form
// still renders and the whole map stays visible.
const KEYS = ['stage', 'window', 'payer', 'result', 'grade'] as const;
const form = document.getElementById('mapfilters') as HTMLFormElement;
const q = document.getElementById('m-q') as HTMLInputElement;
const items = [...document.querySelectorAll<HTMLElement>('.map [data-search]')];
const cells = [...document.querySelectorAll<HTMLElement>('.map .cell')];
const heads = [...document.querySelectorAll<HTMLElement>('.map .stagehead')];
const shown = document.getElementById('m-shown')!;
const copy = document.getElementById('m-copylink') as HTMLButtonElement;
const sel = (k: string) => document.getElementById(`m-${k}`) as HTMLSelectElement;

function readUrl() {
  const p = new URLSearchParams(location.search);
  q.value = p.get('q') ?? '';
  for (const k of KEYS) {
    const v = p.get(k) ?? '';
    const s = sel(k);
    s.value = [...s.options].some((o) => o.value === v) ? v : '';
  }
}

function writeUrl() {
  const p = new URLSearchParams();
  if (q.value.trim()) p.set('q', q.value.trim());
  for (const k of KEYS) if (sel(k).value) p.set(k, sel(k).value);
  const qs = p.toString();
  history.replaceState(null, '', qs ? `?${qs}${location.hash}` : location.pathname + location.hash);
}

// Payers are recorded as text such as "LA and NHS"; the attribute holds the parts joined by "|".
const matches = (el: HTMLElement, k: string, v: string) =>
  k === 'payer' ? (el.dataset.payer ?? '').split('|').includes(v) : el.dataset[k] === v;

function render() {
  const term = q.value.trim().toLowerCase();
  let ints = 0, harms = 0;
  for (const el of items) {
    const ok = KEYS.every((k) => !sel(k).value || matches(el, k, sel(k).value)) && (!term || (el.dataset.search ?? '').includes(term));
    el.hidden = !ok;
    if (ok) el.classList.contains('chip') ? ints++ : harms++;
  }
  for (const c of cells) {
    const any = [...c.querySelectorAll<HTMLElement>('[data-search]')].some((el) => !el.hidden);
    // Group labels go with their items.
    for (const lab of c.querySelectorAll<HTMLElement>('.celllabel')) {
      const group = lab.classList.contains('gap') ? '.harmitem' : '.chip';
      lab.hidden = ![...c.querySelectorAll<HTMLElement>(group)].some((el) => !el.hidden);
    }
    c.classList.toggle('nomatch', !any);
    const head = heads.find((h) => h.dataset.stage === c.dataset.stage);
    head?.classList.toggle('off', !any);
  }
  const active = KEYS.some((k) => sel(k).value) || !!term;
  const total = items.length;
  shown.textContent = active
    ? `Showing ${ints} intervention${ints === 1 ? '' : 's'} and ${harms} harm cost${harms === 1 ? '' : 's'} of ${total} items. ${sel('payer').value || sel('result').value ? 'Harm costs have no payer or result, so those filters show interventions only.' : ''}`.trim()
    : `Showing all ${total} items.`;
}

form.addEventListener('input', () => { writeUrl(); render(); });
form.addEventListener('submit', (e) => { e.preventDefault(); writeUrl(); render(); });
document.getElementById('m-reset')!.addEventListener('click', (e) => {
  e.preventDefault();
  q.value = '';
  for (const k of KEYS) sel(k).value = '';
  writeUrl();
  render();
});
copy.hidden = !navigator.clipboard;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copy.textContent = 'Link copied';
    setTimeout(() => (copy.textContent = 'Copy link to this view'), 1800);
  } catch { /* clipboard refused; the address bar still holds the link */ }
});
window.addEventListener('popstate', () => { readUrl(); render(); });

readUrl();
render();

// Decision points: one panel open at a time. The panels work without this (native disclosure).
const points = [...document.querySelectorAll<HTMLDetailsElement>('details.dp')];
for (const d of points) d.addEventListener('toggle', () => { if (d.open) for (const o of points) if (o !== d) o.open = false; });

export {};
