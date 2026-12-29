/* Vstavaná vedecká kalkulačka, dostupná v každom predmete (tlačidlo vpravo dole); pri úlohe „Bez kalkulačky“ sa schová.
   Výraz sa vyhodnocuje vlastným parserom (bez eval): + − × ÷ ^, zátvorky, čísla s e-notáciou a desatinnou čiarkou,
   absolútna hodnota |…|, funkcie sqrt cbrt ln log exp sin cos tan asin acos atan abs, konštanty pi a e; calcEval(výraz, { x: 2 }) dosadí premenné;
   calcRaw je to isté bez kontroly konečnosti (kontrola krokových úloh: výraz nedefinovaný v bode je nesprávna odpoveď, nie chyba zápisu). */

const CALC_FN = {
  sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs,
  sin: Math.sin, cos: Math.cos, tan: Math.tan, tg: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arctg: Math.atan
};
const CALC_CONST = { pi: Math.PI, e: Math.E };

/* rozklad výrazu na tokeny: čísla, mená, operátory, zátvorky */
function calcTokens(src){
  const s = src.replace(/,/g, ".").replace(/[·×]/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/²/g, "^2").replace(/³/g, "^3").replace(/⁴/g, "^4");
  const out = [];
  let i = 0;
  while (i < s.length){
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i));
    if (num) { out.push({ t: "n", v: parseFloat(num[0]) }); i += num[0].length; continue; }
    const name = /^[a-z]+/i.exec(s.slice(i));
    if (name) { out.push({ t: "id", v: name[0].toLowerCase() }); i += name[0].length; continue; }
    if ("+-*/^()|".includes(c)) { out.push({ t: c }); i++; continue; }
    throw new Error(`neznámy znak „${c}“`);
  }
  return out;
}

/* rekurzívny zostup: výraz = súčet členov, člen = súčin mocnín, mocnina sprava asociatívna, implicitné násobenie (2pi, 3(…)) */
function calcRaw(src, vars){
  const tk = calcTokens(src);
  if (!tk.length) throw new Error("prázdny výraz");
  let p = 0, bars = 0;   // bars = počet otvorených |…|, zatváracia čiara nie je začiatok ďalšieho činiteľa
  const peek = () => tk[p], eat = t => { if (!tk[p] || tk[p].t !== t) throw new Error(`chýba „${t}“`); p++; };
  const startsFactor = x => x && (x.t === "n" || x.t === "id" || x.t === "(" || (x.t === "|" && !bars));
  function expr(){ let v = term(); while (peek() && (peek().t === "+" || peek().t === "-")) { const o = tk[p++].t; const r = term(); v = o === "+" ? v + r : v - r; } return v; }
  function term(){
    let v = unary();
    for (;;){
      const x = peek();
      if (x && (x.t === "*" || x.t === "/")) { p++; const r = unary(); v = x.t === "*" ? v * r : v / r; }
      else if (startsFactor(x)) v *= unary();
      else return v;
    }
  }
  function unary(){ if (peek() && peek().t === "-") { p++; return -unary(); } if (peek() && peek().t === "+") { p++; return unary(); } return power(); }
  /* e^2x a sin 2x by sa dali čítať dvoma spôsobmi, preto chyba zápisu namiesto tichého e^2·x alebo sin(2)·x */
  function power(){ const b = atom(); if (peek() && peek().t === "^") { p++; const v = Math.pow(b, unary()); if (peek() && peek().t === "id") throw new Error("exponent daj do zátvorky, napr. e^(2x), alebo násob hviezdičkou: x^2*ln(x)"); return v; } return b; }
  function atom(){
    const x = tk[p++];
    if (!x) throw new Error("neúplný výraz");
    if (x.t === "n") return x.v;
    if (x.t === "(") { const v = expr(); eat(")"); return v; }
    if (x.t === "|") { bars++; const v = expr(); eat("|"); bars--; return Math.abs(v); }
    if (x.t === "id"){
      if (vars && x.v in vars) return vars[x.v];
      if (x.v in CALC_CONST) return CALC_CONST[x.v];
      if (x.v in CALC_FN){
        if (peek() && peek().t === "(") { p++; const v = expr(); eat(")"); return CALC_FN[x.v](v); }
        const v = power();
        if (startsFactor(peek())) throw new Error(`argument funkcie daj do zátvorky, napr. ${x.v}(2x)`);
        return CALC_FN[x.v](v);
      }
      throw new Error(`neznáma funkcia „${x.v}“`);
    }
    throw new Error(`nečakaný znak „${x.t}“`);
  }
  const v = expr();
  if (p < tk.length) throw new Error(`nečakaný znak „${tk[p].t === "n" ? tk[p].v : tk[p].t}“`);
  return v;
}
function calcEval(src, vars){ const v = calcRaw(src, vars); if (!isFinite(v)) throw new Error("výsledok nie je konečné číslo"); return v; }

/* panel kalkulačky: tlačidlo vpravo dole a vysúvací panel; žije mimo #app, takže ho prekresľovanie hry nemaže */
const calcUI = { open: false, locked: false, hist: [] };
const calcBtn = document.createElement("button");
calcBtn.className = "calc-toggle"; calcBtn.type = "button"; calcBtn.textContent = "Kalkulačka"; calcBtn.setAttribute("aria-expanded", "false");
const calcPanel = document.createElement("section");
calcPanel.className = "calc"; calcPanel.hidden = true; calcPanel.setAttribute("aria-label", "Kalkulačka");
calcPanel.innerHTML = `
  <div class="row spread"><b>Kalkulačka</b><button type="button" class="btn sec" data-calc="close">Zavrieť</button></div>
  <input class="calc-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Výraz" placeholder="napr. 1/(2350*1,602e-19*0,183)">
  <p class="calc-out" aria-live="polite">&nbsp;</p>
  <div class="calc-keys">${["sqrt(", "ln(", "log(", "exp(", "^", "pi", "e-", "(", ")", "sin(", "cos(", "tan("].map(k => `<button type="button" data-k="${k}">${k === "e-" ? "·10⁻" : k.length > 1 ? k.replace("(", "") : k}</button>`).join("")}<button type="button" data-calc="clear">C</button><button type="button" class="calc-eq" data-calc="eq">=</button></div>
  <p class="muted small">10⁻¹⁹ píš ako e-19 (1,602e-19). Desatinná čiarka aj bodka. ln = prirodzený, log = desiatkový logaritmus. Uhly v radiánoch.</p>
  <ol class="calc-hist"></ol>`;
document.body.append(calcBtn, calcPanel);
const calcIn = calcPanel.querySelector(".calc-in"), calcOut = calcPanel.querySelector(".calc-out"), calcHist = calcPanel.querySelector(".calc-hist");

function calcShow(open){
  calcUI.open = open; calcPanel.hidden = !open; calcBtn.hidden = open || calcUI.locked; calcBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("calc-open", open);
  if (open) calcIn.focus(); else if (!calcBtn.hidden) calcBtn.focus();
}
function calcShowResult(fn){
  try { calcOut.textContent = "= " + num(fn(), 6); calcOut.classList.remove("err"); }
  catch (er) { calcOut.textContent = er.message; calcOut.classList.add("err"); }
}
function calcPreview(){
  if (!calcIn.value.trim()) { calcOut.innerHTML = "&nbsp;"; calcOut.classList.remove("err"); return; }
  calcShowResult(() => calcEval(calcIn.value));
}
function calcCommit(){
  const src = calcIn.value.trim(); if (!src) return;
  calcShowResult(() => {
    const v = calcEval(src);
    calcUI.hist = [{ src, v }].concat(calcUI.hist).slice(0, 6);
    calcHist.innerHTML = calcUI.hist.map((h, i) => `<li><button type="button" data-h="${i}"><span>${h.src.replace(/</g, "&lt;")}</span><b>= ${num(h.v, 6)}</b></button></li>`).join("");
    return v;
  });
}
function calcInsert(k){
  const a = calcIn.selectionStart, b = calcIn.selectionEnd;
  calcIn.value = calcIn.value.slice(0, a) + k + calcIn.value.slice(b);
  calcIn.focus(); calcIn.setSelectionRange(a + k.length, a + k.length); calcPreview();
}
calcBtn.addEventListener("click", () => calcShow(true));
calcIn.addEventListener("input", calcPreview);
calcIn.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); calcCommit(); } if (ev.key === "Escape") calcShow(false); });
calcPanel.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return;
  if (b.dataset.k) calcInsert(b.dataset.k);
  else if (b.dataset.calc === "close") calcShow(false);
  else if (b.dataset.calc === "clear") { calcIn.value = ""; calcPreview(); calcIn.focus(); }
  else if (b.dataset.calc === "eq") calcCommit();
  else if (b.dataset.h) { calcIn.value = calcUI.hist[+b.dataset.h].src; calcPreview(); calcIn.focus(); }
});

/* úloha označená „Bez kalkulačky“ (data-calc="off" v kvíze) kalkulačku schová, kým je na obrazovke */
function calcSync(){
  calcUI.locked = !!document.querySelector('#app [data-calc="off"]');
  if (calcUI.locked && calcUI.open) calcShow(false);
  calcBtn.hidden = calcUI.open || calcUI.locked;
}
new MutationObserver(calcSync).observe(document.getElementById("app"), { childList: true, subtree: true });
