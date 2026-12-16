// Landing page effects. Reveal-on-scroll and the rest live in site.js.
// Pointer tilt: writes two CSS variables, no layout work
const scene = document.getElementById('scene');
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  addEventListener('pointermove', e => {
    scene.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
    scene.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });
}

// Recipe rows: each list twice so the loop is seamless
const P = 'img/recetas/';
const A = ['pumpkin_soup', 'lemon_chicken', 'baked_salmon', '14_kale_avocado_salad', '20_fruit_coconut_bowl', '09_chicken_meatballs'];
const B = ['green_smoothie', '15_roasted_asparagus', '10_beef_stew', '24_baked_apples', '04_carrot_ginger', '12_sweet_potato_burgers'];
const fill = (id, list) => document.getElementById(id).innerHTML = [...list, ...list].map(n => `<img loading="lazy" src="${P}${n}.webp" width="680" height="383" alt="" />`).join('');
fill('rowA', A); fill('rowB', B);

// Absorption window demo: 240 simulated minutes in 12 seconds
const fg = document.getElementById('fg'), clock = document.getElementById('clock'), state = document.getElementById('state');
const btn = document.getElementById('take'), locks = [...document.querySelectorAll('.lock')], LEN = 753.98, TOTAL = 240, MS = 12000;
const labels = locks.map(l => l.querySelector('em').textContent);
let raf = 0;
function reset() {
  cancelAnimationFrame(raf); fg.style.strokeDashoffset = LEN; clock.textContent = '0:00'; state.textContent = 'Sin toma hoy';
  locks.forEach((l, i) => { l.classList.remove('ok'); l.style.setProperty('--p', 0); l.querySelector('em').textContent = labels[i]; });
}
function run() {
  reset(); btn.disabled = true; btn.textContent = 'Contando...'; state.textContent = 'desde tu toma';
  const t0 = performance.now();
  (function tick(now) {
    const min = Math.min(TOTAL, (now - t0) / MS * TOTAL);
    fg.style.strokeDashoffset = LEN * (1 - min / TOTAL);
    clock.textContent = Math.floor(min / 60) + ':' + String(Math.floor(min % 60)).padStart(2, '0');
    locks.forEach(l => {
      const at = +l.dataset.at, left = Math.ceil(at - min);
      l.style.setProperty('--p', Math.min(1, min / at));
      if (left <= 0) { if (!l.classList.contains('ok')) { l.classList.add('ok'); l.querySelector('em').textContent = 'Ya puedes'; } }
      else l.querySelector('em').textContent = left >= 60 ? 'Faltan ' + Math.floor(left / 60) + ' h ' + (left % 60) + ' min' : 'Faltan ' + left + ' min';
    });
    if (min < TOTAL) raf = requestAnimationFrame(tick);
    else { state.textContent = 'Ventana cerrada'; btn.disabled = false; btn.textContent = 'Repetir'; }
  })(t0);
}
btn.addEventListener('click', run);
