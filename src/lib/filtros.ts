import { gsap, ScrollTrigger, quieto } from './movimiento';

const norma = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filtros(lis: HTMLElement[], antes: () => void) {
  const form = document.querySelector<HTMLFormElement>('.casillero')!, q = form.querySelector<HTMLInputElement>('[name=q]')!, sel = [...form.querySelectorAll('select')], temas = [...form.querySelectorAll<HTMLButtonElement>('[data-tema]')];
  const cuenta = form.querySelector('.cuenta')!, nadie = document.querySelector<HTMLElement>('.nadie')!, hojas = [...document.querySelectorAll<HTMLElement>('.hoja')];
  const gente = lis.map((el) => ({ el, d: el.dataset as Record<string, string>, t: norma(el.dataset.t!) }));
  const F: Record<string, string> = { tema: '', decada: '', pais: '' };
  const pasa = (g: (typeof gente)[number], salvo = '') => Object.entries(F).every(([k, v]) => k === salvo || !v || g.d[k] === v) && norma(q.value).split(/\s+/).filter(Boolean).every((p) => g.t.includes(p));

  function pintar(anima = true) {
    const hay = Boolean(q.value.trim() || F.tema || F.decada || F.pais);
    if (hay) antes();
    const si = gente.filter((g) => pasa(g)), nuevas = si.filter((g) => g.el.hidden).map((g) => g.el);
    gente.forEach((g) => (g.el.hidden = !si.includes(g)));
    hojas.forEach((h) => (h.hidden = !h.querySelector('li:not([hidden])')));
    nadie.hidden = si.length > 0;
    cuenta.innerHTML = hay ? `<b>${si.length}</b> de ${gente.length} <button type="button" data-quitar>Quitar filtros</button>` : `<b>${gente.length}</b> ganadores`;
    temas.forEach((b) => { const n = gente.filter((g) => g.d.tema === b.dataset.tema && pasa(g, 'tema')).length, on = F.tema === b.dataset.tema; b.setAttribute('aria-pressed', String(on)); b.disabled = !n && !on; b.querySelector('.rotulo b')!.textContent = String(n); });
    sel.forEach((s) => { s.value = F[s.name]; s.classList.toggle('puesto', Boolean(s.value)); [...s.options].forEach((o) => { if (o.value) o.disabled = o.value !== s.value && !gente.some((g) => g.d[s.name] === o.value && pasa(g, s.name)); }); });
    // Los filtros viven en la dirección: se pueden compartir y sobreviven al volver de un perfil
    const p = new URLSearchParams(); if (q.value.trim()) p.set('q', q.value.trim()); Object.entries(F).forEach(([k, v]) => v && p.set(k, v));
    history.replaceState(history.state, '', `${location.pathname}${p.size ? `?${p}` : ''}${location.hash}`);
    if (anima && !quieto) gsap.fromTo(nuevas.slice(0, 24), { opacity: 0, y: 22, rotation: () => gsap.utils.random(-6, 6) }, { opacity: 1, y: 0, rotation: 0, duration: 0.3, stagger: 0.015, ease: 'power3.out', clearProps: 'all' });
    ScrollTrigger.refresh();
  }
  const quitar = () => { q.value = ''; F.tema = F.decada = F.pais = ''; pintar(); q.focus({ preventScroll: true }); };

  const p = new URLSearchParams(location.search); q.value = p.get('q') ?? '';
  F.tema = temas.some((b) => b.dataset.tema === p.get('tema')) ? p.get('tema')! : ''; sel.forEach((s) => { const v = p.get(s.name); F[s.name] = v && [...s.options].some((o) => o.value === v) ? v : ''; });
  if (p.size) pintar(false);

  form.addEventListener('submit', (e) => e.preventDefault());
  q.addEventListener('input', () => pintar());
  sel.forEach((s) => s.addEventListener('change', () => { F[s.name] = s.value; pintar(); }));
  temas.forEach((b) => b.addEventListener('click', () => { F.tema = F.tema === b.dataset.tema ? '' : b.dataset.tema!; pintar(); }));
  document.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-quitar]')) quitar(); });
}
