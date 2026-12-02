#!/bin/bash
# Mide «Comer · Hoy» a 412×915 con el día fijo (mié 16-12-2026 12:00) y datos sembrados.
# Uso: tools/mide-comer.sh [DIR_CAPTURAS]   → imprime una línea JSON con las cifras (ANTES y DESPUÉS igual).
cd "$(dirname "$0")/.." || exit 1
OUT=${1:-/tmp/claude-0/mide-comer}; mkdir -p "$OUT"
cat > "$OUT/fija.js" <<'J'
(() => { const O = window.Date, fr = new O(2026, 11, 16, 12, 0, 0).getTime();
  window.Date = class extends O { constructor(...a) { if (!a.length) super(fr); else super(...a); } static now() { return fr; } };
  const P = window.PG; P.store.food.objetivo = Object.assign(P.store.food.objetivo || {}, { kcal: 2200, prot: 140 });
  const k = P.iso(new Date()); P.store.food.log[k] = [
    { id: 'm1', p: 'desayuno', nombre: 'Tostada con aceite', kcal: 280, prot: 8, carb: 38, gresa: 10, rac: 1 },
    { id: 'm2', p: 'comida', nombre: 'Lentejas', kcal: 880, prot: 48, carb: 100, gresa: 24, rac: 1 }]; })();
J
cat > "$OUT/mide.js" <<'J'
(() => { const m = document.getElementById('main'), H = m.scrollHeight, t = m.innerText;
  const peq = [...m.querySelectorAll('button,a,input,select,[role=button]')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 43.5 || r.width < 43.5); });
  const bajo = [...m.querySelectorAll('[data-a]')].filter(e => e.getBoundingClientRect().top > 797 && e.getBoundingClientRect().height > 0).length;
  return JSON.stringify({ altoMain: H, pantallas: +(H / 915).toFixed(2), teQuedan: (t.match(/te quedan/gi) || []).length, botonesMenos44: peq.length, accionesBajoPliegue: bajo }); })()
J
node .claude/skills/verify/driver.mjs --out "$OUT" <<FIN | grep -E 'altoMain|ERROR|Error'
seed $OUT/fija.js
nav comer
eval $(tr '\n' ' ' < "$OUT/mide.js")
ssv comer-hoy
FIN
