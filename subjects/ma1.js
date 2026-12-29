/* Matematika 1 (BPC-MA1, FEKT VUT). Podklady: zadania cvičení 1–10 (Ústav matematiky).
   Schéma predmetu je v komentári na začiatku index.html. Výsledky príkladov z cvičení sú overené symbolickým výpočtom.
   Počítacie úlohy v kvíze sú rovnakého typu ako príklady zo zadaní cvičení. */
SUBJECTS.push({
id: "ma1",
open: true,
name: "Matematika 1",
note: "BPC-MA1 · podľa zadaní cvičení · písomky 2 × 10 b, skúška 70 b",
chapters: [
 { name: "Kapitola 1 · Funkcie a lineárna algebra", note: "Funkcie, vektory, matice a determinanty, sústavy lineárnych rovníc.", exam: null },
 { name: "Kapitola 2 · Diferenciálny počet", note: "Limita a spojitosť, derivácia, l'Hospitalovo pravidlo a priebeh funkcie.", exam: null },
 { name: "Kapitola 3 · Integrály a rady", note: "Neurčitý, určitý a nevlastný integrál, obsah plochy, číselné a mocninné rady. Skúšobný test je ako ostrá skúška: 5 príkladov po 14 b, 120 minút, bez kalkulačky; každý príklad rieš po krokoch, body sú za každý krok.",
   exam: { n: 5, minutes: 120, max: 70, tasks: [["l7", 6], ["l7", 7], ["l8", 6], ["l9", 6], ["l6", 6]] } }
],
levels: [

/* ---------- L1 ---------- */
{
id: "l1", ch: 0, title: "Funkcie a ich vlastnosti", sub: "definičný obor, zložená funkcia, párnosť",
lesson: [
 { h: "1. Funkcia, definičný obor a obor hodnôt", p: [
  "<b>Funkcia</b> (funkce) f priraďuje každému x z <b>definičného oboru</b> (definiční obor) D(f) práve jedno číslo f(x). Množina všetkých hodnôt je <b>obor hodnôt</b> (obor hodnot) H(f). Pri grafe je D(f) „kam siaha graf vodorovne“ a H(f) „kam siaha zvislo“.",
  "Definičný obor hľadáš tak, že vylúčiš x, pre ktoré výraz nemá zmysel. Stačí si pamätať päť podmienok:<span class=\"fm\">menovateľ ≠ 0 · √(…) ⇒ … ≥ 0 · ln(…), log(…) ⇒ … &gt; 0 · arcsin(…), arccos(…) ⇒ −1 ≤ … ≤ 1 · tg(…) ⇒ … ≠ π/2 + kπ, cotg(…) ⇒ … ≠ kπ</span>Pri viacerých častiach musia platiť všetky podmienky naraz, výsledok je prienik."
 ], c: "Aký je definičný obor f(x) = √(2x + 1)?", a: "2x + 1 ≥ 0, teda x ≥ −1/2: D(f) = ⟨−1/2; ∞)." },
 { h: "2. Elementárne funkcie", p: [
  "Lineárna kx + q (D = ℝ, graf priamka), absolútna hodnota |x| (H = ⟨0; ∞)), exponenciála aˣ (D = ℝ, H = (0; ∞)) a logaritmus log<sub>a</sub> x (D = (0; ∞), H = ℝ), ktoré sú navzájom inverzné.",
  "Mocninné xⁿ: párne mocniny majú graf ako parabola, nepárne prechádzajú prvým a tretím kvadrantom; x<sup>1/2</sup> = √x má D = ⟨0; ∞), x<sup>−1</sup> = 1/x má D = ℝ ∖ {0}.",
  "Goniometrické: sin, cos (D = ℝ, H = ⟨−1; 1⟩, perióda 2π), tg (x ≠ π/2 + kπ), cotg (x ≠ kπ), perióda π; sec x = 1/cos x, csc x = 1/sin x. Cyklometrické sú k nim inverzné: arcsin, arccos (D = ⟨−1; 1⟩, H = ⟨−π/2; π/2⟩ a ⟨0; π⟩), arctg, arccotg (D = ℝ, H = (−π/2; π/2) a (0; π))."
 ]},
 { h: "3. Zložená funkcia", p: [
  "<b>Zložená funkcia</b> (složená funkce) (f ∘ g)(x) = f(g(x)): najprv vypočítaš vnútornú g, jej výsledok dosadíš do vonkajšej f. Poradie je dôležité, f ∘ g a g ∘ f sú väčšinou rôzne.",
  "Príklad z cvičenia: f(x) = |x|, g(x) = x² − 1. Potom f ∘ g = |x² − 1|, g ∘ f = |x|² − 1 = x² − 1, f ∘ f = ||x|| = |x| a g ∘ g = (x² − 1)² − 1 = x⁴ − 2x².",
  "Opačná úloha je <b>rozklad</b>: zo zloženej funkcie vyber vrstvy zvnútra von. F(x) = sin √(x²): h(x) = x², g(x) = √x, f(x) = sin x."
 ], c: "Pre f(x) = 2x a g(x) = x + 1 vypočítaj f(g(3)) a g(f(3)).", a: "f(g(3)) = f(4) = 8, g(f(3)) = g(6) = 7. Výsledky sú rôzne." },
 { h: "4. Vlastnosti funkcií", p: [
  "<b>Párna</b> (sudá): f(−x) = f(x), graf súmerný podľa osi y (x², cos x, |x|). <b>Nepárna</b> (lichá): f(−x) = −f(x), graf súmerný podľa počiatku (x³, sin x, tg x). Postup: dosaď −x a porovnaj. D(f) musí byť súmerný podľa nuly.",
  "Ďalšie vlastnosti: <b>rastúca/klesajúca</b> (monotónna), <b>prostá</b> (rôzne x dávajú rôzne f(x); len prostá funkcia má inverznú f⁻¹), <b>ohraničená</b>, <b>periodická</b> (f(x + p) = f(x)).",
  "Pri grafoch s absolútnou hodnotou: |f(x)| preklopí časť pod osou x nahor; f(|x|) zrkadlí pravú polovicu grafu na ľavú."
 ], c: "Je funkcia f(x) = ln((1 + x)/(1 − x)) párna, alebo nepárna?", a: "Nepárna: f(−x) = ln((1 − x)/(1 + x)) = −ln((1 + x)/(1 − x)) = −f(x)." }
],
theory: [
 { h: "Definičný obor", items: ["menovateľ ≠ 0; √ ⇒ ≥ 0; ln ⇒ &gt; 0; arcsin, arccos ⇒ ⟨−1; 1⟩; tg ⇒ ≠ π/2 + kπ; cotg ⇒ ≠ kπ.", "Viac podmienok: prienik."] },
 { h: "Zloženie a vlastnosti", items: ["(f ∘ g)(x) = f(g(x)), najprv vnútorná.", "Párna f(−x) = f(x), nepárna f(−x) = −f(x).", "Prostá funkcia má inverznú; graf f⁻¹ je súmerný s grafom f podľa y = x."] }
],
traps: ["f ∘ g nie je to isté ako g ∘ f.", "Pri ln je podmienka ostrá (&gt; 0), pri odmocnine neostrá (≥ 0).", "Funkcia môže byť ani párna, ani nepárna (napr. x² + x).", "arcsin má obor hodnôt ⟨−π/2; π/2⟩, arccos ⟨0; π⟩."],
examples: [
 { t: "Cvičenie 1, príklad 6.1: D(f) pre f(x) = (x − 1)/(x² − 5x + 6) + √(2x + 1).", s: [
  "Karta <b>Podmienky definičného oboru</b>: menovateľ ≠ 0 a výraz pod odmocninou ≥ 0.",
  "Menovateľ: x² − 5x + 6 = (x − 2)(x − 3) ≠ 0 ⇒ x ≠ 2 a x ≠ 3.",
  "Odmocnina: 2x + 1 ≥ 0 ⇒ x ≥ −1/2.",
  "Prienik: D(f) = ⟨−1/2; 2) ∪ (2; 3) ∪ (3; ∞)."] },
 { t: "Cvičenie 1, príklad 6.2: D(f) pre f(x) = ln(1 − eˣ) − e<sup>1/(2 + x)</sup>.", s: [
  "ln: 1 − eˣ &gt; 0 ⇒ eˣ &lt; 1 ⇒ x &lt; 0.",
  "Zlomok v exponente: 2 + x ≠ 0 ⇒ x ≠ −2.",
  "D(f) = (−∞; −2) ∪ (−2; 0)."] },
 { t: "Cvičenie 1, príklad 6.3: D(f) pre f(x) = arccos(2x + 1).", s: [
  "arccos: −1 ≤ 2x + 1 ≤ 1.",
  "Odčítaj 1: −2 ≤ 2x ≤ 0; vydeľ 2: −1 ≤ x ≤ 0.",
  "D(f) = ⟨−1; 0⟩."] },
 { t: "Cvičenie 1, príklad 2.1: zložené funkcie pre f(x) = |x|, g(x) = x² − 1.", s: [
  "Karta <b>Zložená funkcia</b>: (f ∘ g)(x) = f(g(x)).",
  "f ∘ g = |x² − 1|; g ∘ f = |x|² − 1 = x² − 1 (lebo |x|² = x²).",
  "f ∘ f = ||x|| = |x|; g ∘ g = (x² − 1)² − 1 = x⁴ − 2x²."] },
 { t: "Cvičenie 1, príklad 7: párnosť funkcií sin x / x, 2⁻ˣ + 2ˣ a ln((1 + x)/(1 − x)).", s: [
  "Karta <b>Párnosť</b>: dosaď −x.",
  "sin(−x)/(−x) = (−sin x)/(−x) = sin x / x ⇒ párna.",
  "2<sup>x</sup> + 2<sup>−x</sup>: po dosadení −x sa sčítance vymenia ⇒ párna.",
  "ln((1 − x)/(1 + x)) = −ln((1 + x)/(1 − x)) ⇒ nepárna."] }
],
formulas: [
 { n: "Podmienky definičného oboru", f: "menovateľ ≠ 0 · √u: u ≥ 0 · ln u: u &gt; 0 · arcsin u, arccos u: −1 ≤ u ≤ 1 · tg u: u ≠ π/2 + kπ · cotg u: u ≠ kπ", w: "Z podmienok pre všetky časti funkcie urobíš prienik.", v: [["u", "vnútorný výraz", "—"], ["k", "celé číslo", "ℤ"]] },
 { n: "Zložená funkcia", f: "(f ∘ g)(x) = f(g(x))", w: "Najprv vypočítaš vnútornú funkciu g, výsledok dosadíš do f.", v: [["f", "vonkajšia funkcia", "—"], ["g", "vnútorná funkcia", "—"]] },
 { n: "Párnosť", f: "párna: f(−x) = f(x) · nepárna: f(−x) = −f(x)", w: "Dosadíš −x a porovnáš s f(x).", v: [["f(−x)", "hodnota v opačnom bode", "—"]] },
 { n: "Elementárne funkcie – D a H", f: "eˣ: ℝ → (0; ∞) · ln x: (0; ∞) → ℝ · sin, cos: ℝ → ⟨−1; 1⟩ · arcsin: ⟨−1; 1⟩ → ⟨−π/2; π/2⟩ · arccos: ⟨−1; 1⟩ → ⟨0; π⟩ · arctg: ℝ → (−π/2; π/2) · arccotg: ℝ → (0; π)", w: "Definičné obory a obory hodnôt základných funkcií.", v: [["D", "definičný obor", "—"], ["H", "obor hodnôt", "—"]] },
 { n: "Inverzná funkcia", f: "f⁻¹(f(x)) = x;  D(f⁻¹) = H(f),  H(f⁻¹) = D(f)", w: "Len pre prostú funkciu; graf je súmerný podľa priamky y = x.", v: [["f⁻¹", "inverzná funkcia", "—"]], x: ["y = f(x) vyjadríš ako x = f⁻¹(y)"] },
 { n: "Absolútna hodnota v grafe", f: "|f(x)|: časť pod osou x preklopí nahor · f(|x|): ľavá polovica = zrkadlo pravej", w: "Kreslenie grafov s absolútnou hodnotou.", v: [] }
],
explain: { q: "Vysvetli, ako nájdeš definičný obor funkcie f(x) = ln(x − 1) + √(4 − x).", keys: ["ln potrebuje kladný argument: x − 1 &gt; 0, teda x &gt; 1", "odmocnina potrebuje nezáporný výraz: 4 − x ≥ 0, teda x ≤ 4", "obe podmienky musia platiť naraz, urobíš prienik", "D(f) = (1; 4⟩"] },
quiz: [
 { q: "Aký je definičný obor funkcie f(x) = ln(x + 3)?", o: ["(−3; ∞)", "⟨−3; ∞)", "(3; ∞)", "ℝ ∖ {−3}"], e: "x + 3 &gt; 0 ⇒ x &gt; −3; pri ln je nerovnosť ostrá.", h: "Argument logaritmu musí byť kladný." },
 { q: "Ktorá funkcia je nepárna?", o: ["x³ − sin x", "x² + cos x", "x² + x", "eˣ"], e: "(−x)³ − sin(−x) = −x³ + sin x = −(x³ − sin x).", h: "Dosaď −x a pozri, či sa zmení len znamienko." },
 { q: "Pre f(x) = |x| a g(x) = x² − 1 je f ∘ g =", o: ["|x² − 1|", "x² − 1", "|x|² − 1", "x⁴ − 2x²"], e: "f(g(x)) = |g(x)| = |x² − 1|. x⁴ − 2x² je g ∘ g.", h: "Vnútorná je g." },
 { q: "Aký je obor hodnôt funkcie arccos?", o: ["⟨0; π⟩", "⟨−π/2; π/2⟩", "⟨−1; 1⟩", "ℝ"], e: "arccos: ⟨−1; 1⟩ → ⟨0; π⟩; ⟨−π/2; π/2⟩ má arcsin.", h: "cos je na ⟨0; π⟩ prostý." },
 { q: "Aký je definičný obor f(x) = arcsin(x − 2)?", o: ["⟨1; 3⟩", "⟨−1; 1⟩", "(1; 3)", "⟨−3; −1⟩"], e: "−1 ≤ x − 2 ≤ 1 ⇒ 1 ≤ x ≤ 3.", h: "Argument arcsin je medzi −1 a 1." },
 { q: "Rozlož F(x) = tg(e<sup>1/x</sup>) na f(g(h(x))).", o: ["h = 1/x, g = eˣ, f = tg x", "h = eˣ, g = 1/x, f = tg x", "h = tg x, g = eˣ, f = 1/x", "h = 1/x, g = tg x, f = eˣ"], e: "Zvnútra von: najprv 1/x, potom e na to, nakoniec tg.", h: "Ktorá operácia sa urobí ako prvá?" },
 { q: "Kedy má funkcia inverznú funkciu?", o: ["keď je prostá", "keď je párna", "keď je ohraničená", "vždy"], e: "Len prostá funkcia priraďuje rôznym x rôzne hodnoty, takže sa dá „otočiť“.", h: "Každej hodnote musí zodpovedať jedno x." },
 { q: "Čo urobí s grafom f(x) zápis |f(x)|?", o: ["časť grafu pod osou x preklopí nad os", "zrkadlí pravú polovicu na ľavú", "posunie graf nahor", "nič"], e: "Záporné hodnoty sa zmenia na kladné. Zrkadlenie pravej polovice robí f(|x|).", h: "Absolútna hodnota pôsobí na výsledok funkcie." },
 { q: "Aký je definičný obor f(x) = (x + 1)/(x² − 4)?", o: ["ℝ ∖ {−2; 2}", "ℝ ∖ {2}", "ℝ ∖ {−1}", "(−2; 2)"], e: "x² − 4 = (x − 2)(x + 2) ≠ 0.", h: "Menovateľ nesmie byť nula.", b: true }
]
},

/* ---------- L2 ---------- */
{
id: "l2", ch: 0, title: "Vektory", sub: "lineárna kombinácia, nezávislosť, báza",
lesson: [
 { h: "1. Vektory a operácie", p: [
  "Vektor v ℝⁿ je usporiadaná n-tica čísel, napríklad u = (1; 2; −3). Sčítavajú sa a násobia číslom po zložkách: (1; 2) + (3; −1) = (4; 1), 3·(1; 2) = (3; 6).",
  "<b>Skalárny súčin</b> u·v = u₁v₁ + u₂v₂ + … je číslo. <b>Veľkosť</b> |u| = √(u·u). Vektory sú <b>kolmé (ortogonálne)</b>, ak u·v = 0. Uhol φ medzi nimi: cos φ = u·v/(|u|·|v|)."
 ], c: "Sú vektory (2; 3) a (3; −2) kolmé?", a: "Áno, 2·3 + 3·(−2) = 0." },
 { h: "2. Lineárna kombinácia", p: [
  "<b>Lineárna kombinácia</b> vektorov u, v je αu + βv. Úloha „vyjadri a ako lineárnu kombináciu u, v“ znamená nájsť čísla α, β, aby αu + βv = a. Po zložkách dostaneš <b>sústavu rovníc</b>.",
  "Cvičenie 2, príklad 1.1: a = (1; 4), u = (1; 1), v = (2; −1). Po zložkách α + 2β = 1, α − β = 4. Odčítaním 3β = −3, β = −1, α = 3. Teda a = 3u − v."
 ]},
 { h: "3. Lineárna nezávislosť a báza", p: [
  "Vektory sú <b>lineárne závislé</b> (lineárně závislé), ak sa jeden dá vyjadriť z ostatných (ekvivalentne: αu + βv + γw = 0 má aj nenulové riešenie). Inak sú <b>nezávislé</b>.",
  "Rýchly test pre n vektorov v ℝⁿ: zapíš ich do riadkov matice a vypočítaj <b>determinant</b>. det ≠ 0 ⇒ nezávislé, det = 0 ⇒ závislé. Pre iný počet vektorov rozhoduje hodnosť matice.",
  "<b>Báza</b> (báze) ℝⁿ je n lineárne nezávislých vektorov; každý vektor sa dá z nich vyjadriť práve jedným spôsobom. Báza je <b>ortogonálna</b>, ak sú vektory navzájom kolmé, a <b>ortonormálna</b>, ak majú navyše veľkosť 1 (kanonická báza (1; 0; 0), (0; 1; 0), (0; 0; 1)).",
  "<b>Súradnice v novej báze</b> u, v, w: hľadáš α, β, γ s αu + βv + γw = a, teda opäť sústavu."
 ], c: "Tvoria vektory (1; 1/4) a (−2; −1/2) bázu ℝ²?", a: "Nie. det = 1·(−1/2) − (1/4)·(−2) = 0, sú závislé (druhý je −2-násobok prvého)." }
],
theory: [
 { h: "Operácie", items: ["Súčet a násobok po zložkách.", "u·v = Σuᵢvᵢ, |u| = √(u·u), cos φ = u·v/(|u||v|).", "Kolmé ⇔ u·v = 0."] },
 { h: "Nezávislosť a báza", items: ["Lineárna kombinácia αu + βv = a → sústava po zložkách.", "n vektorov v ℝⁿ: det ≠ 0 ⇔ nezávislé ⇔ báza.", "Ortogonálna báza: súčiny 0; ortonormálna: aj |u| = 1."] }
],
traps: ["Kolmosť overíš skalárnym súčinom, nie determinantom.", "Báza ℝ³ musí mať presne 3 vektory.", "Pri súradniciach v novej báze píš vektory bázy do stĺpcov sústavy."],
examples: [
 { t: "Cvičenie 2, príklad 1.2: vyjadri a = (3; 2; 1) pomocou u = (1; 1; 0), v = (2; 0; 1), w = (0; 1; 2).", s: [
  "Karta <b>Lineárna kombinácia</b>: αu + βv + γw = a, po zložkách.",
  "1. zložka: α + 2β = 3; 2. zložka: α + γ = 2; 3. zložka: β + 2γ = 1.",
  "Z druhej α = 2 − γ, z tretej β = 1 − 2γ; do prvej: 2 − γ + 2 − 4γ = 3 ⇒ γ = 1/5.",
  "β = 3/5, α = 9/5: a = (9/5)u + (3/5)v + (1/5)w."] },
 { t: "Cvičenie 2, príklad 2: sú u, v (w) nezávislé a tvoria bázu? 2.1 u = (3; 2), v = (1; 8); 2.3 u = (1; 1; 1), v = (1; 2; 4), w = (1; 3; 9); 2.4 u = (1; 2; −2), v = (−3; 0; −4), w = (2; 1; 1).", s: [
  "Karta <b>Lineárna nezávislosť</b>: determinant z vektorov v riadkoch.",
  "2.1: det = 3·8 − 2·1 = 22 ≠ 0 ⇒ báza ℝ²; u·v = 3 + 16 = 19 ≠ 0 ⇒ nie je ortogonálna.",
  "2.3: det = 2 ≠ 0 ⇒ báza ℝ³; súčiny 7, 13, 43 ≠ 0 ⇒ nie je ortogonálna.",
  "2.4: det = 0 ⇒ závislé, nie je to báza."] },
 { t: "Cvičenie 2, príklad 3.1: preveď a = (2; 1; 0) do bázy u = (1; 0; 0), v = (1; 1; 0), w = (1; 1; 1).", s: [
  "Karta <b>Súradnice v novej báze</b>: αu + βv + γw = a.",
  "3. zložka: γ = 0; 2. zložka: β + γ = 1 ⇒ β = 1; 1. zložka: α + β + γ = 2 ⇒ α = 1.",
  "V novej báze a = (1; 1; 0)."] }
],
formulas: [
 { n: "Skalárny súčin", f: "u·v = u₁v₁ + u₂v₂ + u₃v₃", w: "Číslo; nula znamená kolmé vektory.", v: [["u, v", "vektory", "—"], ["uᵢ, vᵢ", "zložky", "—"]] },
 { n: "Veľkosť vektora", f: "|u| = √(u₁² + u₂² + u₃²)", w: "Dĺžka vektora.", v: [["|u|", "veľkosť", "—"]], x: ["jednotkový vektor u/|u|"] },
 { n: "Uhol vektorov", f: "cos φ = u·v / (|u|·|v|)", w: "Uhol medzi dvoma vektormi.", v: [["φ", "uhol", "° alebo rad"]], x: ["φ = arccos(u·v/(|u||v|))", "u·v = |u||v|cos φ"] },
 { n: "Lineárna kombinácia", f: "a = αu + βv (+ γw)", w: "Hľadáš koeficienty: po zložkách dostaneš sústavu rovníc.", v: [["α, β, γ", "koeficienty kombinácie", "—"]] },
 { n: "Lineárna nezávislosť", f: "n vektorov v ℝⁿ: det ≠ 0 ⇔ nezávislé ⇔ báza", w: "Vektory zapíš do riadkov matice a vypočítaj determinant.", v: [["det", "determinant matice z vektorov", "—"]] },
 { n: "Determinant 2 × 2 a 3 × 3", f: "ad − bc;  Sarrus pre 3 × 3", w: "Test nezávislosti dvoch alebo troch vektorov.", v: [] },
 { n: "Ortogonálna a ortonormálna báza", f: "ortogonálna: u·v = u·w = v·w = 0 · ortonormálna: aj |u| = |v| = |w| = 1", w: "Overenie typu bázy.", v: [] },
 { n: "Súradnice v novej báze", f: "αu + βv + γw = a  →  (α; β; γ)", w: "Vektor a vyjadríš v báze u, v, w riešením sústavy.", v: [["(α; β; γ)", "súradnice v novej báze", "—"]] }
],
explain: { q: "Vysvetli, ako zistíš, či tri vektory tvoria bázu ℝ³.", keys: ["Báza ℝ³ potrebuje tri lineárne nezávislé vektory", "Vektory zapíšem do riadkov matice 3 × 3", "Vypočítam determinant", "Ak je nenulový, sú nezávislé a tvoria bázu; ak je nula, sú závislé"] },
quiz: [
 { q: "Aký je skalárny súčin vektorov (1; 2; −3) a (2; −1; 4)?", o: ["−12", "12", "−8", "0"], e: "1·2 + 2·(−1) + (−3)·4 = 2 − 2 − 12 = −12.", h: "Vynásob zodpovedajúce zložky a sčítaj." },
 { q: "Kedy sú dva nenulové vektory kolmé?", o: ["keď je ich skalárny súčin 0", "keď je determinant 0", "keď majú rovnakú veľkosť", "keď sú lineárne závislé"], e: "u·v = |u||v|cos φ = 0 ⇔ φ = 90°.", h: "cos 90° = 0." },
 { q: "Vektory (1; 1/4) a (−2; −1/2) sú…", o: ["lineárne závislé", "lineárne nezávislé", "kolmé", "báza ℝ²"], e: "det = 1·(−1/2) − (1/4)·(−2) = 0; druhý je −2-násobok prvého.", h: "Vypočítaj determinant 2 × 2." },
 { q: "Koľko vektorov má báza ℝ³?", o: ["3", "2", "4", "ľubovoľne veľa"], e: "Dimenzia ℝ³ je 3.", h: "Dimenzia priestoru." },
 { q: "Vyjadri a = (1; 4) ako αu + βv pre u = (1; 1), v = (2; −1).", o: ["α = 3, β = −1", "α = −1, β = 3", "α = 1, β = 2", "α = 5, β = −2"], e: "α + 2β = 1, α − β = 4 ⇒ β = −1, α = 3.", h: "Zostav sústavu po zložkách." },
 { q: "Čo musí platiť navyše, aby ortogonálna báza bola ortonormálna?", o: ["všetky vektory majú veľkosť 1", "determinant je 0", "vektory sú rovnaké", "súčet vektorov je 0"], e: "Ortonormálna = ortogonálna a normovaná.", h: "„Normovaná“." },
 { q: "Tri vektory v ℝ³ majú determinant 0. Čo platí?", o: ["sú lineárne závislé a netvoria bázu", "tvoria ortonormálnu bázu", "sú navzájom kolmé", "sú nezávislé"], e: "det = 0 ⇔ závislé.", h: "Nulový determinant.", b: true }
]
},

/* ---------- L3 ---------- */
{
id: "l3", ch: 0, title: "Matice a determinanty", sub: "súčin, transpozícia, hodnosť, determinant",
lesson: [
 { h: "1. Matice a operácie", p: [
  "Matica typu m × n má m riadkov a n stĺpcov. Štvorcová má m = n (rád n). <b>Jednotková</b> I má na diagonále 1, inde 0; <b>nulová</b> 0 má všade 0. <b>Symetrická</b> Aᵀ = A, <b>antisymetrická</b> Aᵀ = −A, <b>diagonálna</b> má mimo diagonály nuly.",
  "Súčet a násobok číslom sa robia po prvkoch. <b>Transpozícia</b> Aᵀ vymení riadky a stĺpce.",
  "<b>Súčin</b> AB existuje, ak počet stĺpcov A = počet riadkov B; výsledok má typ (riadky A) × (stĺpce B). Prvok (AB)ᵢⱼ = i-tý riadok A „krát“ j-tý stĺpec B (skalárny súčin). Násobenie <b>nie je komutatívne</b>: AB ≠ BA vo všeobecnosti. Platí (AB)ᵀ = BᵀAᵀ.",
  "Cvičenie 3, príklad 2: A = " + mat([[-1, 2], [2, -4]]) + ", B = " + mat([[2, 2], [1, 1]]) + ". AB = " + mat([[0, 0], [0, 0]]) + ", ale BA = " + mat([[2, -4], [1, -2]]) + ". Súčin dvoch nenulových matíc môže byť nulový a AB ≠ BA."
 ], c: "Matica A je 2 × 3, B je 3 × 4. Aký typ má AB a existuje BA?", a: "AB je 2 × 4. BA neexistuje: B má 4 stĺpce, A len 2 riadky." },
 { h: "2. Hodnosť matice", p: [
  "<b>Hodnosť</b> (hodnost) h(A) je počet lineárne nezávislých riadkov. Zistíš ju <b>Gaussovou elimináciou</b> (Gaussova eliminační metoda, GEM): riadkovými úpravami (výmena riadkov, násobenie nenulovým číslom, pripočítanie násobku iného riadku) urobíš pod diagonálou nuly. Hodnosť = počet nenulových riadkov.",
  "Cvičenie 3, príklad 8b: riadky (2 6 3 8), (1 3 −5 −1), (−2 −6 10 2). Tretí je −2-násobok druhého, prvé dva nie sú násobky ⇒ h(A) = 2."
 ]},
 { h: "3. Determinant", p: [
  "Determinant má len štvorcová matica. 2 × 2: |a b; c d| = ad − bc. 3 × 3: <b>Sarrusovo pravidlo</b>: súčet súčinov na troch „hlavných“ diagonálach mínus súčet na troch „vedľajších“.",
  "Pre väčšie matice <b>rozvoj podľa riadku alebo stĺpca</b> (Laplace): det A = Σ (−1)<sup>i+j</sup>aᵢⱼ·Mᵢⱼ, kde Mᵢⱼ je determinant bez i-tého riadku a j-tého stĺpca. Oplatí sa rozvíjať podľa riadku s najviac nulami. Alebo GEM na trojuholníkový tvar: determinant = súčin diagonály (výmena riadkov mení znamienko).",
  "Matica je <b>regulárna</b> (regulární, má inverznú), ak det A ≠ 0; inak <b>singulárna</b>. Cvičenie 3, príklad 10c: det " + mat([[2, -2, 8], [4, 0, 6], [-3, 1, 1]]) + " = 64."
 ], c: "Vypočítaj det(2 3; 8 12).", a: "2·12 − 3·8 = 0, matica je singulárna." }
],
theory: [
 { h: "Operácie", items: ["Súčin: (m × n)(n × p) = m × p; (AB)ᵢⱼ = riadok i · stĺpec j.", "AB ≠ BA; (AB)ᵀ = BᵀAᵀ; AI = IA = A.", "Symetrická Aᵀ = A, antisymetrická Aᵀ = −A."] },
 { h: "Hodnosť a determinant", items: ["h(A) = počet nenulových riadkov po GEM.", "2 × 2: ad − bc; 3 × 3: Sarrus; väčšie: rozvoj alebo GEM.", "det ≠ 0 ⇔ regulárna ⇔ existuje A⁻¹."] }
],
traps: ["AB ≠ BA; poradie pri násobení sa nesmie meniť.", "Súčin existuje len pri zhode „vnútorných“ rozmerov.", "Sarrus platí len pre 3 × 3.", "Výmena dvoch riadkov zmení znamienko determinantu."],
examples: [
 { t: "Cvičenie 3, príklad 5.i: A = (2 −1; −3 3), urči A².", s: [
  "Karta <b>Súčin matíc</b>: A² = A·A, prvok = riadok · stĺpec.",
  "(1,1): 2·2 + (−1)(−3) = 7; (1,2): 2(−1) + (−1)·3 = −5.",
  "(2,1): −3·2 + 3(−3) = −15; (2,2): (−3)(−1) + 3·3 = 12.",
  "A² = " + mat([[7, -5], [-15, 12]]) + "."] },
 { t: "Cvičenie 3, príklad 10: determinanty (d) A = (3 4 −5; 8 7 −2; 2 −1 8) a (e) A = (6 4 −2; 1 2 3; −2 3 3).", s: [
  "Karta <b>Determinant 3 × 3 (Sarrus)</b>.",
  "(d): 3·7·8 + 4·(−2)·2 + (−5)·8·(−1) − [(−5)·7·2 + 3·(−2)·(−1) + 4·8·8] = 192 − 192 = 0.",
  "(e): 6·2·3 + 4·3·(−2) + (−2)·1·3 − [(−2)·2·(−2) + 6·3·3 + 4·1·3] = 6 − 74 = −68.",
  "(d) je singulárna (det = 0), (e) regulárna."] },
 { t: "Cvičenie 3, príklad 11a: pre aké a je A = (1 0 2; 3 −4 a; 2 5 8) regulárna?", s: [
  "Regulárna ⇔ det A ≠ 0.",
  "Sarrus: 1·(−4)·8 + 0 + 2·3·5 − [2·(−4)·2 + 1·a·5 + 0] = −32 + 30 + 16 − 5a = 14 − 5a.",
  "14 − 5a ≠ 0 ⇒ a ≠ 14/5."] },
 { t: "Cvičenie 3, príklad 12: inverzná matica k A = (1 2; 3 4).", s: [
  "Karta <b>Inverzná matica 2 × 2</b>: A⁻¹ = (1/det A)·(d −b; −c a).",
  "det A = 1·4 − 2·3 = −2.",
  "A⁻¹ = (−1/2)·" + mat([[4, -2], [-3, 1]]) + " = " + mat([[-2, 1], ["3/2", "−1/2"]]) + ".",
  "Kontrola: A·A⁻¹ = I."] }
],
formulas: [
 { n: "Súčin matíc", f: "(AB)ᵢⱼ = Σₖ aᵢₖ·bₖⱼ;  (m × n)·(n × p) = m × p", w: "Prvok súčinu = i-tý riadok A krát j-tý stĺpec B.", v: [["aᵢₖ", "prvok A v riadku i, stĺpci k", "—"], ["m, n, p", "rozmery matíc", "—"]] },
 { n: "Transpozícia", f: "(Aᵀ)ᵢⱼ = aⱼᵢ,  (AB)ᵀ = BᵀAᵀ,  (Aᵀ)ᵀ = A", w: "Riadky sa stanú stĺpcami.", v: [["Aᵀ", "transponovaná matica", "—"]] },
 { n: "Typy matíc", f: "jednotková I · symetrická Aᵀ = A · antisymetrická Aᵀ = −A · diagonálna", w: "Pomenovanie matíc.", v: [] },
 { n: "Hodnosť", f: "h(A) = počet nenulových riadkov po GEM", w: "Počet lineárne nezávislých riadkov.", v: [["h(A)", "hodnosť", "—"]] },
 { n: "Determinant 2 × 2", f: "det(a b; c d) = ad − bc", w: "Determinant malej matice.", v: [] },
 { n: "Determinant 3 × 3 (Sarrus)", f: "a₁₁a₂₂a₃₃ + a₁₂a₂₃a₃₁ + a₁₃a₂₁a₃₂ − a₁₃a₂₂a₃₁ − a₁₁a₂₃a₃₂ − a₁₂a₂₁a₃₃", w: "Tri diagonály „dole“ mínus tri „hore“.", v: [] },
 { n: "Rozvoj determinantu", f: "det A = Σⱼ (−1)<sup>i+j</sup>·aᵢⱼ·Mᵢⱼ", w: "Rozvoj podľa i-tého riadku; Mᵢⱼ je determinant bez riadku i a stĺpca j.", v: [["Mᵢⱼ", "minor", "—"]] },
 { n: "Inverzná matica 2 × 2", f: "A⁻¹ = (1/det A)·(d −b; −c a)", w: "Vymeníš diagonálu, zmeníš znamienka vedľajšej, vydelíš determinantom.", v: [["det A", "determinant, musí byť ≠ 0", "—"]], x: ["A·A⁻¹ = A⁻¹·A = I"] },
 { n: "Regulárna matica", f: "det A ≠ 0 ⇔ existuje A⁻¹ ⇔ h(A) = n", w: "Kedy má štvorcová matica inverznú.", v: [] }
],
explain: { q: "Vysvetli, prečo pri maticiach väčšinou neplatí AB = BA, a ukáž to na príklade.", keys: ["Prvok AB je riadok A krát stĺpec B, prvok BA riadok B krát stĺpec A", "To sú iné kombinácie čísel", "Napr. A = (−1 2; 2 −4), B = (2 2; 1 1): AB je nulová, BA nie", "Preto sa pri násobení matíc nesmie meniť poradie"] },
quiz: [
 { q: "Matica A je typu 2 × 3 a B typu 3 × 2. Aký typ má AB?", o: ["2 × 2", "3 × 3", "2 × 3", "neexistuje"], e: "(2 × 3)(3 × 2) = 2 × 2.", h: "Vonkajšie rozmery dajú typ výsledku." },
 { q: "Aký je determinant matice (2 3; 8 12)?", o: ["0", "48", "−24", "24"], e: "2·12 − 3·8 = 24 − 24 = 0.", h: "ad − bc." },
 { q: "Čo platí pre transpozíciu súčinu?", o: ["(AB)ᵀ = BᵀAᵀ", "(AB)ᵀ = AᵀBᵀ", "(AB)ᵀ = AB", "(AB)ᵀ = BA"], e: "Poradie sa pri transpozícii súčinu otočí.", h: "Ako pri inverznej matici súčinu." },
 { q: "Kedy má štvorcová matica inverznú maticu?", o: ["keď det A ≠ 0", "keď det A = 0", "keď je symetrická", "vždy"], e: "Regulárna matica ⇔ det ≠ 0.", h: "Pri det = 0 by sa delilo nulou." },
 { q: "Ako sa zmení determinant, keď vymeníš dva riadky?", o: ["zmení znamienko", "nezmení sa", "bude nulový", "zdvojnásobí sa"], e: "Výmena riadkov = násobenie −1.", h: "Vlastnosti determinantu." },
 { q: "Riadky matice sú (2 6 3 8), (1 3 −5 −1), (−2 −6 10 2). Aká je jej hodnosť?", o: ["2", "3", "1", "4"], e: "Tretí riadok = −2 × druhý, prvé dva sú nezávislé.", h: "Hľadaj riadok, ktorý je násobkom iného." },
 { q: "Čo je antisymetrická matica?", o: ["Aᵀ = −A", "Aᵀ = A", "A = I", "má nuly mimo diagonály"], e: "Diagonála antisymetrickej matice je nulová.", h: "Transpozícia zmení znamienko." },
 { q: "Je matica (1 0 2; 3 −4 a; 2 5 8) regulárna pre a = 14/5?", o: ["nie, det = 14 − 5a = 0", "áno, det = 14", "áno vždy", "nedá sa rozhodnúť"], e: "det A = 14 − 5a, pre a = 14/5 je nulový.", h: "Vypočítaj determinant ako funkciu a.", b: true }
]
},

/* ---------- L4 ---------- */
{
id: "l4", ch: 0, title: "Sústavy lineárnych rovníc", sub: "inverzná matica, Cramer, GEM",
lesson: [
 { h: "1. Maticový zápis", p: [
  "Sústavu a₁₁x + a₁₂y = b₁, a₂₁x + a₂₂y = b₂ zapíšeš ako <b>A·x = b</b>: A je matica koeficientov, x vektor neznámych, b pravé strany. Matica (A|b) s pripojeným stĺpcom b je <b>rozšírená matica</b> (rozšířená matice).",
  "Z predošlých levelov poznáš determinant a inverznú maticu. Pre sústavy sú tri metódy: inverzná matica, Cramerovo pravidlo a Gaussova eliminácia."
 ]},
 { h: "2. Inverzná matica a Cramerovo pravidlo", p: [
  "Ak je A regulárna (det A ≠ 0), z Ax = b vynásobením A⁻¹ zľava: <span class=\"fm\">x = A⁻¹·b</span>Cvičenie 4, príklad 1a: 2x − y = 3, x + y = 12. A = (2 −1; 1 1), det A = 3, A⁻¹ = (1/3)(1 1; −1 2), x = A⁻¹b = (1/3)(15; 21) = (5; 7).",
  "<b>Cramerovo pravidlo</b>: x = D<sub>x</sub>/D, y = D<sub>y</sub>/D (z = D<sub>z</sub>/D), kde D = det A a D<sub>x</sub> je determinant, v ktorom stĺpec pri x nahradíš pravými stranami b. Funguje len pri D ≠ 0.",
  "Cvičenie 4, príklad 2a: 8x − 3y = −12, 3x + 2y = 33. D = 16 + 9 = 25, D<sub>x</sub> = (−12)·2 − (−3)·33 = 75, D<sub>y</sub> = 8·33 − 3·(−12) = 300. x = 3, y = 12."
 ], c: "Kedy sa Cramerovo pravidlo nedá použiť?", a: "Keď D = det A = 0: sústava má buď nekonečne veľa riešení, alebo žiadne." },
 { h: "3. Gaussova eliminácia a počet riešení", p: [
  "<b>GEM</b>: rozšírenú maticu (A|b) upravíš riadkovými úpravami na stupňovitý tvar (pod diagonálou nuly) a riešiš odspodu dosadzovaním. Funguje vždy, aj keď A nie je štvorcová.",
  "<b>Frobeniova veta</b>: sústava má riešenie práve vtedy, keď h(A) = h(A|b). Ak h(A) = h(A|b) = n (počet neznámych), riešenie je <b>jediné</b>; ak je hodnosť menšia, je <b>nekonečne veľa</b> riešení s n − h parametrami. Ak h(A) &lt; h(A|b), sústava <b>nemá riešenie</b> (objaví sa riadok 0 = c ≠ 0).",
  "Homogénna sústava (b = 0) má vždy aspoň nulové riešenie; nenulové má práve vtedy, keď det A = 0."
 ], c: "Po GEM vyjde riadok (0 0 0 | 5). Čo to znamená?", a: "0 = 5 je spor, sústava nemá riešenie (h(A) &lt; h(A|b))." }
],
theory: [
 { h: "Metódy", items: ["Ax = b; rozšírená matica (A|b).", "x = A⁻¹b pri det A ≠ 0.", "Cramer: xᵢ = Dᵢ/D, Dᵢ = stĺpec i nahradený b.", "GEM: stupňovitý tvar, spätné dosadenie."] },
 { h: "Počet riešení (Frobenius)", items: ["h(A) = h(A|b) = n: jediné riešenie.", "h(A) = h(A|b) &lt; n: nekonečne veľa (n − h parametrov).", "h(A) &lt; h(A|b): žiadne riešenie."] }
],
traps: ["V Cramerovom pravidle nahrádzaš stĺpec, nie riadok.", "Pri D = 0 Cramer nepoužiješ, rozhodne GEM.", "Pri GEM uprav celý riadok vrátane pravej strany."],
examples: [
 { t: "Cvičenie 4, príklad 1b: inverznou maticou vyrieš y − z = −1, 2x − y + 2z = 6, 4x − 4y + 5z = 11.", s: [
  "Karta <b>Riešenie inverznou maticou</b>: x = A⁻¹b, A = " + mat([[0, 1, -1], [2, -1, 2], [4, -4, 5]]) + ", b = (−1; 6; 11).",
  "det A = 0 + 8 + 8 − (4 + 0 + 10) = 2 ≠ 0.",
  "A⁻¹ = (1/2)·" + mat([[3, -1, 1], [-2, 4, -2], [-4, 4, -2]]) + " (adjungovaná matica / det).",
  "x = A⁻¹b = (1/2)·(−3 − 6 + 11; 2 + 24 − 22; 4 + 24 − 22) = (1; 2; 3)."] },
 { t: "Cvičenie 4, príklad 2c: Cramerom vyrieš 2x − 3y + z = 0, x + 2y − z = 3, 2x + y + z = 12.", s: [
  "Karta <b>Cramerovo pravidlo</b>.",
  "D = det(2 −3 1; 1 2 −1; 2 1 1) = 4 + 6 + 1 − (4 − 2 − 3) = 12.",
  "D<sub>x</sub> = det(0 −3 1; 3 2 −1; 12 1 1) = 24, D<sub>y</sub> = det(2 0 1; 1 3 −1; 2 12 1) = 36, D<sub>z</sub> = det(2 −3 0; 1 2 3; 2 1 12) = 60.",
  "x = 24/12 = 2, y = 36/12 = 3, z = 60/12 = 5."] },
 { t: "Cvičenie 4, príklad 3a: GEM pre x + y − z = −1, 2x − y + 2z = 8, x − 3y + 2z = 3.", s: [
  "Karta <b>GEM</b>: rozšírená matica " + mat([[1, 1, -1, "|", -1], [2, -1, 2, "|", 8], [1, -3, 2, "|", 3]]) + ".",
  "R₂ − 2R₁: (0 −3 4 | 10); R₃ − R₁: (0 −4 3 | 4).",
  "3R₃ − 4R₂: (0 0 −7 | −28) ⇒ z = 4.",
  "−3y + 16 = 10 ⇒ y = 2; x + 2 − 4 = −1 ⇒ x = 1. Riešenie (1; 2; 4)."] }
],
formulas: [
 { n: "Maticový zápis", f: "A·x = b,  rozšírená matica (A|b)", w: "Sústavu zapíšeš maticou koeficientov a pravými stranami.", v: [["A", "matica koeficientov", "—"], ["x", "vektor neznámych", "—"], ["b", "pravé strany", "—"]] },
 { n: "Riešenie inverznou maticou", f: "x = A⁻¹·b", w: "Keď det A ≠ 0.", v: [["A⁻¹", "inverzná matica", "—"]], x: ["b = A·x (kontrola)"] },
 { n: "Cramerovo pravidlo", f: "x = Dₓ/D,  y = D<sub>y</sub>/D,  z = D<sub>z</sub>/D", w: "Pri D = det A ≠ 0; Dₓ má stĺpec pri x nahradený pravými stranami.", v: [["D", "determinant matice sústavy", "—"], ["Dₓ, D<sub>y</sub>, D<sub>z</sub>", "determinanty s nahradeným stĺpcom", "—"]], x: ["Dₓ = x·D"] },
 { n: "GEM", f: "(A|b) → stupňovitý tvar → spätné dosadenie", w: "Riadkové úpravy: výmena, násobenie, pripočítanie násobku iného riadku.", v: [] },
 { n: "Frobeniova veta", f: "h(A) = h(A|b) = n: jediné · h(A) = h(A|b) &lt; n: nekonečne veľa · h(A) &lt; h(A|b): žiadne", w: "Koľko riešení má sústava.", v: [["n", "počet neznámych", "—"], ["h", "hodnosť", "—"]] },
 { n: "Inverzná matica 2 × 2", f: "A⁻¹ = (1/det A)·(d −b; −c a)", w: "Na riešenie sústavy dvoch rovníc inverznou maticou.", v: [] },
 { n: "Determinant 2 × 2 a 3 × 3", f: "ad − bc;  Sarrus pre 3 × 3", w: "Na Cramerovo pravidlo a test regularity.", v: [] }
],
explain: { q: "Vysvetli, ako Cramerovým pravidlom vyriešiš sústavu dvoch rovníc a kedy to nejde.", keys: ["Vypočítam D = det A z koeficientov", "Dₓ dostanem, keď stĺpec pri x nahradím pravými stranami, podobne D<sub>y</sub>", "x = Dₓ/D, y = D<sub>y</sub>/D", "Keď D = 0, Cramer nejde: sústava má nekonečne veľa riešení alebo žiadne"] },
quiz: [
 { q: "Ako vypočítaš Dₓ v Cramerovom pravidle?", o: ["stĺpec koeficientov pri x nahradíš pravými stranami", "riadok s x nahradíš pravými stranami", "vynecháš stĺpec pri x", "vynásobíš D číslom x"], e: "Nahrádza sa stĺpec príslušnej neznámej.", h: "Stĺpec, nie riadok." },
 { q: "Sústava 2x − y = 3, x + y = 12 má riešenie", o: ["x = 5, y = 7", "x = 7, y = 5", "x = 3, y = 9", "x = 4, y = 8"], e: "Sčítaním 3x = 15 ⇒ x = 5, y = 7.", h: "Sčítaj rovnice." },
 { q: "Kedy má sústava jediné riešenie (Frobenius)?", o: ["h(A) = h(A|b) = počet neznámych", "h(A) &lt; h(A|b)", "h(A) = h(A|b) &lt; počet neznámych", "keď det A = 0"], e: "Rovnaká hodnosť a plná hodnosť.", h: "Porovnaj hodnosti a počet neznámych." },
 { q: "Po GEM vyjde riadok (0 0 0 | 5). Koľko riešení má sústava?", o: ["žiadne", "jediné", "nekonečne veľa", "dve"], e: "0 = 5 je spor.", h: "Čo znamená rovnica 0 = 5?" },
 { q: "Čo platí pre homogénnu sústavu Ax = 0 s det A ≠ 0?", o: ["má len nulové riešenie", "nemá riešenie", "má nekonečne veľa riešení", "má dve riešenia"], e: "Jediné riešenie, a to x = 0.", h: "Nulové riešenie má vždy." },
 { q: "Sústava 8x − 3y = −12, 3x + 2y = 33. Aké je D?", o: ["25", "7", "−25", "16"], e: "D = 8·2 − (−3)·3 = 16 + 9 = 25.", h: "Determinant koeficientov ad − bc." },
 { q: "Kedy sa nedá použiť x = A⁻¹b?", o: ["keď det A = 0", "keď je A symetrická", "keď b = 0", "keď A je 2 × 2"], e: "Singulárna matica nemá inverznú.", h: "Kedy neexistuje A⁻¹?", b: true }
]
},
/* ---------- L5 ---------- */
{
id: "l5", ch: 1, title: "Limita a spojitosť", sub: "jednostranné limity, typy 0/0, ∞/∞, a/0",
lesson: [
 { h: "1. Čo je limita", p: [
  "<b>Limita</b> lim<sub>x→a</sub> f(x) = L hovorí, ku ktorému číslu sa blížia hodnoty f(x), keď sa x blíži k a. Samotná hodnota f(a) o limite nerozhoduje. <b>Jednostranné limity</b>: zľava (zleva) x → a⁻ a sprava (zprava) x → a⁺. Limita existuje práve vtedy, keď sa obe jednostranné rovnajú.",
  "Cvičenie 5, príklad 1b: f(x) = 1/x. lim<sub>x→0⁺</sub> 1/x = +∞, lim<sub>x→0⁻</sub> 1/x = −∞, preto lim<sub>x→0</sub> 1/x neexistuje; lim<sub>x→±∞</sub> 1/x = 0. Pre f(x) = x² sú všetky limity v nule 0 a v ±∞ sú +∞.",
  "Ak je f v bode a <b>spojitá</b>, limitu dostaneš dosadením: lim<sub>x→3</sub> (1 − x)/(x − 2) = (1 − 3)/(3 − 2) = −2. Elementárne funkcie sú spojité na celom svojom definičnom obore."
 ], c: "Aká je lim<sub>x→π/2⁻</sub> tg x?", a: "+∞. Zľava tg x rastie do nekonečna, sprava je limita −∞, takže obojstranná limita v π/2 neexistuje." },
 { h: "2. Limity elementárnych funkcií a počítanie s nekonečnom", p: [
  "Na krajoch definičného oboru: lim<sub>x→−∞</sub> eˣ = 0, lim<sub>x→∞</sub> eˣ = ∞, lim<sub>x→0⁺</sub> ln x = −∞, lim<sub>x→±∞</sub> arctg x = ±π/2, lim<sub>x→∞</sub> arccotg x = 0, lim<sub>x→−∞</sub> arccotg x = π. lim<sub>x→∞</sub> sin x neexistuje, hodnoty stále kmitajú.",
  "Počítanie: a/(±∞) = 0, ∞ + a = ∞, a·∞ = ±∞ pre a ≠ 0, a/0⁺ = +∞ a a/0⁻ = −∞ pre a &gt; 0. <b>Neurčité výrazy</b> 0/0, ∞/∞, ∞ − ∞, 0·∞, 1<sup>∞</sup>, 0⁰, ∞⁰ nemajú jednoznačný výsledok, výraz treba upraviť.",
  "<b>Ohraničená krát nulová</b> je nulová. Cvičenie 5, príklad 3b: sin x / x = sin x · (1/x) → 0 pre x → ∞, lebo |sin x| ≤ 1. Pozor, pre x → 0 platí iná známa limita: lim<sub>x→0</sub> sin x / x = 1."
 ], c: "Aká je lim<sub>x→∞</sub> cos²x / x?", a: "0, lebo cos²x je ohraničený (medzi 0 a 1) a 1/x → 0 (cvičenie 5, príklad 4m)." },
 { h: "3. Typ 0/0: rozklad, krátenie, racionalizácia", p: [
  "Ak po dosadení vyjde 0/0, čitateľ aj menovateľ majú spoločný činiteľ (x − a). Rozlož ich a skráť: lim<sub>x→2</sub> (x² − 4)/(x − 2) = lim (x − 2)(x + 2)/(x − 2) = lim (x + 2) = 4.",
  "Cvičenie 5, príklad 4b: (x³ − 1)/(x⁴ − 1) = (x − 1)(x² + x + 1)/((x − 1)(x + 1)(x² + 1)), po skrátení a dosadení x = 1 dostaneš 3/(2·2) = 3/4.",
  "Pri odmocninách <b>racionalizuj</b>: vynásob aj vydeľ súčtom odmocnín, lebo (√A − √B)(√A + √B) = A − B. Príklad 4p: (√(2 + x) − √2)/x = (2 + x − 2)/(x(√(2 + x) + √2)) = 1/(√(2 + x) + √2) → 1/(2√2) = √2/4."
 ], c: "Aká je lim<sub>x→−1</sub> (x² − 1)/(x² + 3x + 2)?", a: "(x − 1)(x + 1)/((x + 1)(x + 2)) = (x − 1)/(x + 2) → −2/1 = −2 (príklad 4i)." },
 { h: "4. Typ ∞/∞, typ a/0 a spojitosť", p: [
  "Racionálna funkcia pre x → ±∞: vydeľ čitateľ aj menovateľ najvyššou mocninou menovateľa. Rozhodujú stupne: čitateľ nižší ⇒ 0; rovnaké ⇒ podiel koeficientov pri najvyšších mocninách; čitateľ vyšší ⇒ ±∞.",
  "Príklady 4d–4f: (x² − 5x + 1)/(3x + 7) → ∞; (2x² + x + 3)/(x³ − 8x + 5) → 0; (4x³ + x + 2)/(1 + 2x − 3x²) → −∞, lebo 4x³/(−3x²) = −4x/3.",
  "<b>Typ a/0</b> (a ≠ 0) dáva ±∞, znamienko určíš z jednostranných limít. Príklady 4t, 4u: (x + 1)/(x − 1) → 2/0⁺ = +∞ pre x → 1⁺ a 2/0⁻ = −∞ pre x → 1⁻.",
  "Funkcia je <b>spojitá</b> v bode a, ak lim<sub>x→a</sub> f(x) = f(a); <b>spojitá zľava (sprava)</b>, ak to platí pre limitu zľava (sprava). Príklad 5c: f(x) = x² pre x ≤ 1 a 2x pre x &gt; 1. Zľava 1 = f(1), sprava 2 ≠ 1, takže v bode 1 je spojitá len zľava."
 ], c: "Je f(x) = |arctg(1/x)| pre x ≠ 0, f(0) = 1 spojitá v nule?", a: "Nie. Obe jednostranné limity sú π/2 (arctg(±∞) = ±π/2, potom absolútna hodnota), ale f(0) = 1 ≠ π/2." }
],
theory: [
 { h: "Výpočet limity", items: ["Spojitá funkcia: dosadíš.", "0/0: rozklad a krátenie alebo racionalizácia.", "∞/∞ pri racionálnej funkcii: porovnaj stupne.", "a/0: ±∞, znamienko z jednostranných limít."] },
 { h: "Spojitosť a neurčité výrazy", items: ["Limita existuje ⇔ limita zľava = limita sprava.", "Spojitá v a ⇔ lim f(x) = f(a).", "Neurčité: 0/0, ∞/∞, ∞ − ∞, 0·∞, 1<sup>∞</sup>, 0⁰, ∞⁰.", "Ohraničená krát nulová → 0."] }
],
traps: ["Hodnota f(a) neovplyvní limitu v bode a.", "1<sup>∞</sup> nie je 1, je to neurčitý výraz.", "sin x / x → 1 pre x → 0, ale → 0 pre x → ∞.", "Pri a/0 vždy over znamienko zľava aj sprava."],
examples: [
 { t: "Cvičenie 5, príklad 4a, 4b: lim<sub>x→2</sub> (x² − 4)/(x − 2) a lim<sub>x→1</sub> (x³ − 1)/(x⁴ − 1).", s: [
  "Karta <b>Typ 0/0: rozklad a krátenie</b>: dosadenie dá 0/0.",
  "4a: x² − 4 = (x − 2)(x + 2), po skrátení lim<sub>x→2</sub> (x + 2) = 4.",
  "4b: x³ − 1 = (x − 1)(x² + x + 1), x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x² + 1).",
  "Po skrátení (x² + x + 1)/((x + 1)(x² + 1)), dosaď x = 1: 3/(2·2) = 3/4."] },
 { t: "Cvičenie 5, príklad 4d, 4e, 4f: racionálne funkcie pre x → ∞.", s: [
  "Karta <b>Typ ∞/∞ pri racionálnej funkcii</b>: porovnaj stupne.",
  "4d: (x² − 5x + 1)/(3x + 7): stupeň 2 &gt; 1, x²/(3x) = x/3 → ∞.",
  "4e: (2x² + x + 3)/(x³ − 8x + 5): stupeň 2 &lt; 3 ⇒ 0.",
  "4f: (4x³ + x + 2)/(1 + 2x − 3x²): 4x³/(−3x²) = −4x/3 → −∞."] },
 { t: "Cvičenie 5, príklad 4h: lim<sub>x→∞</sub> x(√(x² + 1) − x).", s: [
  "V zátvorke je typ ∞ − ∞. Karta <b>Racionalizácia</b>: vynásob a vydeľ (√(x² + 1) + x).",
  "x(√(x² + 1) − x) = x(x² + 1 − x²)/(√(x² + 1) + x) = x/(√(x² + 1) + x).",
  "Vydeľ čitateľ aj menovateľ x: 1/(√(1 + 1/x²) + 1) → 1/(1 + 1) = 1/2."] },
 { t: "Cvičenie 5, príklad 4s, 4t, 4u: x/(x − 1) pre x → 1⁺ a (x + 1)/(x − 1) pre x → 1⁺ a 1⁻.", s: [
  "Karta <b>Typ a/0</b>: čitateľ sa blíži k 1, resp. 2, menovateľ k 0.",
  "x → 1⁺: x − 1 je malé kladné ⇒ x/(x − 1) → 1/0⁺ = +∞ a (x + 1)/(x − 1) → 2/0⁺ = +∞.",
  "x → 1⁻: x − 1 je malé záporné ⇒ (x + 1)/(x − 1) → 2/0⁻ = −∞.",
  "Jednostranné limity sa líšia, lim<sub>x→1</sub> (x + 1)/(x − 1) neexistuje."] },
 { t: "Cvičenie 5, príklad 4k: lim<sub>x→∞</sub> ((x² + 2)/(2x² + 1))<sup>x²</sup>.", s: [
  "Základ: (x² + 2)/(2x² + 1) → 1/2 (karta <b>Typ ∞/∞</b>, rovnaké stupne).",
  "Exponent x² → ∞.",
  "(1/2)<sup>∞</sup> = 0, lebo základ je menší ako 1. Nie je to neurčitý výraz 1<sup>∞</sup>."] },
 { t: "Cvičenie 5, príklad 5c: je f(x) = x² pre x ≤ 1 a f(x) = 2x pre x &gt; 1 spojitá?", s: [
  "Karta <b>Spojitosť</b>: porovnaj f(1) s jednostrannými limitami.",
  "f(1) = 1² = 1; zľava lim<sub>x→1⁻</sub> x² = 1; sprava lim<sub>x→1⁺</sub> 2x = 2.",
  "Zľava 1 = f(1) ⇒ spojitá zľava; sprava 2 ≠ 1 ⇒ nie je spojitá sprava.",
  "V ostatných bodoch je spojitá, x² aj 2x sú spojité funkcie."] }
],
formulas: [
 { n: "Jednostranné limity", f: "lim<sub>x→a</sub> f(x) = L ⇔ lim<sub>x→a⁻</sub> f(x) = lim<sub>x→a⁺</sub> f(x) = L", w: "Limita existuje, len keď sa limita zľava a sprava rovnajú.", v: [["a", "bod, ku ktorému sa x blíži", "—"], ["L", "hodnota limity", "—"]] },
 { n: "Spojitosť", f: "f je spojitá v a ⇔ lim<sub>x→a</sub> f(x) = f(a)", w: "Elementárne funkcie sú spojité na definičnom obore, limitu v takom bode dostaneš dosadením. Zľava/sprava platí s jednostrannou limitou.", v: [["f(a)", "funkčná hodnota v bode a", "—"]] },
 { n: "Počítanie s nekonečnom", f: "a/(±∞) = 0 · ∞ + a = ∞ · a·∞ = ±∞ (a ≠ 0) · a/0⁺ = +∞, a/0⁻ = −∞ (a &gt; 0)", w: "Výrazy, ktoré majú jednoznačný výsledok.", v: [] },
 { n: "Neurčité výrazy", f: "0/0 · ∞/∞ · ∞ − ∞ · 0·∞ · 1<sup>∞</sup> · 0⁰ · ∞⁰", w: "Výsledok nevieš povedať hneď, výraz treba upraviť.", v: [] },
 { n: "Typ 0/0: rozklad a krátenie", f: "a² − b² = (a − b)(a + b) · a³ − b³ = (a − b)(a² + ab + b²) · x² + px + q = (x − x₁)(x − x₂)", w: "Čitateľ aj menovateľ majú koreň a, skráť (x − a) a dosaď.", v: [["x₁, x₂", "korene trojčlena (x₁ + x₂ = −p, x₁x₂ = q)", "—"]] },
 { n: "Racionalizácia", f: "(√A − √B)(√A + √B) = A − B", w: "Pri rozdiele odmocnín vynásob aj vydeľ súčtom odmocnín.", v: [["A, B", "výrazy pod odmocninou", "—"]] },
 { n: "Typ ∞/∞ pri racionálnej funkcii", f: "lim<sub>x→±∞</sub> (aₘxᵐ + …)/(bₙxⁿ + …) = 0 (m &lt; n) · aₘ/bₙ (m = n) · ±∞ (m &gt; n)", w: "Rozhoduje najvyššia mocnina v čitateli a v menovateli.", v: [["m, n", "stupeň čitateľa a menovateľa", "—"], ["aₘ, bₙ", "koeficienty pri najvyšších mocninách", "—"]], x: ["m &gt; n: znamienko ako (aₘ/bₙ)·x<sup>m−n</sup> v danom smere"] },
 { n: "Typ a/0", f: "a/0 (a ≠ 0) ⇒ ±∞; znamienko podľa a a podľa znamienka menovateľa zľava/sprava", w: "Vyšetri limitu zľava aj sprava.", v: [] },
 { n: "Limity elementárnych funkcií", f: "lim<sub>x→−∞</sub> eˣ = 0 · lim<sub>x→0⁺</sub> ln x = −∞ · arctg x → ±π/2 (x → ±∞) · arccotg x → 0 (x → ∞), π (x → −∞) · tg x → +∞ (x → π/2⁻), −∞ (x → π/2⁺)", w: "Hodnoty na krajoch definičného oboru.", v: [] },
 { n: "Známe limity", f: "lim<sub>x→0</sub> sin x / x = 1 · ohraničená · (funkcia → 0) → 0", w: "Pre x → ∞ je sin x / x → 0 (ohraničená krát nulová).", v: [] }
],
explain: { q: "Vysvetli, ako vypočítaš lim<sub>x→3</sub> (x² − 9)/(x − 3).", keys: ["Dosadenie dá 0/0, je to neurčitý výraz", "Čitateľ rozložím: x² − 9 = (x − 3)(x + 3)", "Skrátim (x − 3), pri limite je x ≠ 3", "Zostane x + 3, dosadím: 6"] },
quiz: [
 { q: "Aká je lim<sub>x→2</sub> (x² − 4)/(x − 2)?", o: ["4", "0", "neexistuje", "2"], e: "(x − 2)(x + 2)/(x − 2) = x + 2 → 4.", h: "Rozlož čitateľ a skráť." },
 { q: "Aká je lim<sub>x→∞</sub> (2x² + x + 3)/(x³ − 8x + 5)?", o: ["0", "2", "∞", "−∞"], e: "Stupeň čitateľa 2 je menší ako stupeň menovateľa 3.", h: "Porovnaj stupne." },
 { q: "Aká je lim<sub>x→∞</sub> arctg x?", o: ["π/2", "∞", "0", "π"], e: "arctg má obor hodnôt (−π/2; π/2) a pre x → ∞ sa blíži k π/2.", h: "Obor hodnôt arctg." },
 { q: "Aká je lim<sub>x→∞</sub> sin x / x?", o: ["0", "1", "neexistuje", "∞"], e: "Ohraničená (sin x) krát nulová (1/x) je nulová. Výsledok 1 platí pre x → 0.", h: "|sin x| ≤ 1." },
 { q: "Ktorý výraz nie je neurčitý?", o: ["1/∞", "0/0", "1<sup>∞</sup>", "∞ − ∞"], e: "1/∞ = 0. Ostatné sú neurčité výrazy.", h: "Ktorý má jednoznačný výsledok?" },
 { q: "Aká je lim<sub>x→1⁻</sub> (x + 1)/(x − 1)?", o: ["−∞", "+∞", "2", "0"], e: "Čitateľ → 2, menovateľ → 0⁻ (x &lt; 1): 2/0⁻ = −∞.", h: "Znamienko menovateľa zľava." },
 { q: "Kedy je f spojitá v bode a?", o: ["keď lim<sub>x→a</sub> f(x) = f(a)", "keď je f(a) definované", "keď existuje limita zľava", "keď f(a) = 0"], e: "Limita musí existovať a rovnať sa funkčnej hodnote.", h: "Porovnáva sa limita s f(a)." },
 { q: "Aká je lim<sub>x→0</sub> (√(2 + x) − √2)/x?", o: ["√2/4", "0", "√2", "neexistuje"], e: "Racionalizácia: 1/(√(2 + x) + √2) → 1/(2√2) = √2/4.", h: "Vynásob aj vydeľ (√(2 + x) + √2)." },
 { q: "Aká je lim<sub>x→∞</sub> ((x² + 2)/(2x² + 1))<sup>x²</sup>?", o: ["0", "1", "1/2", "∞"], e: "Základ → 1/2 &lt; 1, exponent → ∞, (1/2)<sup>∞</sup> = 0.", h: "Najprv limita základu.", b: true }
]
},

/* ---------- L6 ---------- */
{
id: "l6", ch: 1, title: "Derivácia", sub: "pravidlá, zložená funkcia, dotyčnica, diferenciál, Taylor",
lesson: [
 { h: "1. Derivácia a jej význam", p: [
  "<b>Derivácia</b> (derivace) f′(x₀) je smernica dotyčnice (tečny) ku grafu v bode x₀, teda rýchlosť zmeny funkcie. Definícia: <span class=\"fm\">f′(x₀) = lim<sub>h→0</sub> (f(x₀ + h) − f(x₀))/h</span>",
  "Cvičenie 6, príklad 1a z definície: ((x + h)² − x²)/h = (2xh + h²)/h = 2x + h → 2x, teda (x²)′ = 2x.",
  "V praxi sa nederivuje z definície, ale podľa pravidiel a tabuľky základných derivácií (karty Vzorce). Odmocniny a zlomky prepíš na mocniny: √x = x<sup>1/2</sup>, x√x = x<sup>3/2</sup>, 8/x = 8x<sup>−1</sup>."
 ], c: "Aká je derivácia f(x) = 3x² − 8/x + 12?", a: "6x + 8/x². (8x⁻¹)′ = −8x⁻², mínus pred zlomkom dá plus; konštanta 12 má deriváciu 0." },
 { h: "2. Pravidlá derivovania", p: [
  "(c·f)′ = c·f′, (f ± g)′ = f′ ± g′, <b>súčin</b> (f·g)′ = f′g + fg′, <b>podiel</b> (f/g)′ = (f′g − fg′)/g².",
  "Cvičenie 6, príklad 2b: (sin x · ln x)′ = cos x · ln x + sin x · 1/x.",
  "Príklad 2a: (3x² − 7√x + 4x√x − 8/x + 12)′ = 6x − 7/(2√x) + 6√x + 8/x²."
 ]},
 { h: "3. Zložená funkcia a vyššie derivácie", p: [
  "<b>Zložená funkcia</b>: [f(g(x))]′ = f′(g(x))·g′(x), derivuješ zvonka dnu a násobíš. sin(x⁴)′ = cos(x⁴)·4x³; (sin⁵x)′ = 5sin⁴x·cos x; sin⁵(x⁴)′ = 5sin⁴(x⁴)·cos(x⁴)·4x³ = 20x³sin⁴(x⁴)cos(x⁴).",
  "Príklad 2g: (cos(5x + 3) − 2e<sup>−x²</sup> + e<sup>1/π</sup>)′ = −5sin(5x + 3) + 4x·e<sup>−x²</sup>; e<sup>1/π</sup> je konštanta.",
  "<b>Druhá derivácia</b> f″ je derivácia f′. <b>n-tá derivácia</b>: hľadaj vzor. (sin ax)<sup>(n)</sup> = aⁿ sin(ax + nπ/2), teda sin → cos → −sin → −cos s periódou 4. Príklad 4a: 67 = 4·16 + 3, (sin 5x)<sup>(67)</sup> = −5⁶⁷cos 5x. Ďalej (e<sup>−x</sup>)<sup>(n)</sup> = (−1)ⁿe<sup>−x</sup> a (ln x)<sup>(n)</sup> = (−1)<sup>n−1</sup>(n − 1)!/xⁿ."
 ], c: "Aká je 4. derivácia sin 2x?", a: "2⁴ sin(2x + 4π/2) = 16 sin 2x (po štyroch deriváciách sa vráti sínus)." },
 { h: "4. Dotyčnica, diferenciál, Taylorov polynóm", p: [
  "<b>Dotyčnica</b> (tečna) v bode [x₀, f(x₀)]: y − f(x₀) = f′(x₀)(x − x₀). Príklad 6a: f = 1/x, x₀ = 1/2: f(x₀) = 2, f′(x) = −1/x², f′(1/2) = −4, dotyčnica y = −4x + 4.",
  "<b>Diferenciál</b> df = f′(x₀)·h odhaduje zmenu funkcie: f(x₀ + h) ≈ f(x₀) + f′(x₀)·h. Príklad 7a: f = x² + x + 1, x₀ = 2, h = 0,1: f(2) = 7, f′(2) = 5, df = 0,5, f(2,1) ≈ 7,5 (presne 7,51).",
  "<b>Taylorov polynóm</b> (Taylorův polynom) n-tého stupňa so stredom x₀: T<sub>n</sub>(x) = f(x₀) + f′(x₀)(x − x₀) + f″(x₀)/2!·(x − x₀)² + … + f<sup>(n)</sup>(x₀)/n!·(x − x₀)ⁿ. So stredom 0: eˣ ≈ 1 + x + x²/2, sin x ≈ x − x³/6, cos x ≈ 1 − x²/2, ln(1 + x) ≈ x − x²/2 + x³/3, arctg x ≈ x − x³/3.",
  "Príklad 9b: ln 1,3 = ln(1 + 0,3) ≈ 0,3 − 0,045 + 0,009 = 0,264 (presne 0,2624). Uhly v stupňoch najprv preveď na radiány: cos 5° = cos(π/36) ≈ 1 − (π/36)²/2 ≈ 0,9962.",
  "Pri súčine alebo pri funkcii s ax nemusíš derivovať: v známom rozvoji dosaď za x výraz ax, rozvoj vynásob a nechaj mocniny najviac xⁿ. Skúška, variant F, príklad 5: e<sup>2x</sup> ≈ 1 + 2x + 2x² + 4x³/3, x·e<sup>2x</sup> ≈ x + 2x² + 2x³ + 4x⁴/3, teda T₃(x) = x + 2x² + 2x³."
 ], c: "Aká je dotyčnica ku grafu f(x) = x² + 4x + 1 v bode x₀ = 0?", a: "f(0) = 1, f′(x) = 2x + 4, f′(0) = 4: y = 4x + 1 (príklad 6c)." }
],
theory: [
 { h: "Pravidlá", items: ["(f ± g)′ = f′ ± g′, (cf)′ = cf′.", "(fg)′ = f′g + fg′; (f/g)′ = (f′g − fg′)/g².", "[f(g(x))]′ = f′(g(x))·g′(x)."] },
 { h: "Použitie", items: ["Dotyčnica: y − f(x₀) = f′(x₀)(x − x₀).", "Diferenciál: f(x₀ + h) ≈ f(x₀) + f′(x₀)h.", "Taylor: T<sub>n</sub> = Σ f<sup>(k)</sup>(x₀)/k!·(x − x₀)<sup>k</sup>."] }
],
traps: ["Pri zloženej funkcii nezabudni vynásobiť deriváciou vnútra.", "(cos x)′ = −sin x, (arccotg x)′ = −1/(1 + x²): pozor na mínus.", "Konštanta ako e<sup>1/π</sup> alebo ln 2 má deriváciu 0.", "V Taylorovi a v kalkulačke uhly v radiánoch."],
examples: [
 { t: "Cvičenie 6, príklad 2c: zderivuj f(x) = (2x³ + 6x)/tg x.", s: [
  "Karta <b>Pravidlá derivovania</b> – podiel: (u/v)′ = (u′v − uv′)/v².",
  "u = 2x³ + 6x, u′ = 6x² + 6; v = tg x, v′ = 1/cos²x (karta <b>Derivácie goniometrických funkcií</b>).",
  "f′(x) = ((6x² + 6)·tg x − (2x³ + 6x)·1/cos²x) / tg²x."] },
 { t: "Cvičenie 6, príklad 2f: zderivuj f(x) = sin⁵(x⁴).", s: [
  "Karta <b>Derivácia zloženej funkcie</b>, tri vrstvy: u⁵, sin u, x⁴.",
  "(u⁵)′ = 5u⁴ s u = sin(x⁴): 5sin⁴(x⁴).",
  "(sin u)′ = cos u s u = x⁴: cos(x⁴); (x⁴)′ = 4x³.",
  "f′(x) = 5sin⁴(x⁴)·cos(x⁴)·4x³ = 20x³sin⁴(x⁴)cos(x⁴)."] },
 { t: "Cvičenie 6, príklad 3a: druhá derivácia f(x) = (x² − 1)/(3 + 2x).", s: [
  "Podiel: f′(x) = (2x(3 + 2x) − (x² − 1)·2)/(3 + 2x)² = (2x² + 6x + 2)/(2x + 3)².",
  "Znova podiel: čitateľ (4x + 6)(2x + 3)² − (2x² + 6x + 2)·2(2x + 3)·2.",
  "Vyber (2x + 3): (4x + 6)(2x + 3) − 4(2x² + 6x + 2) = 8x² + 24x + 18 − 8x² − 24x − 8 = 10.",
  "f″(x) = 10/(2x + 3)³."] },
 { t: "Cvičenie 6, príklad 6b: dotyčnica ku grafu f(x) = e<sup>−x</sup>cos 2x v bode A = [0, ?].", s: [
  "Karta <b>Dotyčnica</b>: y − f(x₀) = f′(x₀)(x − x₀), x₀ = 0.",
  "f(0) = e⁰·cos 0 = 1, bod A = [0, 1].",
  "Súčin a zložená funkcia: f′(x) = −e<sup>−x</sup>cos 2x − 2e<sup>−x</sup>sin 2x, f′(0) = −1.",
  "y − 1 = −1·(x − 0) ⇒ y = 1 − x."] },
 { t: "Cvičenie 6, príklad 7b: diferenciál f(x) = arccotg x v x₀ = 1 pri h = 0,2, odhad f(1,2).", s: [
  "Karta <b>Diferenciál</b>: f(x₀ + h) ≈ f(x₀) + f′(x₀)·h.",
  "f(1) = arccotg 1 = π/4 ≈ 0,7854.",
  "f′(x) = −1/(1 + x²), f′(1) = −1/2; df = −1/2 · 0,2 = −0,1.",
  "f(1,2) ≈ 0,7854 − 0,1 = 0,6854 (presne 0,6947)."] },
 { t: "Cvičenie 6, príklad 8a: Taylorov polynóm 4. stupňa funkcie ln x so stredom x₀ = 4.", s: [
  "Karta <b>Taylorov polynóm</b>: potrebuješ f(4), f′(4), …, f⁽⁴⁾(4).",
  "f = ln x → ln 4; f′ = 1/x → 1/4; f″ = −1/x² → −1/16; f‴ = 2/x³ → 1/32; f⁽⁴⁾ = −6/x⁴ → −3/128.",
  "Vydeľ k!: koeficienty ln 4, 1/4, −1/32, 1/192, −1/1024.",
  "T₄(x) = ln 4 + (x − 4)/4 − (x − 4)²/32 + (x − 4)³/192 − (x − 4)⁴/1024."] },
 { t: "Skúška, variant F, príklad 5: Taylorov polynóm 3. stupňa so stredom x₀ = 0 funkcie f(x) = x·e<sup>2x</sup> (môžeš použiť známe rozvoje).", s: [
  "Karta <b>Taylorove polynómy so stredom 0</b>: eˣ ≈ 1 + x + x²/2 + x³/6; namiesto x dosaď 2x.",
  "e<sup>2x</sup> ≈ 1 + (2x) + (2x)²/2 + (2x)³/6 = 1 + 2x + 2x² + 4x³/3.",
  "Vynásob x: x·e<sup>2x</sup> ≈ x + 2x² + 2x³ + 4x⁴/3.",
  "T₃ obsahuje mocniny najviac x³, člen 4x⁴/3 vynechaj: T₃(x) = x + 2x² + 2x³.",
  "Skúška derivovaním (karta <b>Taylorov polynóm</b>): f′(x) = (1 + 2x)e<sup>2x</sup>, f′(0) = 1; f″(x) = (4 + 4x)e<sup>2x</sup>, f″(0) = 4, 4/2! = 2; f‴(x) = (12 + 8x)e<sup>2x</sup>, f‴(0) = 12, 12/3! = 2. Sedí."] }
],
formulas: [
 { n: "Definícia derivácie", f: "f′(x₀) = lim<sub>h→0</sub> (f(x₀ + h) − f(x₀))/h", w: "Smernica dotyčnice; z definície len pri jednoduchých funkciách.", v: [["h", "prírastok x", "—"], ["f′(x₀)", "derivácia v bode x₀", "—"]] },
 { n: "Pravidlá derivovania", f: "(c·f)′ = c·f′ · (f ± g)′ = f′ ± g′ · (f·g)′ = f′g + fg′ · (f/g)′ = (f′g − fg′)/g²", w: "Konštanta, súčet, súčin, podiel.", v: [["c", "konštanta", "—"]] },
 { n: "Derivácia zloženej funkcie", f: "[f(g(x))]′ = f′(g(x))·g′(x)", w: "Derivuj zvonka dnu, jednotlivé derivácie vynásob.", v: [["g", "vnútorná funkcia", "—"], ["f", "vonkajšia funkcia", "—"]] },
 { n: "Derivácie mocnín, exponenciál a logaritmov", f: "(c)′ = 0 · (xⁿ)′ = nxⁿ⁻¹ · (eˣ)′ = eˣ · (aˣ)′ = aˣ ln a · (ln x)′ = 1/x · (log<sub>a</sub> x)′ = 1/(x ln a)", w: "Tabuľka základných derivácií.", v: [["n", "ľubovoľný reálny exponent", "—"], ["a", "základ, a &gt; 0, a ≠ 1", "—"]], x: ["(√x)′ = 1/(2√x)", "(1/x)′ = −1/x²"] },
 { n: "Derivácie goniometrických funkcií", f: "(sin x)′ = cos x · (cos x)′ = −sin x · (tg x)′ = 1/cos²x · (cotg x)′ = −1/sin²x", w: "Tabuľka základných derivácií.", v: [] },
 { n: "Derivácie cyklometrických funkcií", f: "(arcsin x)′ = 1/√(1 − x²) · (arccos x)′ = −1/√(1 − x²) · (arctg x)′ = 1/(1 + x²) · (arccotg x)′ = −1/(1 + x²)", w: "Tabuľka základných derivácií.", v: [] },
 { n: "Vyššie derivácie", f: "(sin ax)<sup>(n)</sup> = aⁿ sin(ax + nπ/2) · (cos ax)<sup>(n)</sup> = aⁿ cos(ax + nπ/2) · (e<sup>ax</sup>)<sup>(n)</sup> = aⁿe<sup>ax</sup> · (ln x)<sup>(n)</sup> = (−1)<sup>n−1</sup>(n − 1)!/xⁿ", w: "n-tá derivácia; pri sínuse a kosínuse rozhoduje zvyšok n po delení 4.", v: [["n", "rád derivácie", "—"]], x: ["sin ax pri zvyšku 1, 2, 3, 0: aⁿcos ax, −aⁿsin ax, −aⁿcos ax, aⁿsin ax", "cos ax pri zvyšku 1, 2, 3, 0: −aⁿsin ax, −aⁿcos ax, aⁿsin ax, aⁿcos ax"] },
 { n: "Dotyčnica", f: "y − f(x₀) = f′(x₀)(x − x₀)", w: "Priamka, ktorá sa grafu dotýka v bode [x₀, f(x₀)].", v: [["x₀", "bod dotyku", "—"], ["f′(x₀)", "smernica dotyčnice", "—"]], x: ["y = f′(x₀)·x + (f(x₀) − f′(x₀)·x₀)"] },
 { n: "Diferenciál", f: "df = f′(x₀)·h,  f(x₀ + h) ≈ f(x₀) + f′(x₀)·h", w: "Lineárny odhad hodnoty funkcie blízko x₀.", v: [["h", "prírastok (môže byť záporný)", "—"], ["df", "diferenciál", "—"]] },
 { n: "Taylorov polynóm", f: "T<sub>n</sub>(x) = Σ<sub>k=0…n</sub> f<sup>(k)</sup>(x₀)/k! · (x − x₀)<sup>k</sup>", w: "Polynóm, ktorý funkciu blízko x₀ aproximuje.", v: [["x₀", "stred", "—"], ["n", "stupeň", "—"], ["k!", "faktoriál", "—"]] },
 { n: "Taylorove polynómy so stredom 0", f: "eˣ ≈ 1 + x + x²/2 + x³/6 · sin x ≈ x − x³/6 · cos x ≈ 1 − x²/2 + x⁴/24 · ln(1 + x) ≈ x − x²/2 + x³/3 · arctg x ≈ x − x³/3", w: "Najčastejšie rozvoje na odhady hodnôt. Za x môžeš dosadiť ax, napríklad e<sup>2x</sup> ≈ 1 + 2x + (2x)²/2 + (2x)³/6. Rozvoj x·g(x) dostaneš tak, že rozvoj g vynásobíš x.", v: [] },
 { n: "Stupne na radiány", f: "x = α·π/180", w: "Do Taylora a do kalkulačky dosádzaš uhol v radiánoch.", v: [["α", "uhol v stupňoch", "°"], ["x", "uhol v radiánoch", "rad"]] }
],
explain: { q: "Vysvetli, ako zderivuješ f(x) = sin⁵(x⁴).", keys: ["Je to zložená funkcia v troch vrstvách: piata mocnina, sínus, x⁴", "Derivujem zvonka dnu: 5sin⁴(x⁴)", "krát derivácia sínusu: cos(x⁴)", "krát derivácia vnútra 4x³, spolu 20x³sin⁴(x⁴)cos(x⁴)"] },
quiz: [
 { q: "Aká je derivácia f(x) = sin(x⁴)?", o: ["4x³·cos(x⁴)", "cos(x⁴)", "cos(4x³)", "4x³·sin(x⁴)"], e: "Vonkajšia sin → cos(x⁴), krát derivácia vnútra 4x³.", h: "Zložená funkcia." },
 { q: "Aká je derivácia sin x · ln x?", o: ["cos x · ln x + sin x / x", "cos x / x", "cos x · ln x", "−cos x · ln x + sin x / x"], e: "Súčin: u′v + uv′.", h: "Pravidlo pre súčin." },
 { q: "(arctg x)′ =", o: ["1/(1 + x²)", "−1/(1 + x²)", "1/√(1 − x²)", "1/cos²x"], e: "−1/(1 + x²) má arccotg, 1/√(1 − x²) arcsin.", h: "Tabuľka cyklometrických funkcií." },
 { q: "Aká je dotyčnica ku grafu f(x) = 1/x v bode x₀ = 1/2?", o: ["y = −4x + 4", "y = −4x + 2", "y = 4x", "y = −2x + 3"], e: "f(1/2) = 2, f′(x) = −1/x², f′(1/2) = −4; y − 2 = −4(x − 1/2).", h: "y − f(x₀) = f′(x₀)(x − x₀)." },
 { q: "Čo je diferenciál funkcie f v bode x₀ pri prírastku h?", o: ["df = f′(x₀)·h", "df = f(x₀ + h) − f(x₀)", "df = f′(x₀ + h)", "df = f(x₀)·h"], e: "f(x₀ + h) − f(x₀) je presný prírastok, diferenciál je jeho lineárny odhad.", h: "Smernica krát prírastok." },
 { q: "Taylorov polynóm 3. stupňa funkcie arctg x so stredom 0 je", o: ["x − x³/3", "x + x³/3", "x − x³/6", "1 − x²/2"], e: "f(0) = 0, f′(0) = 1, f″(0) = 0, f‴(0) = −2, −2/3! = −1/3.", h: "x − x³/6 je sínus." },
 { q: "Aká je 67. derivácia f(x) = sin 5x?", o: ["−5⁶⁷·cos 5x", "5⁶⁷·cos 5x", "5⁶⁷·sin 5x", "−5⁶⁷·sin 5x"], e: "67 = 4·16 + 3, zvyšok 3: sin → cos → −sin → −cos.", h: "Vzor sa opakuje po 4 deriváciách." },
 { q: "n-tá derivácia e<sup>−x</sup> je", o: ["(−1)ⁿ·e<sup>−x</sup>", "e<sup>−x</sup>", "−e<sup>−x</sup>", "(−1)<sup>n−1</sup>·e<sup>−x</sup>"], e: "Každá derivácia pridá −1 z vnútornej funkcie −x.", h: "Zderivuj dvakrát a hľadaj vzor." },
 { q: "Odhadni diferenciálom f(2,1) pre f(x) = x² + x + 1 (x₀ = 2, h = 0,1).", o: ["7,5", "7,51", "7", "5,5"], e: "f(2) = 7, f′(x) = 2x + 1, f′(2) = 5, df = 0,5 ⇒ 7,5. Presná hodnota 7,51 nie je odhad diferenciálom.", h: "f(x₀) + f′(x₀)·h.", b: true }
]
},

/* ---------- L7 ---------- */
{
id: "l7", ch: 1, title: "l'Hospital a priebeh funkcie", sub: "neurčité výrazy, extrémy, konvexnosť, asymptoty",
lesson: [
 { h: "1. l'Hospitalovo pravidlo", p: [
  "Pri type <b>0/0</b> alebo <b>±∞/±∞</b> platí lim f(x)/g(x) = lim f′(x)/g′(x), ak limita vpravo existuje. Čitateľ a menovateľ derivuješ <b>zvlášť</b>, nie ako podiel. Ak vyjde zase 0/0, pravidlo zopakuješ.",
  "Cvičenie 7, príklad 1b: lim<sub>x→1</sub> (x³ − 3x + 2)/(x⁴ − 4x + 3) je 0/0 → (3x² − 3)/(4x³ − 4) je znova 0/0 → 6x/(12x²) → 6/12 = 1/2.",
  "Príklad 1d: lim<sub>x→∞</sub> ln x²/x² je ∞/∞ → (2/x)/(2x) = 1/x² → 0. Logaritmus rastie pomalšie ako každá mocnina."
 ], c: "Aká je lim<sub>x→0</sub> (eˣ − e<sup>−x</sup> − 2x)/(x − sin x)?", a: "2. Trikrát l'Hospital: (eˣ + e<sup>−x</sup> − 2)/(1 − cos x) → (eˣ − e<sup>−x</sup>)/sin x → (eˣ + e<sup>−x</sup>)/cos x → 2/1." },
 { h: "2. Iné neurčité výrazy", p: [
  "<b>0·∞</b>: prepíš na podiel, f·g = f/(1/g). <b>∞ − ∞</b>: daj na spoločný menovateľ. Príklad 2c: 1/(x − 1) − 1/ln x = (ln x − x + 1)/((x − 1)ln x) je 0/0, po dvoch l'Hospitaloch −1/2.",
  "<b>1<sup>∞</sup>, 0⁰, ∞⁰</b>: použi f<sup>g</sup> = e<sup>g·ln f</sup> a počítaj limitu exponentu. Príklad 2g: x<sup>1/x</sup> = e<sup>ln x / x</sup>, ln x / x → 0, výsledok e⁰ = 1.",
  "Príklad 2e: (1 − 4x)<sup>(1 − x)/x</sup>, exponent (1 − x)·ln(1 − 4x)/x. Činiteľ 1 − x → 1 a ln(1 − 4x)/x je 0/0 → (−4/(1 − 4x))/1 → −4. Výsledok e<sup>−4</sup>."
 ]},
 { h: "3. Monotónnosť a extrémy", p: [
  "f′ &gt; 0 na intervale ⇒ f je <b>rastúca</b> (rostoucí); f′ &lt; 0 ⇒ <b>klesajúca</b> (klesající). <b>Stacionárne body</b> sú riešenia f′(x) = 0. Lokálne <b>maximum</b> je tam, kde f′ mení znamienko z + na −, <b>minimum</b> z − na +. Druhý test: f″(x₀) &lt; 0 max, f″(x₀) &gt; 0 min.",
  "Cvičenie 7, príklad 3c: f(x) = x³ − 3x² − 9x + 4, f′(x) = 3x² − 6x − 9 = 3(x + 1)(x − 3). Znamienka: + na (−∞; −1), − na (−1; 3), + na (3; ∞). Maximum f(−1) = 9, minimum f(3) = −23.",
  "Príklad 3g: f(x) = x/(1 + x²), f′(x) = (1 − x²)/(1 + x²)². Minimum f(−1) = −1/2, maximum f(1) = 1/2."
 ], c: "Kde má f(x) = x·e<sup>−x</sup> extrém?", a: "f′(x) = e<sup>−x</sup>(1 − x) = 0 pre x = 1, znamienko z + na − ⇒ maximum f(1) = 1/e (príklad 3h)." },
 { h: "4. Konvexnosť, asymptoty a priebeh funkcie", p: [
  "f″ &gt; 0 ⇒ <b>konvexná</b> (konvexní, tvar ∪); f″ &lt; 0 ⇒ <b>konkávna</b> (konkávní, tvar ∩). <b>Inflexný bod</b> (inflexní bod) je tam, kde f″ mení znamienko.",
  "<b>Asymptoty</b>: zvislá x = a, ak f(x) → ±∞ pre x → a; šikmá y = kx + q, kde k = lim f(x)/x a q = lim (f(x) − kx) pre x → ±∞ (pri k = 0 je vodorovná).",
  "<b>Priebeh funkcie</b> (průběh funkce): D(f), párnosť, nulové body, limity na krajoch D(f), f′ (monotónnosť, extrémy), f″ (konvexnosť, inflexia), asymptoty, graf.",
  "Príklad 4e: f(x) = x − 2arctg x. D = ℝ, nepárna. f′(x) = (x² − 1)/(x² + 1): rastie na (−∞; −1) a (1; ∞), klesá na (−1; 1); max f(−1) = π/2 − 1 ≈ 0,571, min f(1) = 1 − π/2. f″(x) = 4x/(1 + x²)²: konkávna na (−∞; 0), konvexná na (0; ∞), inflexia v 0. Asymptoty y = x − π (x → ∞) a y = x + π (x → −∞).",
  "Skúška, variant F, príklad 1: f(x) = x/3 − ln(16 − x²), D(f) = (−4; 4). f′(x) = 1/3 + 2x/(16 − x²) = 0 dá x = −2 alebo x = 8, ale 8 ∉ D(f), taký koreň vyhoď. Klesá na (−4; −2), rastie na (−2; 4), minimum f(−2) = −2/3 − ln 12. Príklad 2: f(x) = (x³ − 3x)/(x + 1)² v bode x = −1: čitateľ je 2, menovateľ (x + 1)² → 0⁺ z oboch strán, obe jednostranné limity sú +∞ a x = −1 je zvislá asymptota; k = 1, q = −2, šikmá asymptota y = x − 2."
 ], c: "Aká je šikmá asymptota y = kx + q funkcie (x² + 1)/x pre x → ∞?", a: "k = lim (x² + 1)/x² = 1, q = lim ((x² + 1)/x − x) = lim 1/x = 0, teda y = x." }
],
theory: [
 { h: "Limity", items: ["l'Hospital len pri 0/0 alebo ∞/∞: lim f/g = lim f′/g′.", "0·∞ → podiel; ∞ − ∞ → spoločný menovateľ.", "1<sup>∞</sup>, 0⁰, ∞⁰ → e<sup>g ln f</sup>."] },
 { h: "Priebeh", items: ["f′: rastie/klesá, extrémy (zmena znamienka).", "f″: konvexná/konkávna, inflexia.", "Asymptoty: zvislé v bodoch mimo D, šikmé k = lim f/x, q = lim (f − kx)."] }
],
traps: ["l'Hospital nepoužiješ pri type 1/0 ani bez overenia 0/0, ∞/∞.", "Podiel nederivuj podľa (f′g − fg′)/g², čitateľ a menovateľ derivuj zvlášť.", "f′(x₀) = 0 ešte neznamená extrém (x³ v nule).", "Šikmú asymptotu hľadaj zvlášť pre x → ∞ a x → −∞.", "Stacionárny bod mimo D(f) nie je extrém, vyhoď ho."],
examples: [
 { t: "Cvičenie 7, príklad 1a: lim<sub>x→0</sub> (eˣ − e<sup>−x</sup> − 2x)/(x − sin x).", s: [
  "Dosadenie: (1 − 1 − 0)/(0 − 0) = 0/0. Karta <b>l'Hospitalovo pravidlo</b>.",
  "1. krát: (eˣ + e<sup>−x</sup> − 2)/(1 − cos x), stále 0/0.",
  "2. krát: (eˣ − e<sup>−x</sup>)/sin x, stále 0/0.",
  "3. krát: (eˣ + e<sup>−x</sup>)/cos x → 2/1 = 2."] },
 { t: "Cvičenie 7, príklad 2c: lim<sub>x→1⁺</sub> (1/(x − 1) − 1/ln x).", s: [
  "Typ ∞ − ∞, karta <b>Prevod iných neurčitých výrazov</b>: spoločný menovateľ (ln x − x + 1)/((x − 1)ln x), typ 0/0.",
  "l'Hospital: (1/x − 1)/(ln x + (x − 1)/x); vynásob x: (1 − x)/(x ln x + x − 1), stále 0/0.",
  "Znova: −1/(ln x + 1 + 1) → −1/2."] },
 { t: "Cvičenie 7, príklad 2f: lim<sub>x→0</sub> (cos 2x)<sup>3/x²</sup>.", s: [
  "Typ 1<sup>∞</sup>: (cos 2x)<sup>3/x²</sup> = e<sup>3 ln(cos 2x)/x²</sup>.",
  "Exponent 3ln(cos 2x)/x² je 0/0. l'Hospital: 3·(−2sin 2x/cos 2x)/(2x) = −3tg 2x / x.",
  "Znova 0/0: −3·(2/cos²2x)/1 → −6.",
  "Výsledok e<sup>−6</sup>."] },
 { t: "Cvičenie 7, príklad 3c: monotónnosť a extrémy f(x) = x³ − 3x² − 9x + 4.", s: [
  "Karta <b>Lokálne extrémy</b>: f′(x) = 3x² − 6x − 9 = 3(x + 1)(x − 3).",
  "Stacionárne body x = −1 a x = 3.",
  "Znamienko f′: (−∞; −1) +, (−1; 3) −, (3; ∞) + ⇒ rastie, klesá, rastie.",
  "Maximum f(−1) = −1 − 3 + 9 + 4 = 9, minimum f(3) = 27 − 27 − 27 + 4 = −23."] },
 { t: "Cvičenie 7, príklad 4f: priebeh funkcie f(x) = x²e<sup>−x</sup>.", s: [
  "D = ℝ, f(x) ≥ 0, nulový bod x = 0; lim<sub>x→∞</sub> x²e<sup>−x</sup> = 0 (l'Hospital dvakrát), lim<sub>x→−∞</sub> = ∞.",
  "f′(x) = 2xe<sup>−x</sup> − x²e<sup>−x</sup> = x(2 − x)e<sup>−x</sup>: klesá na (−∞; 0), rastie na (0; 2), klesá na (2; ∞).",
  "Minimum f(0) = 0, maximum f(2) = 4/e² ≈ 0,541.",
  "f″(x) = (x² − 4x + 2)e<sup>−x</sup> = 0 pre x = 2 ± √2: konvexná na (−∞; 2 − √2) a (2 + √2; ∞), konkávna medzi nimi; dva inflexné body.",
  "Asymptota y = 0 pre x → ∞; pre x → −∞ šikmá asymptota nie je (k = lim f/x = −∞)."] },
 { t: "Skúška, variant F, príklad 1: f(x) = x/3 − ln(16 − x²). Urči definičný obor, lokálne extrémy a intervaly, kde funkcia rastie a klesá.", s: [
  "Karta <b>Podmienky definičného oboru</b>: ln u: u &gt; 0, teda 16 − x² &gt; 0 ⇒ x² &lt; 16 ⇒ D(f) = (−4; 4).",
  "Karty <b>Základné derivácie</b> a <b>Pravidlá derivovania</b> (zložená funkcia, (ln u)′ = u′/u): f′(x) = 1/3 − (−2x)/(16 − x²) = 1/3 + 2x/(16 − x²).",
  "Spoločný menovateľ: f′(x) = (16 − x² + 6x)/(3(16 − x²)) = −(x² − 6x − 16)/(3(16 − x²)).",
  "Karta <b>Kvadratická rovnica</b>: x² − 6x − 16 = 0 ⇒ x = (6 ± √(36 + 64))/2 = (6 ± 10)/2, x = −2 alebo x = 8. Bod 8 nepatrí do D(f), stacionárny bod je len x = −2.",
  "Menovateľ 3(16 − x²) je na D(f) kladný, f′ mení znamienko len v −2. f′(0) = 1/3 &gt; 0, f′(−3) = 1/3 − 6/7 &lt; 0. Klesá na (−4; −2), rastie na (−2; 4) (karta <b>Monotónnosť</b>).",
  "Karta <b>Lokálne extrémy</b>: z − na + ⇒ lokálne minimum f(−2) = −2/3 − ln(16 − 4) = −2/3 − ln 12."] },
 { t: "Skúška, variant F, príklad 2: limity funkcie f(x) = (x³ − 3x)/(x + 1)² v bode, kde nie je definovaná, a všetky asymptoty.", s: [
  "Karta <b>Podmienky definičného oboru</b>: (x + 1)² ≠ 0 ⇒ D(f) = ℝ ∖ {−1}.",
  "Čitateľ v x = −1: (−1)³ − 3·(−1) = −1 + 3 = 2. Menovateľ (x + 1)² je kladný a ide k 0 z oboch strán (0⁺).",
  "Karta <b>Typ a/0</b>: 2/0⁺ = +∞, teda lim<sub>x→−1⁻</sub> f(x) = lim<sub>x→−1⁺</sub> f(x) = +∞. Zvislá asymptota x = −1 (karta <b>Asymptoty</b>).",
  "k = lim<sub>x→±∞</sub> f(x)/x = lim (x³ − 3x)/(x³ + 2x² + x) = 1 (podiel koeficientov pri x³).",
  "q = lim<sub>x→±∞</sub> (f(x) − x) = lim (x³ − 3x − x³ − 2x² − x)/(x + 1)² = lim (−2x² − 4x)/(x² + 2x + 1) = −2.",
  "Šikmá asymptota y = x − 2 pre x → ∞ aj x → −∞. Na náčrt: nulové body x(x² − 3) = 0, teda 0 a ±√3; pri x = −1 ide graf z oboch strán do +∞, ďaleko od počiatku sa blíži k priamke y = x − 2."] }
],
formulas: [
 { n: "l'Hospitalovo pravidlo", f: "lim f(x)/g(x) = lim f′(x)/g′(x)  pri type 0/0 alebo ±∞/±∞", w: "Čitateľ a menovateľ derivuješ zvlášť; môžeš opakovať.", v: [["f, g", "čitateľ a menovateľ", "—"]] },
 { n: "Prevod iných neurčitých výrazov", f: "0·∞: f·g = f/(1/g) · ∞ − ∞: spoločný menovateľ · 1<sup>∞</sup>, 0⁰, ∞⁰: f<sup>g</sup> = e<sup>g·ln f</sup>", w: "Upravíš na 0/0 alebo ∞/∞ a použiješ l'Hospitala.", v: [] },
 { n: "Známa limita s číslom e", f: "lim<sub>x→0</sub> (1 + ax)<sup>b/x</sup> = e<sup>ab</sup>", w: "Typ 1<sup>∞</sup>: exponent b·ln(1 + ax)/x → ab (l'Hospital).", v: [["a, b", "konštanty", "—"]] },
 { n: "Základné derivácie", f: "(xⁿ)′ = nxⁿ⁻¹ · (eˣ)′ = eˣ · (ln x)′ = 1/x · (sin x)′ = cos x · (cos x)′ = −sin x · (tg x)′ = 1/cos²x · (arctg x)′ = 1/(1 + x²)", w: "Z levelu Derivácia, potrebné pri l'Hospitalovi a priebehu.", v: [] },
 { n: "Pravidlá derivovania", f: "(fg)′ = f′g + fg′ · (f/g)′ = (f′g − fg′)/g² · [f(g(x))]′ = f′(g(x))·g′(x)", w: "Súčin, podiel, zložená funkcia.", v: [] },
 { n: "Monotónnosť", f: "f′ &gt; 0 ⇒ rastúca · f′ &lt; 0 ⇒ klesajúca", w: "Na intervaloch medzi stacionárnymi bodmi a bodmi mimo D(f).", v: [["f′", "prvá derivácia", "—"]] },
 { n: "Lokálne extrémy", f: "f′(x₀) = 0 a f′ mení znamienko: + → − maximum, − → + minimum · alebo f″(x₀) &lt; 0 max, f″(x₀) &gt; 0 min", w: "Stacionárne body overíš znamienkom f′ alebo druhou deriváciou.", v: [["x₀", "stacionárny bod", "—"]] },
 { n: "Konvexnosť a inflexný bod", f: "f″ &gt; 0 konvexná (∪) · f″ &lt; 0 konkávna (∩) · f″ mení znamienko ⇒ inflexný bod", w: "Tvar grafu podľa druhej derivácie.", v: [["f″", "druhá derivácia", "—"]] },
 { n: "Asymptoty", f: "zvislá x = a: lim<sub>x→a<sup>±</sup></sub> f(x) = ±∞ · šikmá y = kx + q: k = lim<sub>x→±∞</sub> f(x)/x, q = lim<sub>x→±∞</sub> (f(x) − kx)", w: "Priamky, ku ktorým sa graf blíži.", v: [["k", "smernica asymptoty", "—"], ["q", "posun asymptoty", "—"]] },
 { n: "Priebeh funkcie – postup", f: "D(f) → párnosť → nulové body → limity na krajoch D(f) → f′: monotónnosť, extrémy → f″: konvexnosť, inflexia → asymptoty → graf", w: "Poradie krokov pri vyšetrení priebehu.", v: [] },
 { n: "Podmienky definičného oboru", f: "menovateľ ≠ 0 · √u: u ≥ 0 · ln u: u &gt; 0", w: "Z levelu Funkcie: z podmienok pre všetky časti funkcie urobíš prienik. Body mimo D(f) nemôžu byť extrémy.", v: [["u", "vnútorný výraz", "—"]] },
 { n: "Typ a/0", f: "a/0⁺ = +∞ pre a &gt; 0, −∞ pre a &lt; 0 · a/0⁻ = −∞ pre a &gt; 0, +∞ pre a &lt; 0", w: "Limita v bode mimo D(f): rozhoduje znamienko čitateľa a strana, z ktorej menovateľ ide k nule. (x − a)² je z oboch strán 0⁺.", v: [["a", "limita čitateľa, a ≠ 0", "—"]] },
 { n: "Kvadratická rovnica", f: "ax² + bx + c = 0 ⇒ x = (−b ± √(b² − 4ac))/(2a)", w: "Stacionárne body, keď je v čitateli f′ kvadratický výraz.", v: [["a, b, c", "koeficienty, a ≠ 0", "—"]] },
 { n: "Typ ∞/∞ pri racionálnej funkcii", f: "lim<sub>x→±∞</sub> (aₘxᵐ + …)/(bₙxⁿ + …) = 0 (m &lt; n) · aₘ/bₙ (m = n) · ±∞ (m &gt; n)", w: "Rozhoduje najvyššia mocnina v čitateli a v menovateli.", v: [["m, n", "stupeň čitateľa a menovateľa", "—"], ["aₘ, bₙ", "koeficienty pri najvyšších mocninách", "—"]], x: ["m &gt; n: znamienko ako (aₘ/bₙ)·x<sup>m−n</sup> v danom smere"] }
],
explain: { q: "Vysvetli, ako nájdeš lokálne extrémy funkcie f(x) = x³ − 3x² − 9x + 4.", keys: ["Zderivujem: f′(x) = 3x² − 6x − 9 = 3(x + 1)(x − 3)", "Stacionárne body sú riešenia f′ = 0: x = −1 a x = 3", "Znamienko f′ je +, −, +, funkcia rastie, klesá, rastie", "Maximum v x = −1 (f = 9), minimum v x = 3 (f = −23)"] },
quiz: [
 { q: "Kedy smieš použiť l'Hospitalovo pravidlo priamo?", o: ["pri type 0/0 alebo ∞/∞", "pri každej limite podielu", "pri type 1/0", "pri type 0·∞ bez úpravy"], e: "Ostatné typy treba najprv upraviť na podiel 0/0 alebo ∞/∞.", h: "Len dva typy." },
 { q: "Ako sa pri l'Hospitalovi derivuje podiel f/g?", o: ["čitateľ a menovateľ zvlášť: f′/g′", "podľa vzorca (f′g − fg′)/g²", "len čitateľ", "len menovateľ"], e: "lim f/g = lim f′/g′.", h: "Nie je to derivácia podielu." },
 { q: "Aká je lim<sub>x→1</sub> (x³ − 3x + 2)/(x⁴ − 4x + 3)?", o: ["1/2", "3/4", "0", "∞"], e: "Dvakrát l'Hospital: 6x/(12x²) → 1/2.", h: "Po prvom kroku je to znova 0/0." },
 { q: "Aká je lim<sub>x→∞</sub> x<sup>1/x</sup>?", o: ["1", "0", "∞", "e"], e: "x<sup>1/x</sup> = e<sup>ln x / x</sup>, ln x / x → 0, e⁰ = 1.", h: "Prepíš na e<sup>g ln f</sup>." },
 { q: "Funkcia má f′(x₀) = 0 a f″(x₀) &lt; 0. Čo je v bode x₀?", o: ["lokálne maximum", "lokálne minimum", "inflexný bod", "nedá sa rozhodnúť"], e: "Záporná druhá derivácia znamená konkávny tvar ∩, vrchol je maximum.", h: "Tvar ∩ alebo ∪?" },
 { q: "Kde má f(x) = x³ − 3x² − 9x + 4 lokálne minimum?", o: ["x = 3", "x = −1", "x = 1", "x = 0"], e: "f′ = 3(x + 1)(x − 3), v x = 3 sa znamienko mení z − na +.", h: "Rozlož f′." },
 { q: "Ako vypočítaš smernicu k šikmej asymptoty y = kx + q?", o: ["k = lim f(x)/x", "k = lim f(x)", "k = f′(0)", "k = f(0)"], e: "k = lim<sub>x→±∞</sub> f(x)/x, potom q = lim (f(x) − kx).", h: "Pre veľké x sa f(x) správa ako kx." },
 { q: "Čo platí v inflexnom bode?", o: ["f″ mení znamienko", "f′ mení znamienko", "f = 0", "f′ = 0"], e: "Mení sa konvexnosť na konkávnosť alebo naopak.", h: "Druhá derivácia." },
 { q: "Aká je šikmá asymptota funkcie f(x) = x − 2arctg x pre x → ∞?", o: ["y = x − π", "y = x + π", "y = x", "y = x − π/2"], e: "k = 1, q = lim (−2arctg x) = −2·π/2 = −π.", h: "arctg x → π/2.", b: true }
]
},
/* ---------- L8 ---------- */
{
id: "l8", ch: 2, title: "Neurčitý integrál", sub: "tabuľka, f′/f, per partes, substitúcia, parciálne zlomky",
lesson: [
 { h: "1. Primitívna funkcia a tabuľka", p: [
  "<b>Primitívna funkcia</b> (primitivní funkce) k funkcii f je F, pre ktorú F′(x) = f(x). <b>Neurčitý integrál</b> (neurčitý integrál) ∫f(x) dx = F(x) + C sú všetky primitívne funkcie, líšia sa o konštantu C. Výsledok vždy overíš derivovaním: (F + C)′ musí dať f.",
  "Súčet integruješ po členoch a konštantu vyberieš pred integrál: ∫(a·f + b·g) dx = a∫f dx + b∫g dx. Súčin ani podiel takto <b>nerozdelíš</b>, výraz najprv uprav. Odmocniny a zlomky prepíš na mocniny a použi ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C pre n ≠ −1.",
  "Cvičenie 8, príklad 1b: (5x² − 3)/√x = 5x<sup>3/2</sup> − 3x<sup>−1/2</sup>, integrál 5·x<sup>5/2</sup>/(5/2) − 3·x<sup>1/2</sup>/(1/2) = 2x²√x − 6√x + C. Príklad 1f: (eˣ + 1)² = e<sup>2x</sup> + 2eˣ + 1, integrál e<sup>2x</sup>/2 + 2eˣ + x + C."
 ], c: "Aký je ∫(eˣ sin²x + 5)/sin²x dx?", a: "Rozdeľ zlomok: eˣ + 5/sin²x. Integrál je eˣ − 5cotg x + C, lebo ∫1/sin²x dx = −cotg x (príklad 1c)." },
 { h: "2. Lineárna substitúcia a typ f′/f", p: [
  "Ak je vo vnútri lineárna funkcia ax + b, integruješ ako obvykle a vydelíš a: ∫f(ax + b) dx = F(ax + b)/a + C. Cvičenie 8, príklad 2e, 2f: ∫cos(5x − 3) dx = sin(5x − 3)/5 + C a ∫e<sup>1−2x</sup> dx = −e<sup>1−2x</sup>/2 + C.",
  "Ak je v čitateli derivácia menovateľa, platí ∫f′(x)/f(x) dx = ln|f(x)| + C. Príklad 2a: (x³ + 1)′ = 3x², preto ∫x²/(x³ + 1) dx = (1/3)·ln|x³ + 1| + C. Príklad 2d: ∫eˣ/(eˣ + 2) dx = ln(eˣ + 2) + C. Aj ∫cotg x dx = ∫cos x/sin x dx = ln|sin x| + C (príklad 1d).",
  "Ak má čitateľ aspoň taký stupeň ako menovateľ, najprv vydeľ. Príklad 2b: x²/(x² + 1) = 1 − 1/(x² + 1), integrál x − arctg x + C. Príklad 2c: x³/(x² + 1) = x − x/(x² + 1), integrál x²/2 − (1/2)·ln(x² + 1) + C."
 ], c: "Aký je ∫1/(x ln x) dx?", a: "(ln x)′ = 1/x, takže je to typ f′/f s f = ln x: ln|ln x| + C (príklad 1e)." },
 { h: "3. Metóda per partes", p: [
  "<b>Per partes</b> (metoda per partes): ∫u·v′ dx = u·v − ∫u′·v dx. Za u vyber časť, ktorá sa derivovaním zjednoduší; v′ musíš vedieť integrovať.",
  "Mnohočlen krát eˣ, sin x alebo cos x: u = mnohočlen, každé použitie zníži jeho stupeň o 1. ln x alebo arctg x krát mnohočlen: u = ln x alebo arctg x, v′ = mnohočlen.",
  "Cvičenie 8, príklad 3c: ∫x cos 3x dx, u = x, v′ = cos 3x, u′ = 1, v = sin 3x/3. Výsledok x·sin 3x/3 − ∫sin 3x/3 dx = x·sin 3x/3 + cos 3x/9 + C.",
  "Príklad 3d: ∫ln²x dx, u = ln²x, v′ = 1 dá x ln²x − ∫2ln x dx, ešte raz per partes: x ln²x − 2x ln x + 2x + C. Pri ∫eˣcos x dx (príklad 3g) sa po dvoch krokoch vráti pôvodný integrál I: z I = eˣ sin x + eˣ cos x − I vyjde I = eˣ(sin x + cos x)/2 + C."
 ], c: "Čo zvolíš za u pri ∫(x² + 1)eˣ dx?", a: "u = x² + 1, v′ = eˣ. Per partes použiješ dvakrát, výsledok (x² − 2x + 3)eˣ + C (príklad 3a)." },
 { h: "4. Substitúcia", p: [
  "<b>Substitúcia</b> (substituce): ak je v integráli zložená funkcia f(φ(x)) a pri nej (aspoň až na konštantu) derivácia vnútra φ′(x), polož t = φ(x), dt = φ′(x) dx: ∫f(φ(x))·φ′(x) dx = ∫f(t) dt. Na konci dosaď späť t = φ(x).",
  "Cvičenie 8, príklad 4a: ∫x·e<sup>−x²</sup> dx, t = −x², dt = −2x dx, teda x dx = −dt/2: ∫−eᵗ/2 dt = −e<sup>−x²</sup>/2 + C.",
  "Príklad 4b: ∫sin x/cos⁴x dx, t = cos x, dt = −sin x dx: ∫−t<sup>−4</sup> dt = t<sup>−3</sup>/3 = 1/(3cos³x) + C. Príklad 4c: ∫x√(x² + 1) dx, t = x² + 1, x dx = dt/2: (1/2)∫√t dt = (x² + 1)<sup>3/2</sup>/3 + C."
 ], c: "Akú substitúciu použiješ pri ∫e<sup>1/x</sup>/x² dx?", a: "t = 1/x, dt = −dx/x². Integrál je −∫eᵗ dt = −e<sup>1/x</sup> + C (príklad 4d)." },
 { h: "5. Racionálne funkcie", p: [
  "Racionálnu funkciu P/Q integruješ v troch krokoch: ak je stupeň P aspoň stupeň Q, vydeľ; menovateľ rozlož na súčin; zlomok rozlož na <b>parciálne zlomky</b> (parciální zlomky) a každý integruj zvlášť.",
  "Cvičenie 8, príklad 5b: 2x² + 7x + 6 = (2x + 3)(x + 2), (x + 5)/((2x + 3)(x + 2)) = A/(2x + 3) + B/(x + 2). Z x + 5 = A(x + 2) + B(2x + 3): pre x = −2 vyjde 3 = −B, B = −3; pre x = −3/2 vyjde 7/2 = A/2, A = 7. Integrál (7/2)·ln|2x + 3| − 3·ln|x + 2| + C.",
  "Menovateľ bez reálnych koreňov doplň na štvorec a použi ∫1/(a² + t²) dt = (1/a)·arctg(t/a). Príklad 5d: (2x − 3)/(x² − 4x + 8) = (2x − 4)/(x² − 4x + 8) + 1/((x − 2)² + 4). Prvý zlomok je typ f′/f, druhý dá arctg: ln(x² − 4x + 8) + (1/2)·arctg((x − 2)/2) + C.",
  "Príklad 5a je len lineárna substitúcia: ∫5/(2x − 3)³ dx = 5·(2x − 3)<sup>−2</sup>/(−2·2) = −5/(4(2x − 3)²) + C.",
  "<b>Dvojnásobný koreň</b>: činiteľ x² v menovateli dá dva zlomky, A/x a B/x². Skúška, variant F, príklad 3: 1/(2x³ − x²) = 1/(x²(2x − 1)) = A/x + B/x² + D/(2x − 1), teda 1 = A·x(2x − 1) + B(2x − 1) + D·x². Dosadenie x = 0 dá B = −1, x = 1/2 dá D = 4 a koeficienty pri x² dajú 0 = 2A + D, A = −2. Integrál −2·ln|x| + 1/x + 2·ln|2x − 1| + C, lebo ∫−1/x² dx = 1/x."
 ], c: "Ako rozložíš 1/(x² − 1) na parciálne zlomky?", a: "1/((x − 1)(x + 1)) = (1/2)/(x − 1) − (1/2)/(x + 1). Integrál (1/2)·ln|x − 1| − (1/2)·ln|x + 1| + C." }
],
theory: [
 { h: "Ktorú metódu použiť", items: ["Tabuľka a linearita, po úprave na mocniny.", "Vnútro ax + b: lineárna substitúcia, vydeľ a.", "Čitateľ je derivácia menovateľa: ln|f|.", "Mnohočlen krát eˣ, sin, cos, ln, arctg: per partes.", "Zložená funkcia a pri nej derivácia vnútra: substitúcia.", "Racionálna funkcia: delenie, rozklad, parciálne zlomky."] },
 { h: "Kontrola", items: ["Derivácia výsledku musí dať integrovanú funkciu.", "Nezabudni + C.", "∫1/x dx = ln|x| + C, s absolútnou hodnotou."] }
],
traps: ["∫f·g dx ≠ ∫f dx · ∫g dx, súčin nerozdelíš.", "∫xⁿ dx = xⁿ⁺¹/(n + 1) neplatí pre n = −1, vtedy ln|x|.", "Pri lineárnej substitúcii koeficientom a delíš, nenásobíš.", "Pri substitúcii prepíš aj dx a na konci dosaď späť x.", "Dvojnásobný koreň x² potrebuje oba zlomky A/x aj B/x²."],
examples: [
 { t: "Cvičenie 8, príklad 1b: ∫(5x² − 3)/√x dx.", s: [
  "Karta <b>Linearita</b>: zlomok rozdeľ na dva členy a prepíš na mocniny: 5x²/x<sup>1/2</sup> − 3/x<sup>1/2</sup> = 5x<sup>3/2</sup> − 3x<sup>−1/2</sup>.",
  "Karta <b>Základné integrály</b>, ∫xⁿ dx = xⁿ⁺¹/(n + 1): ∫x<sup>3/2</sup> dx = x<sup>5/2</sup>/(5/2) = (2/5)x<sup>5/2</sup> a ∫x<sup>−1/2</sup> dx = x<sup>1/2</sup>/(1/2) = 2√x.",
  "Spolu 5·(2/5)x<sup>5/2</sup> − 3·2√x = 2x<sup>5/2</sup> − 6√x + C = 2x²√x − 6√x + C."] },
 { t: "Cvičenie 8, príklad 2a a 2e: ∫x²/(x³ + 1) dx a ∫cos(5x − 3) dx.", s: [
  "2a, karta <b>Typ f′/f</b>: (x³ + 1)′ = 3x², čitateľ x² je tretina derivácie menovateľa.",
  "∫x²/(x³ + 1) dx = (1/3)∫3x²/(x³ + 1) dx = (1/3)·ln|x³ + 1| + C.",
  "2e, karta <b>Lineárna substitúcia</b>: vnútro 5x − 3, a = 5; podľa karty <b>Základné integrály</b> ∫cos x dx = sin x.",
  "∫cos(5x − 3) dx = sin(5x − 3)/5 + C."] },
 { t: "Cvičenie 8, príklad 3b: ∫x·e<sup>2−3x</sup> dx.", s: [
  "Karta <b>Per partes</b>: u = x, v′ = e<sup>2−3x</sup>; u′ = 1, v = −e<sup>2−3x</sup>/3 (karta <b>Lineárna substitúcia</b>, a = −3).",
  "∫x·e<sup>2−3x</sup> dx = −x·e<sup>2−3x</sup>/3 + (1/3)∫e<sup>2−3x</sup> dx.",
  "(1/3)∫e<sup>2−3x</sup> dx = (1/3)·(−e<sup>2−3x</sup>/3) = −e<sup>2−3x</sup>/9.",
  "Výsledok: −x·e<sup>2−3x</sup>/3 − e<sup>2−3x</sup>/9 + C = −(3x + 1)·e<sup>2−3x</sup>/9 + C."] },
 { t: "Cvičenie 8, príklad 3e: ∫x²·arctg x dx.", s: [
  "Karta <b>Per partes</b>: u = arctg x, v′ = x²; u′ = 1/(1 + x²), v = x³/3.",
  "∫x²·arctg x dx = (x³/3)·arctg x − (1/3)∫x³/(1 + x²) dx.",
  "Vydeľ: x³/(1 + x²) = x − x/(1 + x²). ∫x dx = x²/2 a ∫x/(1 + x²) dx = (1/2)·ln(1 + x²) (karta <b>Typ f′/f</b>, (1 + x²)′ = 2x).",
  "Výsledok: (x³/3)·arctg x − x²/6 + (1/6)·ln(1 + x²) + C."] },
 { t: "Cvičenie 8, príklad 4e: ∫sin²x/cos⁴x dx.", s: [
  "Uprav: sin²x/cos⁴x = (sin²x/cos²x)·1/cos²x = tg²x · 1/cos²x.",
  "Karta <b>Substitúcia</b>: t = tg x, dt = dx/cos²x (karta <b>Základné integrály</b>: ∫1/cos²x dx = tg x, teda (tg x)′ = 1/cos²x).",
  "∫t² dt = t³/3.",
  "Dosaď späť: tg³x/3 + C."] },
 { t: "Cvičenie 8, príklad 5b: ∫(x + 5)/(2x² + 7x + 6) dx.", s: [
  "Karta <b>Parciálne zlomky</b>: korene menovateľa sú −2 a −3/2, 2x² + 7x + 6 = (2x + 3)(x + 2).",
  "(x + 5)/((2x + 3)(x + 2)) = A/(2x + 3) + B/(x + 2), teda x + 5 = A(x + 2) + B(2x + 3).",
  "x = −2: 3 = B·(−1), B = −3. x = −3/2: 7/2 = A·(1/2), A = 7.",
  "∫7/(2x + 3) dx = (7/2)·ln|2x + 3| (karta <b>Lineárna substitúcia</b>), ∫−3/(x + 2) dx = −3·ln|x + 2|.",
  "Výsledok: (7/2)·ln|2x + 3| − 3·ln|x + 2| + C."] },
 { t: "Cvičenie 8, príklad 5d: ∫(2x − 3)/(x² − 4x + 8) dx.", s: [
  "Menovateľ nemá reálne korene (D = 16 − 32 &lt; 0). Jeho derivácia je 2x − 4, preto 2x − 3 = (2x − 4) + 1.",
  "Karta <b>Typ f′/f</b>: ∫(2x − 4)/(x² − 4x + 8) dx = ln(x² − 4x + 8).",
  "Karta <b>Doplnenie na štvorec</b>: x² − 4x + 8 = (x − 2)² + 4.",
  "Karta <b>Integrál s a² + x²</b>, a = 2, t = x − 2: ∫1/((x − 2)² + 4) dx = (1/2)·arctg((x − 2)/2).",
  "Výsledok: ln(x² − 4x + 8) + (1/2)·arctg((x − 2)/2) + C."] },
 { t: "Skúška, variant F, príklad 3: rozlož na parciálne zlomky a vypočítaj ∫dx/(2x³ − x²).", s: [
  "Menovateľ: 2x³ − x² = x²(2x − 1), x = 0 je dvojnásobný koreň. Karta <b>Parciálne zlomky s dvojnásobným koreňom</b>: 1/(x²(2x − 1)) = A/x + B/x² + D/(2x − 1).",
  "Vynásob menovateľom: 1 = A·x(2x − 1) + B·(2x − 1) + D·x².",
  "x = 0: 1 = B·(−1) ⇒ B = −1. x = 1/2: 1 = D·(1/2)² = D/4 ⇒ D = 4.",
  "Koeficienty pri x²: vľavo 0, vpravo 2A + D ⇒ 0 = 2A + 4 ⇒ A = −2.",
  "Rozklad: 1/(2x³ − x²) = −2/x − 1/x² + 4/(2x − 1). Skúška pre x = 1: vľavo 1/(2 − 1) = 1, vpravo −2 − 1 + 4 = 1.",
  "Integruj po členoch: ∫−2/x dx = −2·ln|x| (karta <b>Základné integrály</b>); ∫−1/x² dx = −1·(−1/x) = 1/x (∫x<sup>−2</sup> dx = −1/x); ∫4/(2x − 1) dx = (4/2)·ln|2x − 1| = 2·ln|2x − 1| (karta <b>Lineárna substitúcia</b>).",
  "Výsledok: −2·ln|x| + 1/x + 2·ln|2x − 1| + C."] }
],
formulas: [
 { n: "Primitívna funkcia", f: "F′(x) = f(x) · ∫f(x) dx = F(x) + C", w: "Neurčitý integrál sú všetky primitívne funkcie, líšia sa o konštantu C. Skúška: derivácia výsledku dá f.", v: [["F", "primitívna funkcia", "—"], ["C", "integračná konštanta", "—"]] },
 { n: "Linearita", f: "∫(a·f + b·g) dx = a∫f dx + b∫g dx", w: "Súčet integruješ po členoch, konštantu vyberieš pred integrál. Súčin ani podiel takto nerozdelíš.", v: [["a, b", "konštanty", "—"]] },
 { n: "Základné integrály", f: "∫xⁿ dx = xⁿ⁺¹/(n + 1) (n ≠ −1) · ∫1/x dx = ln|x| · ∫eˣ dx = eˣ · ∫sin x dx = −cos x · ∫cos x dx = sin x · ∫1/cos²x dx = tg x · ∫1/sin²x dx = −cotg x · ∫1/(1 + x²) dx = arctg x · ∫1/√(1 − x²) dx = arcsin x", w: "Ku každému pripíš + C. Odmocniny a zlomky najprv prepíš na mocniny: √x = x<sup>1/2</sup>, 1/x² = x<sup>−2</sup>.", v: [["n", "exponent", "—"]] },
 { n: "Integrál s a² + x²", f: "∫1/(a² + x²) dx = (1/a)·arctg(x/a) + C", w: "Používa sa po doplnení menovateľa na štvorec.", v: [["a", "kladná konštanta", "—"]] },
 { n: "Lineárna substitúcia", f: "∫f(ax + b) dx = F(ax + b)/a + C", w: "Vnútro je lineárne: integruješ ako obvykle a vydelíš koeficientom a. Napríklad ∫e<sup>ax</sup> dx = e<sup>ax</sup>/a, ∫cos ax dx = sin ax/a.", v: [["F", "primitívna funkcia k f", "—"], ["a, b", "konštanty, a ≠ 0", "—"]] },
 { n: "Typ f′/f", f: "∫f′(x)/f(x) dx = ln|f(x)| + C", w: "Čitateľ je derivácia menovateľa. Ak sa líši len konštantou, vyber ju pred integrál.", v: [] },
 { n: "Per partes", f: "∫u·v′ dx = u·v − ∫u′·v dx", w: "Mnohočlen krát eˣ, sin, cos: u = mnohočlen. ln x alebo arctg x krát mnohočlen: u = ln x alebo arctg x.", v: [["u", "časť, ktorú derivuješ", "—"], ["v′", "časť, ktorú integruješ", "—"]] },
 { n: "Substitúcia", f: "∫f(φ(x))·φ′(x) dx = ∫f(t) dt, t = φ(x), dt = φ′(x) dx", w: "Na konci dosaď späť t = φ(x).", v: [["t", "nová premenná", "—"], ["φ", "vnútorná funkcia", "—"]] },
 { n: "Parciálne zlomky", f: "(px + q)/((x − x₁)(x − x₂)) = A/(x − x₁) + B/(x − x₂) · ∫A/(x − x₁) dx = A·ln|x − x₁| + C", w: "A a B nájdeš z rovnosti čitateľov, keď dosadíš korene x₁ a x₂.", v: [["x₁, x₂", "korene menovateľa", "—"], ["A, B", "koeficienty rozkladu", "—"]] },
 { n: "Doplnenie na štvorec", f: "x² + px + q = (x + p/2)² + q − p²/4", w: "Pri menovateli bez reálnych koreňov, potom karta Integrál s a² + x².", v: [["p, q", "koeficienty trojčlena", "—"]] },
 { n: "Parciálne zlomky s dvojnásobným koreňom", f: "m/(x²(ax + b)) = A/x + B/x² + D/(ax + b) · ∫B/x² dx = −B/x + C", w: "Dvojnásobný koreň x = 0 dá dva zlomky. B nájdeš dosadením x = 0, D dosadením x = −b/a, A z koeficientov pri x².", v: [["A, B, D", "koeficienty rozkladu", "—"], ["m", "čitateľ (číslo)", "—"]] }
],
explain: { q: "Vysvetli, ako vypočítaš ∫x·cos 3x dx.", keys: ["Je to súčin mnohočlena a kosínusu, použijem per partes", "u = x (derivovaním sa zjednoduší), v′ = cos 3x", "u′ = 1, v = sin 3x/3 (lineárna substitúcia)", "x·sin 3x/3 − ∫sin 3x/3 dx = x·sin 3x/3 + cos 3x/9 + C"] },
quiz: [
 { q: "Aký je ∫x⁴ dx?", o: ["x⁵/5 + C", "4x³ + C", "x⁵ + C", "x⁴/4 + C"], e: "∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, pre n = 4: x⁵/5 + C.", h: "Exponent zvýš o 1 a vydeľ ním." },
 { q: "Aký je ∫cos(5x − 3) dx?", o: ["sin(5x − 3)/5 + C", "5·sin(5x − 3) + C", "−sin(5x − 3)/5 + C", "sin(5x − 3) + C"], e: "Lineárna substitúcia: ∫f(ax + b) dx = F(ax + b)/a + C, a = 5 (príklad 2e).", h: "Vnútro je lineárne." },
 { q: "Aký je ∫x²/(x³ + 1) dx?", o: ["(1/3)·ln|x³ + 1| + C", "ln|x³ + 1| + C", "3·ln|x³ + 1| + C", "x³/(3(x³ + 1)) + C"], e: "(x³ + 1)′ = 3x², čitateľ je tretina derivácie menovateľa: typ f′/f (príklad 2a).", h: "Zderivuj menovateľ." },
 { q: "Čo zvolíš za u v metóde per partes pri ∫x·e<sup>2x</sup> dx?", o: ["u = x, v′ = e<sup>2x</sup>", "u = e<sup>2x</sup>, v′ = x", "u = x·e<sup>2x</sup>, v′ = 1", "per partes sa nedá použiť"], e: "Mnohočlen sa derivovaním zjednoduší (x′ = 1) a e<sup>2x</sup> vieš integrovať.", h: "Ktorú časť derivovanie zjednoduší?" },
 { q: "Aký je ∫ln x dx?", o: ["x·ln x − x + C", "1/x + C", "ln²x/2 + C", "x·ln x + C"], e: "Per partes, u = ln x, v′ = 1: x ln x − ∫x·(1/x) dx = x ln x − x + C.", h: "Napíš ln x = 1·ln x." },
 { q: "Aký je ∫x·e<sup>−x²</sup> dx?", o: ["−e<sup>−x²</sup>/2 + C", "e<sup>−x²</sup>/2 + C", "−2x·e<sup>−x²</sup> + C", "−e<sup>−x²</sup> + C"], e: "t = −x², dt = −2x dx, teda x dx = −dt/2 a ∫−eᵗ/2 dt = −e<sup>−x²</sup>/2 + C (príklad 4a).", h: "Substitúcia za exponent." },
 { q: "Ako sa rozloží (x + 5)/((2x + 3)(x + 2)) na parciálne zlomky?", o: ["7/(2x + 3) − 3/(x + 2)", "3/(2x + 3) + 7/(x + 2)", "7/(2x + 3) + 3/(x + 2)", "1/(2x + 3) + 5/(x + 2)"], e: "x + 5 = A(x + 2) + B(2x + 3). Pre x = −2: B = −3. Pre x = −3/2: A = 7 (príklad 5b).", h: "Dosaď korene menovateľa." },
 { q: "Aký je ∫x³/√(1 − x⁸) dx?", o: ["(1/4)·arcsin(x⁴) + C", "arcsin(x⁴) + C", "4·arcsin(x⁴) + C", "(1/4)·arctg(x⁴) + C"], e: "t = x⁴, dt = 4x³ dx: (1/4)∫1/√(1 − t²) dt = (1/4)·arcsin t + C (príklad 4f).", h: "x⁸ = (x⁴)²." },
 { q: "Aký je ∫(2x − 3)/(x² − 4x + 8) dx?", o: ["ln(x² − 4x + 8) + (1/2)·arctg((x − 2)/2) + C", "ln(x² − 4x + 8) − 3·arctg(x − 2) + C", "2·ln(x² − 4x + 8) + C", "ln(x² − 4x + 8) + 2·arctg((x − 2)/2) + C"], e: "2x − 3 = (2x − 4) + 1. Prvý zlomok je typ f′/f, druhý 1/((x − 2)² + 4) dá (1/2)·arctg((x − 2)/2) (príklad 5d).", h: "Oddeľ deriváciu menovateľa a doplň na štvorec.", b: true }
]
},

/* ---------- L9 ---------- */
{
id: "l9", ch: 2, title: "Určitý a nevlastný integrál", sub: "Newton–Leibniz, substitúcia s hranicami, nevlastné integrály, obsah plochy",
lesson: [
 { h: "1. Newtonova–Leibnizova formula", p: [
  "<b>Určitý integrál</b> (určitý integrál) ∫<sub>a</sub><sup>b</sup> f(x) dx je číslo; pre f ≥ 0 je to obsah plochy pod grafom na ⟨a, b⟩. Vypočítaš ho cez primitívnu funkciu, <b>Newtonova–Leibnizova formula</b> (Newtonova-Leibnizova formule): ∫<sub>a</sub><sup>b</sup> f(x) dx = [F(x)]<sub>a</sub><sup>b</sup> = F(b) − F(a). Konštantu C nepíšeš, odčíta sa.",
  "Cvičenie 9, príklad 1a: ∫<sub>−2</sub><sup>0</sup> (x² + 4x + 5) dx = [x³/3 + 2x² + 5x]<sub>−2</sub><sup>0</sup> = 0 − (−8/3 + 8 − 10) = 14/3. Príklad 1b: ∫<sub>0</sub><sup>π</sup> sin x dx = [−cos x]<sub>0</sub><sup>π</sup> = 1 − (−1) = 2.",
  "Výmena hraníc mení znamienko a interval môžeš rozdeliť: ∫<sub>a</sub><sup>b</sup> = ∫<sub>a</sub><sup>c</sup> + ∫<sub>c</sub><sup>b</sup>. Nepárna funkcia má na ⟨−a, a⟩ integrál 0 (príklad 1c: ∫<sub>−π</sub><sup>π</sup> sin x dx = 0), párna 2∫<sub>0</sub><sup>a</sup>.",
  "Absolútnu hodnotu rozdeľ v nulovom bode. Príklad 1d: |1 − 3x| mení predpis v x = 1/3, ∫<sub>0</sub><sup>1/3</sup> (1 − 3x) dx + ∫<sub>1/3</sub><sup>3</sup> (3x − 1) dx = 1/6 + 32/3 = 65/6."
 ], c: "Aký je ∫<sub>1</sub><sup>e</sup> 1/x dx?", a: "[ln x]<sub>1</sub><sup>e</sup> = ln e − ln 1 = 1 − 0 = 1." },
 { h: "2. Substitúcia a per partes s hranicami", p: [
  "Pri <b>substitúcii</b> prepočítaj aj hranice: x = a dá t = φ(a), x = b dá t = φ(b). Späť k x sa potom nevraciaš.",
  "Cvičenie 9, príklad 2a: ∫<sub>0</sub><sup>√3</sup> x/√(4 − x²) dx, t = 4 − x², dt = −2x dx. Hranice: x = 0 → t = 4, x = √3 → t = 1. ∫<sub>4</sub><sup>1</sup> −1/(2√t) dt = ∫<sub>1</sub><sup>4</sup> 1/(2√t) dt = [√t]<sub>1</sub><sup>4</sup> = 2 − 1 = 1.",
  "<b>Per partes</b> s hranicami: ∫<sub>a</sub><sup>b</sup> u·v′ dx = [u·v]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> u′·v dx. Príklad 2f: ∫<sub>0</sub><sup>1</sup> x·e<sup>−x</sup> dx, u = x, v = −e<sup>−x</sup>: [−x·e<sup>−x</sup>]<sub>0</sub><sup>1</sup> + ∫<sub>0</sub><sup>1</sup> e<sup>−x</sup> dx = −1/e + (1 − 1/e) = 1 − 2/e.",
  "Príklad 2e: ∫<sub>−1</sub><sup>1</sup> ln(x + 2) dx, u = ln(x + 2), v′ = 1, v = x + 2 (aj to je primitívna funkcia k 1): [(x + 2)·ln(x + 2)]<sub>−1</sub><sup>1</sup> − ∫<sub>−1</sub><sup>1</sup> 1 dx = 3 ln 3 − 2.",
  "Skúška, variant F, príklad 4: ∫<sub>0</sub><sup>π/2</sup> 20x·sin 2x dx, u = 20x, v = −cos 2x/2: [−10x·cos 2x]<sub>0</sub><sup>π/2</sup> + ∫<sub>0</sub><sup>π/2</sup> 10·cos 2x dx = 5π + [5·sin 2x]<sub>0</sub><sup>π/2</sup> = 5π + 0 = 5π."
 ], c: "Aké budú nové hranice v ∫<sub>0</sub><sup>1</sup> 2x·e<sup>x²</sup> dx pri t = x²?", a: "x = 0 → t = 0, x = 1 → t = 1. ∫<sub>0</sub><sup>1</sup> eᵗ dt = e − 1." },
 { h: "3. Nevlastný integrál", p: [
  "<b>Nevlastný integrál</b> (nevlastní integrál) má nekonečnú hranicu alebo funkciu, ktorá na intervale nie je ohraničená. Počíta sa ako limita: ∫<sub>a</sub><sup>∞</sup> f(x) dx = lim<sub>t→∞</sub> ∫<sub>a</sub><sup>t</sup> f(x) dx. Ak je limita konečná, integrál <b>konverguje</b>, inak <b>diverguje</b>.",
  "Cvičenie 9, príklad 3b: ∫<sub>1</sub><sup>∞</sup> 1/x² dx = lim<sub>t→∞</sub> [−1/x]<sub>1</sub><sup>t</sup> = lim (1 − 1/t) = 1. Príklad 3a: ∫<sub>−∞</sub><sup>0</sup> eˣ dx = 1 − lim<sub>t→−∞</sub> eᵗ = 1. Príklad 3c: ∫<sub>−∞</sub><sup>∞</sup> 1/(1 + x²) dx = π/2 − (−π/2) = π.",
  "Pri dvoch nekonečných hraniciach rozdeľ integrál v bode 0, obe časti musia konvergovať. Príklad 3d: ∫<sub>0</sub><sup>∞</sup> x/(1 + x²) dx = lim (1/2)·ln(1 + t²) = ∞, preto ∫<sub>−∞</sub><sup>∞</sup> x/(1 + x²) dx diverguje, hoci je funkcia nepárna.",
  "Pozor na bod vo vnútri intervalu, kde funkcia nie je ohraničená. Príklad 3e: 1/x² nie je ohraničená v bode 0 ∈ ⟨−1, 2⟩. Formula bez rozdelenia dá nezmysel −3/2 (záporné číslo z kladnej funkcie), ale ∫<sub>0</sub><sup>2</sup> 1/x² dx = lim<sub>t→0⁺</sub> (1/t − 1/2) = ∞, integrál diverguje. Na porovnanie: ∫<sub>1</sub><sup>∞</sup> 1/xᵖ dx konverguje práve pre p &gt; 1, ∫<sub>0</sub><sup>1</sup> 1/xᵖ dx práve pre p &lt; 1."
 ], c: "Konverguje ∫<sub>1</sub><sup>∞</sup> 1/√x dx?", a: "Nie: p = 1/2 ≤ 1, [2√x]<sub>1</sub><sup>t</sup> = 2√t − 2 → ∞." },
 { h: "4. Obsah plochy", p: [
  "Obsah plochy medzi grafmi f ≥ g na ⟨a, b⟩ je S = ∫<sub>a</sub><sup>b</sup> (f(x) − g(x)) dx, vždy horná mínus dolná funkcia. Hranice a, b sú zvyčajne x-ové súradnice priesečníkov, nájdeš ich z rovnice f(x) = g(x).",
  "Cvičenie 9, príklad 4b: y = x² − x − 6 a y = −x² + 5x + 14. Priesečníky: 2x² − 6x − 20 = 0, x² − 3x − 10 = 0, x = −2 a x = 5. Hore je druhá parabola (v x = 0: 14 &gt; −6). S = ∫<sub>−2</sub><sup>5</sup> (−2x² + 6x + 20) dx = [−2x³/3 + 3x² + 20x]<sub>−2</sub><sup>5</sup> = 275/3 − (−68/3) = 343/3.",
  "Príklad 4a: y = 1/(1 + x²) a y = x²/2 sa pretínajú v x = ±1 (obe hodnoty 1/2). S = ∫<sub>−1</sub><sup>1</sup> (1/(1 + x²) − x²/2) dx = [arctg x − x³/6]<sub>−1</sub><sup>1</sup> = π/2 − 1/3.",
  "Niekedy je jednoduchšie integrovať podľa y. Príklad 4d: y² ≤ x a y ≥ x − 2, teda y² ≤ x ≤ y + 2. Priesečníky y² = y + 2: y = −1 a y = 2. S = ∫<sub>−1</sub><sup>2</sup> (y + 2 − y²) dy = 9/2."
 ], c: "Aký je obsah plochy medzi y = x a y = x²?", a: "Priesečníky x = 0 a x = 1, hore je y = x: ∫<sub>0</sub><sup>1</sup> (x − x²) dx = 1/2 − 1/3 = 1/6." }
],
theory: [
 { h: "Výpočet", items: ["Newton–Leibniz: ∫<sub>a</sub><sup>b</sup> f dx = F(b) − F(a).", "Substitúcia: prepočítaj hranice.", "Per partes: [uv]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> u′v dx.", "Nepárna funkcia na ⟨−a, a⟩: integrál 0."] },
 { h: "Nevlastný integrál a obsah", items: ["Nekonečná hranica alebo neohraničená funkcia: limita.", "∫<sub>1</sub><sup>∞</sup> 1/xᵖ dx konverguje ⇔ p &gt; 1.", "Obsah: ∫ (horná − dolná), hranice z priesečníkov."] }
],
traps: ["Bod vo vnútri intervalu, kde funkcia nie je ohraničená: ∫<sub>−1</sub><sup>2</sup> 1/x² dx diverguje, nie −3/2.", "Pri substitúcii prepočítaj hranice, alebo sa vráť k x, nie oboje polovične.", "Obsah je vždy kladný: horná mínus dolná; ak sa poradie mení, rozdeľ interval.", "∫<sub>−∞</sub><sup>∞</sup> rozdeľ na dve časti, obe musia konvergovať."],
examples: [
 { t: "Cvičenie 9, príklad 1a: ∫<sub>−2</sub><sup>0</sup> (x² + 4x + 5) dx.", s: [
  "Karta <b>Základné integrály</b>: primitívna funkcia F(x) = x³/3 + 2x² + 5x.",
  "Karta <b>Newtonova–Leibnizova formula</b>: F(0) = 0, F(−2) = −8/3 + 8 − 10 = −8/3 − 2 = −14/3.",
  "∫ = F(0) − F(−2) = 0 − (−14/3) = 14/3."] },
 { t: "Cvičenie 9, príklad 1d: ∫<sub>0</sub><sup>3</sup> |1 − 3x| dx.", s: [
  "1 − 3x = 0 pre x = 1/3. Na ⟨0, 1/3⟩ je |1 − 3x| = 1 − 3x, na ⟨1/3, 3⟩ je 3x − 1.",
  "Karta <b>Vlastnosti určitého integrálu</b>: ∫<sub>0</sub><sup>3</sup> = ∫<sub>0</sub><sup>1/3</sup> + ∫<sub>1/3</sub><sup>3</sup>.",
  "∫<sub>0</sub><sup>1/3</sup> (1 − 3x) dx = [x − 3x²/2]<sub>0</sub><sup>1/3</sup> = 1/3 − 1/6 = 1/6.",
  "∫<sub>1/3</sub><sup>3</sup> (3x − 1) dx = [3x²/2 − x]<sub>1/3</sub><sup>3</sup> = (27/2 − 3) − (1/6 − 1/3) = 21/2 + 1/6 = 32/3.",
  "Spolu 1/6 + 32/3 = 65/6."] },
 { t: "Cvičenie 9, príklad 2a: ∫<sub>0</sub><sup>√3</sup> x/√(4 − x²) dx.", s: [
  "Karta <b>Substitúcia v určitom integráli</b>: t = 4 − x², dt = −2x dx, teda x dx = −dt/2.",
  "Nové hranice: x = 0 → t = 4; x = √3 → t = 4 − 3 = 1.",
  "∫<sub>4</sub><sup>1</sup> −1/(2√t) dt = ∫<sub>1</sub><sup>4</sup> (1/2)·t<sup>−1/2</sup> dt (výmena hraníc zmení znamienko).",
  "(1/2)·[2√t]<sub>1</sub><sup>4</sup> = [√t]<sub>1</sub><sup>4</sup> = 2 − 1 = 1."] },
 { t: "Cvičenie 9, príklad 2f: ∫<sub>0</sub><sup>1</sup> x·e<sup>−x</sup> dx.", s: [
  "Karta <b>Per partes v určitom integráli</b>: u = x, v′ = e<sup>−x</sup>; u′ = 1, v = −e<sup>−x</sup>.",
  "[−x·e<sup>−x</sup>]<sub>0</sub><sup>1</sup> = −e<sup>−1</sup> − 0 = −1/e.",
  "−∫<sub>0</sub><sup>1</sup> u′·v dx = ∫<sub>0</sub><sup>1</sup> e<sup>−x</sup> dx = [−e<sup>−x</sup>]<sub>0</sub><sup>1</sup> = 1 − 1/e.",
  "Spolu −1/e + 1 − 1/e = 1 − 2/e ≈ 0,264."] },
 { t: "Cvičenie 9, príklad 3b a 3e: ∫<sub>1</sub><sup>∞</sup> 1/x² dx a ∫<sub>−1</sub><sup>2</sup> 1/x² dx.", s: [
  "3b, karta <b>Nevlastný integrál – nekonečná hranica</b>: ∫<sub>1</sub><sup>t</sup> x<sup>−2</sup> dx = [−1/x]<sub>1</sub><sup>t</sup> = 1 − 1/t.",
  "lim<sub>t→∞</sub> (1 − 1/t) = 1, integrál konverguje.",
  "3e, karta <b>Nevlastný integrál – neohraničená funkcia</b>: 1/x² nie je ohraničená v bode 0, ktorý leží v ⟨−1, 2⟩. Rozdeľ v nule.",
  "∫<sub>0</sub><sup>2</sup> 1/x² dx = lim<sub>t→0⁺</sub> [−1/x]<sub>t</sub><sup>2</sup> = lim (1/t − 1/2) = ∞. Integrál diverguje; −3/2 z formuly bez rozdelenia je chyba."] },
 { t: "Cvičenie 9, príklad 3f a 3g: ∫<sub>0</sub><sup>2</sup> a ∫<sub>−1</sub><sup>0</sup> 1/(x² − 4x + 3) dx.", s: [
  "x² − 4x + 3 = (x − 1)(x − 3). Karta <b>Parciálne zlomky</b>: 1/((x − 1)(x − 3)) = (1/2)/(x − 3) − (1/2)/(x − 1).",
  "Primitívna funkcia F(x) = (1/2)·ln|x − 3| − (1/2)·ln|x − 1|.",
  "3f: bod x = 1 leží v ⟨0, 2⟩ a funkcia tam nie je ohraničená. Pre x → 1 ide −(1/2)·ln|x − 1| do +∞, integrál diverguje.",
  "3g: na ⟨−1, 0⟩ koreň nie je, integrál je obyčajný. F(0) = (1/2)·ln 3 − (1/2)·ln 1 = (1/2)·ln 3, F(−1) = (1/2)·ln 4 − (1/2)·ln 2 = (1/2)·ln 2.",
  "∫ = (1/2)·ln 3 − (1/2)·ln 2 = (1/2)·ln(3/2) ≈ 0,203."] },
 { t: "Cvičenie 9, príklad 4b: obsah plochy medzi y = x² − x − 6 a y = −x² + 5x + 14.", s: [
  "Priesečníky: x² − x − 6 = −x² + 5x + 14 ⇒ 2x² − 6x − 20 = 0 ⇒ x² − 3x − 10 = 0 ⇒ x = −2, x = 5.",
  "Ktorá je hore: v x = 0 je −x² + 5x + 14 = 14 a x² − x − 6 = −6, hore je druhá parabola.",
  "Karta <b>Obsah plochy</b>: S = ∫<sub>−2</sub><sup>5</sup> ((−x² + 5x + 14) − (x² − x − 6)) dx = ∫<sub>−2</sub><sup>5</sup> (−2x² + 6x + 20) dx.",
  "F(x) = −2x³/3 + 3x² + 20x; F(5) = −250/3 + 75 + 100 = 275/3; F(−2) = 16/3 + 12 − 40 = −68/3.",
  "S = 275/3 − (−68/3) = 343/3 ≈ 114,3."] },
 { t: "Cvičenie 9, príklad 4d: obsah množiny y² ≤ x, y ≥ x − 2.", s: [
  "Vyjadri x: y² ≤ x ≤ y + 2. Integruj podľa y, ľavá hranica x = y², pravá x = y + 2.",
  "Priesečníky: y² = y + 2 ⇒ y² − y − 2 = 0 ⇒ y = −1, y = 2.",
  "Karta <b>Obsah plochy</b> (podľa y): S = ∫<sub>−1</sub><sup>2</sup> (y + 2 − y²) dy = [y²/2 + 2y − y³/3]<sub>−1</sub><sup>2</sup>.",
  "(2 + 4 − 8/3) − (1/2 − 2 + 1/3) = 10/3 + 7/6 = 9/2."] },
 { t: "Skúška, variant F, príklad 4: ∫<sub>0</sub><sup>π/2</sup> 20x·sin 2x dx.", s: [
  "Karta <b>Per partes v určitom integráli</b>: u = 20x, v′ = sin 2x; u′ = 20, v = −cos 2x/2 (karta <b>Lineárna substitúcia</b>).",
  "[u·v]<sub>0</sub><sup>π/2</sup> = [−10x·cos 2x]<sub>0</sub><sup>π/2</sup> = −10·(π/2)·cos π − 0 = −5π·(−1) = 5π (karta <b>Hodnoty sínusu a kosínusu</b>: cos π = −1).",
  "−∫<sub>0</sub><sup>π/2</sup> u′·v dx = ∫<sub>0</sub><sup>π/2</sup> 10·cos 2x dx = [5·sin 2x]<sub>0</sub><sup>π/2</sup> = 5·sin π − 5·sin 0 = 0.",
  "Výsledok: 5π + 0 = 5π."] }
],
formulas: [
 { n: "Newtonova–Leibnizova formula", f: "∫<sub>a</sub><sup>b</sup> f(x) dx = [F(x)]<sub>a</sub><sup>b</sup> = F(b) − F(a)", w: "F je ľubovoľná primitívna funkcia k f, konštanta C sa odčíta.", v: [["a, b", "dolná a horná hranica", "—"], ["F", "primitívna funkcia k f", "—"]] },
 { n: "Vlastnosti určitého integrálu", f: "∫<sub>a</sub><sup>b</sup> = −∫<sub>b</sub><sup>a</sup> · ∫<sub>a</sub><sup>b</sup> = ∫<sub>a</sub><sup>c</sup> + ∫<sub>c</sub><sup>b</sup> · nepárna f: ∫<sub>−a</sub><sup>a</sup> f dx = 0 · párna f: ∫<sub>−a</sub><sup>a</sup> f dx = 2∫<sub>0</sub><sup>a</sup> f dx", w: "Výmena hraníc mení znamienko; interval rozdelíš bodom c, napríklad nulovým bodom výrazu v |…|.", v: [["c", "deliaci bod", "—"]] },
 { n: "Základné integrály", f: "∫xⁿ dx = xⁿ⁺¹/(n + 1) · ∫1/x dx = ln|x| · ∫eˣ dx = eˣ · ∫sin x dx = −cos x · ∫cos x dx = sin x · ∫1/(1 + x²) dx = arctg x · ∫f′/f dx = ln|f|", w: "Z levelu Neurčitý integrál.", v: [["n", "exponent, n ≠ −1", "—"]] },
 { n: "Lineárna substitúcia", f: "∫f(ax + b) dx = F(ax + b)/a", w: "Z levelu Neurčitý integrál: napríklad ∫e<sup>kx</sup> dx = e<sup>kx</sup>/k, ∫cos kx dx = sin kx/k.", v: [["a, b", "konštanty, a ≠ 0", "—"]] },
 { n: "Substitúcia v určitom integráli", f: "∫<sub>a</sub><sup>b</sup> f(φ(x))·φ′(x) dx = ∫<sub>φ(a)</sub><sup>φ(b)</sup> f(t) dt", w: "Spolu s premennou prepočítaš aj hranice, späť k x sa nevraciaš.", v: [["t = φ(x)", "nová premenná", "—"]] },
 { n: "Per partes v určitom integráli", f: "∫<sub>a</sub><sup>b</sup> u·v′ dx = [u·v]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> u′·v dx", w: "Výber u a v′ ako pri neurčitom integráli.", v: [["u", "časť, ktorú derivuješ", "—"], ["v′", "časť, ktorú integruješ", "—"]] },
 { n: "Parciálne zlomky", f: "1/((x − x₁)(x − x₂)) = A/(x − x₁) + B/(x − x₂)", w: "Z levelu Neurčitý integrál; A a B dostaneš dosadením koreňov.", v: [["x₁, x₂", "korene menovateľa", "—"]] },
 { n: "Nevlastný integrál – nekonečná hranica", f: "∫<sub>a</sub><sup>∞</sup> f(x) dx = lim<sub>t→∞</sub> ∫<sub>a</sub><sup>t</sup> f(x) dx · ∫<sub>−∞</sub><sup>∞</sup> = ∫<sub>−∞</sub><sup>0</sup> + ∫<sub>0</sub><sup>∞</sup>", w: "Konečná limita: konverguje. Nekonečná alebo žiadna: diverguje. Pri ∫<sub>−∞</sub><sup>∞</sup> musia konvergovať obe časti.", v: [["t", "pomocná hranica", "—"]] },
 { n: "Nevlastný integrál – neohraničená funkcia", f: "f neohraničená v b: ∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>t→b⁻</sub> ∫<sub>a</sub><sup>t</sup> f(x) dx", w: "Bod vo vnútri intervalu, kde f nie je ohraničená, rozdeľ a obe časti počítaj zvlášť.", v: [["b", "bod, kde f nie je ohraničená", "—"]] },
 { n: "Integrály 1/xᵖ", f: "∫<sub>1</sub><sup>∞</sup> 1/xᵖ dx = 1/(p − 1) pre p &gt; 1, inak diverguje · ∫<sub>0</sub><sup>1</sup> 1/xᵖ dx = 1/(1 − p) pre p &lt; 1, inak diverguje", w: "Porovnávacie integrály pre nekonečno a pre nulu.", v: [["p", "exponent", "—"]] },
 { n: "Limity na krajoch", f: "lim<sub>t→−∞</sub> eᵗ = 0 · lim<sub>t→∞</sub> e<sup>−t</sup> = 0 · lim<sub>t→±∞</sub> arctg t = ±π/2 · lim<sub>t→∞</sub> ln t = ∞ · lim<sub>t→0⁺</sub> 1/t = ∞", w: "Potrebné pri nevlastných integráloch.", v: [] },
 { n: "Obsah plochy", f: "S = ∫<sub>a</sub><sup>b</sup> (f(x) − g(x)) dx, f ≥ g na ⟨a, b⟩", w: "Horná mínus dolná funkcia, hranice z priesečníkov f(x) = g(x). Podľa y: S = ∫ (pravá − ľavá) dy.", v: [["f, g", "horná a dolná funkcia", "—"], ["a, b", "x-ové súradnice priesečníkov", "—"]] },
 { n: "Hodnoty sínusu a kosínusu", f: "sin 0 = 0, cos 0 = 1 · sin π/2 = 1, cos π/2 = 0 · sin π = 0, cos π = −1", w: "Dosadenie hraníc do primitívnej funkcie, uhly v radiánoch.", v: [] }
],
explain: { q: "Vysvetli, ako vypočítaš obsah plochy medzi y = x² a y = 2x.", keys: ["Priesečníky z x² = 2x: x = 0 a x = 2", "Na ⟨0, 2⟩ je hore priamka 2x (v x = 1: 2 &gt; 1)", "S = ∫ od 0 do 2 (2x − x²) dx = [x² − x³/3] od 0 do 2", "= 4 − 8/3 = 4/3"] },
quiz: [
 { q: "Aký je ∫<sub>0</sub><sup>π</sup> sin x dx?", o: ["2", "0", "1", "−2"], e: "[−cos x]<sub>0</sub><sup>π</sup> = −cos π + cos 0 = 1 + 1 = 2 (príklad 1b).", h: "Primitívna funkcia k sin x je −cos x." },
 { q: "Aký je ∫<sub>−π</sub><sup>π</sup> sin x dx?", o: ["0", "2", "4", "−2"], e: "sin x je nepárna a interval je súmerný, kladná a záporná časť sa vyrušia (príklad 1c).", h: "Nepárna funkcia na ⟨−a, a⟩." },
 { q: "Aký je ∫<sub>−2</sub><sup>0</sup> (x² + 4x + 5) dx?", o: ["14/3", "−14/3", "26/3", "2"], e: "F = x³/3 + 2x² + 5x; F(0) − F(−2) = 0 − (−14/3) = 14/3 (príklad 1a).", h: "F(0) − F(−2)." },
 { q: "Aký je ∫<sub>1</sub><sup>∞</sup> 1/x² dx?", o: ["1", "diverguje", "0", "1/2"], e: "lim<sub>t→∞</sub> [−1/x]<sub>1</sub><sup>t</sup> = lim (1 − 1/t) = 1 (príklad 3b).", h: "p = 2 &gt; 1." },
 { q: "Aký je ∫<sub>−1</sub><sup>2</sup> 1/x² dx?", o: ["diverguje", "−3/2", "3/2", "1/2"], e: "1/x² nie je ohraničená v bode 0 ∈ ⟨−1, 2⟩ a ∫<sub>0</sub><sup>2</sup> 1/x² dx = ∞. −3/2 je chybný výsledok formuly bez rozdelenia (príklad 3e).", h: "Je funkcia ohraničená na celom intervale?" },
 { q: "Pre ktoré p konverguje ∫<sub>1</sub><sup>∞</sup> 1/xᵖ dx?", o: ["p &gt; 1", "p ≥ 1", "p &lt; 1", "pre každé p &gt; 0"], e: "Pre p &gt; 1 vyjde 1/(p − 1). Pre p = 1 je to lim ln t = ∞, pre p &lt; 1 tiež ∞.", h: "Skús p = 1: ∫1/x dx." },
 { q: "Ako sa zmenia hranice v ∫<sub>0</sub><sup>√3</sup> x/√(4 − x²) dx pri t = 4 − x²?", o: ["z 4 do 1", "z 0 do √3", "z 0 do 1", "z 4 do 0"], e: "x = 0 → t = 4 − 0 = 4, x = √3 → t = 4 − 3 = 1 (príklad 2a).", h: "Dosaď hranice do t = 4 − x²." },
 { q: "Aký je obsah plochy medzi y = x a y = x²?", o: ["1/6", "1/2", "1/3", "5/6"], e: "Priesečníky 0 a 1, hore je y = x: ∫<sub>0</sub><sup>1</sup> (x − x²) dx = 1/2 − 1/3 = 1/6.", h: "Horná mínus dolná medzi priesečníkmi." },
 { q: "Aký je ∫<sub>0</sub><sup>1</sup> x·e<sup>−x</sup> dx?", o: ["1 − 2/e", "1 − 1/e", "1/e", "2/e − 1"], e: "Per partes: [−x·e<sup>−x</sup>]<sub>0</sub><sup>1</sup> + ∫<sub>0</sub><sup>1</sup> e<sup>−x</sup> dx = −1/e + 1 − 1/e (príklad 2f).", h: "u = x, v′ = e<sup>−x</sup>.", b: true }
]
},

/* ---------- L10 ---------- */
{
id: "l10", ch: 2, title: "Číselné a mocninné rady", sub: "súčet radu, kritériá konvergencie, alternujúce rady, obor konvergencie",
lesson: [
 { h: "1. Číselný rad a geometrický rad", p: [
  "<b>Číselný rad</b> (číselná řada) Σ<sub>n=1</sub><sup>∞</sup> aₙ je nekonečný súčet. <b>Čiastočný súčet</b> (částečný součet) je sₙ = a₁ + … + aₙ. Rad <b>konverguje</b> so súčtom s, ak lim sₙ = s je konečná; inak <b>diverguje</b>.",
  "<b>Nutná podmienka</b>: ak rad konverguje, potom aₙ → 0. Ak aₙ ↛ 0, rad diverguje. Opačne to neplatí: harmonický rad Σ1/n má 1/n → 0, a predsa diverguje.",
  "<b>Geometrický rad</b> (geometrická řada) Σ<sub>n=0</sub><sup>∞</sup> qⁿ = 1 + q + q² + … = 1/(1 − q) pre |q| &lt; 1, pre |q| ≥ 1 diverguje. Všeobecne je súčet prvý člen/(1 − q). Cvičenie 10, príklad 1a: Σ<sub>n=1</sub><sup>∞</sup> 1/5<sup>n−1</sup> = 1 + 1/5 + 1/25 + … = 1/(1 − 1/5) = 5/4.",
  "Príklad 1b: Σ<sub>n=1</sub><sup>∞</sup> (1 + 3ⁿ)/4ⁿ = Σ(1/4)ⁿ + Σ(3/4)ⁿ = (1/4)/(3/4) + (3/4)/(1/4) = 1/3 + 3 = 10/3. Príklad 1e: Σ<sub>n=1</sub><sup>∞</sup> (−1)ⁿ/5ⁿ má q = −1/5 a prvý člen −1/5, súčet (−1/5)/(6/5) = −1/6."
 ], c: "Aký je súčet Σ<sub>n=0</sub><sup>∞</sup> (2/3)ⁿ?", a: "Prvý člen je 1, q = 2/3: 1/(1 − 2/3) = 3." },
 { h: "2. Teleskopický rad", p: [
  "Ak sa člen dá rozložiť na rozdiel, v čiastočnom súčte sa vnútorné členy odčítajú. Cvičenie 10, príklad 1c: 1/(n² + n) = 1/(n(n + 1)) = 1/n − 1/(n + 1).",
  "sₙ = (1 − 1/2) + (1/2 − 1/3) + … + (1/n − 1/(n + 1)) = 1 − 1/(n + 1) → 1. Súčet je 1.",
  "Príklad 1d: 1/(n(n + 1)(n + 2)) = (1/2)·(1/(n(n + 1)) − 1/((n + 1)(n + 2))), preto sₙ = (1/2)·(1/2 − 1/((n + 1)(n + 2))) → 1/4."
 ], c: "Aký je súčet Σ<sub>n=1</sub><sup>∞</sup> 1/(n(n + 2))?", a: "1/(n(n + 2)) = (1/2)(1/n − 1/(n + 2)); zostanú prvé dva členy (1/2)(1 + 1/2) = 3/4." },
 { h: "3. Kritériá pre rady s kladnými členmi", p: [
  "<b>Porovnávacie kritérium</b> (srovnávací kritérium, SK): 0 ≤ aₙ ≤ bₙ. Ak Σbₙ konverguje, konverguje aj Σaₙ; ak Σaₙ diverguje, diverguje aj Σbₙ. Porovnávaš s geometrickým radom alebo s Σ1/nᵖ, ktorý konverguje práve pre p &gt; 1. Cvičenie 10, príklad 2a: 1/(n·2ⁿ) ≤ 1/2ⁿ, konverguje. Príklad 2g: 1/(3n − 1) ≥ 1/(3n) a Σ1/(3n) diverguje, teda diverguje. Príklad 2m: arctg n/n ≥ (π/4)/n, diverguje.",
  "<b>Podielové kritérium</b> (podílové, d'Alembertovo, PK): q = lim aₙ₊₁/aₙ. Pre q &lt; 1 rad konverguje, pre q &gt; 1 diverguje, q = 1 nerozhodne. Hodí sa pri n!, aⁿ a nᵖ·aⁿ. Príklad 2h: aₙ = n/2ⁿ, aₙ₊₁/aₙ = (n + 1)/(2n) → 1/2, konverguje. Príklad 2n: n⁵/5ⁿ, q = 1/5, konverguje.",
  "<b>Odmocninové kritérium</b> (odmocninové, Cauchyho, OK): q = lim ⁿ√aₙ, rozhoduje sa rovnako. Hodí sa, keď je celý člen n-tou mocninou. Príklad 2c: ⁿ√((1/2 + 1/n)ⁿ) = 1/2 + 1/n → 1/2, konverguje. Príklad 2b: ⁿ√aₙ = 1/arctg n → 2/π &lt; 1, konverguje.",
  "<b>Integrálne kritérium</b> (integrální, IK): ak je f kladná a nerastúca a aₙ = f(n), potom Σaₙ a ∫<sub>1</sub><sup>∞</sup> f(x) dx súčasne konvergujú alebo divergujú. Príklad 2e: ∫<sub>2</sub><sup>∞</sup> 1/(x ln x) dx = lim ln(ln t) − ln(ln 2) = ∞, diverguje. Príklad 2f: ∫<sub>2</sub><sup>∞</sup> 1/(x ln²x) dx = 1/ln 2, konverguje. Pri ln n sčítavaj od n = 2, lebo ln 1 = 0."
 ], c: "Konverguje Σ<sub>n=1</sub><sup>∞</sup> 1/(1 + n²)?", a: "Áno: 1/(1 + n²) ≤ 1/n² a Σ1/n² konverguje (p = 2 &gt; 1). Integrálne kritérium dá to isté: ∫<sub>1</sub><sup>∞</sup> 1/(1 + x²) dx = π/4 (príklad 2i)." },
 { h: "4. Alternujúce rady", p: [
  "<b>Alternujúci rad</b> (alternující řada) Σ(−1)ⁿaₙ s aₙ ≥ 0 strieda znamienka. <b>Leibnizovo kritérium</b>: ak je aₙ nerastúca a aₙ → 0, rad konverguje.",
  "Rad <b>konverguje absolútne</b> (absolutně), ak konverguje Σ|aₙ|; absolútne konvergentný rad konverguje. Ak Σaₙ konverguje, ale Σ|aₙ| diverguje, konverguje <b>neabsolútne</b> (neabsolutně, relatívne).",
  "Cvičenie 10, príklad 3a: Σ(−1)<sup>n+1</sup>·n/(n² + 1). n/(n² + 1) klesá k 0, podľa Leibniza rad konverguje. Σn/(n² + 1) diverguje (integrálne kritérium: (1/2)·ln(1 + t²) → ∞). Výsledok: konverguje neabsolútne.",
  "Príklad 3b: 1/(2n − 1)² ≤ 1/n², konverguje absolútne. Príklad 3c: 3n/(9n − 5) → 1/3 ≠ 0, diverguje podľa nutnej podmienky. Príklady 3d, 3e, 3f (v zadaní bez výsledku) konvergujú neabsolútne: ⁿ√3 − 1, 1/(n − ln n) aj 1/√(n + 1) klesajú k 0, ale ⁿ√3 − 1 ≥ (ln 3)/n, 1/(n − ln n) ≥ 1/n a 1/√(n + 1) ≥ 1/(n + 1), takže Σ|aₙ| diverguje."
 ], c: "Ako konverguje Σ(−1)ⁿ/n²?", a: "Absolútne: Σ1/n² konverguje (p = 2 &gt; 1)." },
 { h: "5. Mocninné rady", p: [
  "<b>Mocninný rad</b> (mocninná řada) Σaₙ(x − x₀)ⁿ so stredom x₀ konverguje vo vnútri intervalu (x₀ − R, x₀ + R) a mimo neho diverguje. <b>Polomer konvergencie</b> (poloměr konvergence) je R = lim |aₙ/aₙ₊₁|, prípadne R = 1/lim ⁿ√|aₙ|.",
  "<b>Obor konvergencie</b> (obor konvergence): oba krajné body x₀ ± R vyšetri zvlášť, po dosadení dostaneš číselný rad. Cvičenie 10, príklad 4d: Σ(x − 1)ⁿ/n, aₙ = 1/n, R = lim (n + 1)/n = 1, stred 1, interval (0, 2). x = 2: Σ1/n diverguje. x = 0: Σ(−1)ⁿ/n konverguje (Leibniz). Obor ⟨0, 2).",
  "Príklad 4a: Σ5ⁿxⁿ, R = 1/5; na krajoch Σ1ⁿ aj Σ(−1)ⁿ divergujú (člen nejde k 0), obor (−1/5, 1/5). Príklad 4c: Σ(x + 3)ⁿ/n², R = 1, na oboch krajoch konverguje (Σ1/n²), obor ⟨−4, −2⟩. Príklad 4f: Σ(x + 1)ⁿ/(n·3ⁿ), R = 3, stred −1, obor ⟨−4, 2) (vo výsledkoch zadania je preklep ⟨−2, −2⟩). Príklad 4b: Σn³xⁿ/n!, R = ∞, obor ℝ; príklad 4g: Σnⁿxⁿ, R = 0, obor {0}.",
  "<b>Súčet mocninného radu</b> cez geometrický rad: Σ<sub>n=0</sub><sup>∞</sup> xⁿ = 1/(1 − x) pre |x| &lt; 1. Integrovaním dostaneš Σ<sub>n=1</sub><sup>∞</sup> xⁿ/n = −ln(1 − x), derivovaním a vynásobením x dostaneš Σ<sub>n=1</sub><sup>∞</sup> n·xⁿ = x/(1 − x)². Príklad 5: Σ1/(n·2ⁿ) = −ln(1 − 1/2) = ln 2 a Σn/2ⁿ = (1/2)/(1/2)² = 2."
 ], c: "Aký je polomer konvergencie Σxⁿ/n!?", a: "R = lim (1/n!)/(1/(n + 1)!) = lim (n + 1) = ∞, rad konverguje pre každé x." }
],
theory: [
 { h: "Postup pri číselnom rade", items: ["Najprv nutná podmienka: aₙ ↛ 0 ⇒ diverguje.", "Geometrický alebo teleskopický rad: rovno súčet.", "n! alebo aⁿ: podielové; celý člen na n-tú: odmocninové.", "Zlomok s mocninami n: porovnaj s Σ1/nᵖ.", "f(n) s ln: integrálne.", "Striedavé znamienka: Leibniz, potom Σ|aₙ|."] },
 { h: "Mocninný rad", items: ["R = lim |aₙ/aₙ₊₁|.", "Vnútri (x₀ − R, x₀ + R) konverguje absolútne.", "Krajné body dosaď a vyšetri zvlášť."] }
],
traps: ["aₙ → 0 nestačí na konvergenciu (Σ1/n diverguje).", "Pri q = 1 podielové ani odmocninové kritérium nerozhodne.", "Geometrický rad od n = 1 má súčet q/(1 − q), nie 1/(1 − q).", "Neabsolútna konvergencia nie je divergencia: Σ(−1)ⁿ/n konverguje."],
examples: [
 { t: "Cvičenie 10, príklad 1b: Σ<sub>n=1</sub><sup>∞</sup> (1 + 3ⁿ)/4ⁿ.", s: [
  "Rozdeľ na dva rady: Σ1/4ⁿ + Σ3ⁿ/4ⁿ = Σ(1/4)ⁿ + Σ(3/4)ⁿ.",
  "Karta <b>Geometrický rad</b>: q = 1/4, prvý člen (n = 1) je 1/4, súčet (1/4)/(1 − 1/4) = 1/3.",
  "q = 3/4, prvý člen 3/4, súčet (3/4)/(1 − 3/4) = 3.",
  "Spolu 1/3 + 3 = 10/3."] },
 { t: "Cvičenie 10, príklad 1c: Σ<sub>n=1</sub><sup>∞</sup> 1/(n² + n).", s: [
  "Karta <b>Teleskopický rad</b> (k = 1): 1/(n(n + 1)) = 1/n − 1/(n + 1); skúška: (n + 1 − n)/(n(n + 1)).",
  "sₙ = (1 − 1/2) + (1/2 − 1/3) + … + (1/n − 1/(n + 1)) = 1 − 1/(n + 1).",
  "Karta <b>Číselný rad a čiastočný súčet</b>: lim sₙ = 1, rad konverguje so súčtom 1."] },
 { t: "Cvičenie 10, príklad 2h a 2k: Σn/2ⁿ a Σn!/2<sup>n²</sup>.", s: [
  "Karta <b>Podielové kritérium</b>. 2h: aₙ₊₁/aₙ = ((n + 1)/2<sup>n+1</sup>)·(2ⁿ/n) = (n + 1)/(2n) → 1/2 &lt; 1, konverguje.",
  "2k: aₙ₊₁/aₙ = ((n + 1)!/n!)·(2<sup>n²</sup>/2<sup>(n+1)²</sup>) = (n + 1)/2<sup>2n+1</sup>, lebo (n + 1)² − n² = 2n + 1.",
  "(n + 1)/2<sup>2n+1</sup> → 0 &lt; 1, konverguje."] },
 { t: "Cvičenie 10, príklad 2b a 2d: Σ(1/arctg n)ⁿ a Σ1/(ln n)ⁿ.", s: [
  "Karta <b>Odmocninové kritérium</b>: celý člen je n-tou mocninou.",
  "2b: ⁿ√aₙ = 1/arctg n → 1/(π/2) = 2/π ≈ 0,64 &lt; 1, konverguje (karta <b>Limity v kritériách</b>).",
  "2d: sčítavaj od n = 2 (ln 1 = 0). ⁿ√aₙ = 1/ln n → 0 &lt; 1, konverguje."] },
 { t: "Cvičenie 10, príklad 2e a 2f: Σ1/(n ln n) a Σ1/(n ln²n).", s: [
  "Karta <b>Integrálne kritérium</b>: f(x) = 1/(x ln x) a 1/(x ln²x) sú pre x ≥ 2 kladné a klesajúce.",
  "2e: substitúcia u = ln x, du = dx/x: ∫<sub>2</sub><sup>t</sup> dx/(x ln x) = ln(ln t) − ln(ln 2) → ∞, rad diverguje.",
  "2f: ∫<sub>2</sub><sup>t</sup> dx/(x ln²x) = [−1/ln x]<sub>2</sub><sup>t</sup> = 1/ln 2 − 1/ln t → 1/ln 2, konečné, rad konverguje."] },
 { t: "Cvičenie 10, príklad 3a a 3c: alternujúce rady.", s: [
  "3a: Σ(−1)<sup>n+1</sup>·n/(n² + 1). Karta <b>Leibnizovo kritérium</b>: n/(n² + 1) → 0 a klesá, rad konverguje.",
  "Karta <b>Absolútna konvergencia</b>: Σn/(n² + 1). ∫<sub>1</sub><sup>t</sup> x/(x² + 1) dx = (1/2)·ln(t² + 1) − (1/2)·ln 2 → ∞ (karta <b>Integrálne kritérium</b>), Σ|aₙ| diverguje.",
  "Výsledok 3a: konverguje neabsolútne.",
  "3c: Σ(−1)ⁿ·3n/(9n − 5): |aₙ| = 3n/(9n − 5) → 3/9 = 1/3 ≠ 0, karta <b>Nutná podmienka</b>: diverguje."] },
 { t: "Cvičenie 10, príklad 4d: obor konvergencie Σ<sub>n=1</sub><sup>∞</sup> (x − 1)ⁿ/n.", s: [
  "Karta <b>Polomer konvergencie</b>: aₙ = 1/n, R = lim (1/n)/(1/(n + 1)) = lim (n + 1)/n = 1.",
  "Stred x₀ = 1, rad konverguje na (1 − 1, 1 + 1) = (0, 2).",
  "Karta <b>Obor konvergencie</b>: x = 2 dá Σ1/n, harmonický rad, diverguje.",
  "x = 0 dá Σ(−1)ⁿ/n, podľa Leibniza konverguje.",
  "Obor konvergencie ⟨0, 2)."] },
 { t: "Cvičenie 10, príklad 5a: Σ<sub>n=1</sub><sup>∞</sup> xⁿ/n a Σ<sub>n=1</sub><sup>∞</sup> 1/(n·2ⁿ).", s: [
  "Karta <b>Súčet cez geometrický rad</b>: Σ<sub>n=0</sub><sup>∞</sup> tⁿ = 1/(1 − t) pre |t| &lt; 1.",
  "Integruj od 0 do x po členoch: Σ<sub>n=0</sub><sup>∞</sup> x<sup>n+1</sup>/(n + 1) = ∫<sub>0</sub><sup>x</sup> dt/(1 − t) = −ln(1 − x).",
  "Po posune indexu Σ<sub>n=1</sub><sup>∞</sup> xⁿ/n = −ln(1 − x).",
  "x = 1/2: Σ1/(n·2ⁿ) = −ln(1/2) = ln 2 ≈ 0,693."] }
],
formulas: [
 { n: "Číselný rad a čiastočný súčet", f: "Σ<sub>n=1</sub><sup>∞</sup> aₙ = lim<sub>n→∞</sub> sₙ, sₙ = a₁ + a₂ + … + aₙ", w: "Konečná limita: rad konverguje a s je jeho súčet. Inak diverguje.", v: [["aₙ", "n-tý člen", "—"], ["sₙ", "čiastočný súčet", "—"]] },
 { n: "Nutná podmienka", f: "Σaₙ konverguje ⇒ lim aₙ = 0 · lim aₙ ≠ 0 ⇒ Σaₙ diverguje", w: "Opak neplatí: aₙ → 0 nestačí (Σ1/n diverguje).", v: [] },
 { n: "Geometrický rad", f: "Σ<sub>n=0</sub><sup>∞</sup> qⁿ = 1/(1 − q) pre |q| &lt; 1 · súčet = prvý člen/(1 − q)", w: "Pre |q| ≥ 1 diverguje. Od n = 1: Σ<sub>n=1</sub><sup>∞</sup> qⁿ = q/(1 − q).", v: [["q", "kvocient, podiel susedných členov", "—"]] },
 { n: "Teleskopický rad", f: "1/(n(n + k)) = (1/k)·(1/n − 1/(n + k))", w: "V čiastočnom súčte sa vnútorné členy odčítajú, zostanú prvé a posledné.", v: [["k", "posun v menovateli", "—"]] },
 { n: "Rad Σ1/nᵖ", f: "Σ<sub>n=1</sub><sup>∞</sup> 1/nᵖ konverguje ⇔ p &gt; 1 · Σ1/n (harmonický) diverguje", w: "Najčastejší rad na porovnanie.", v: [["p", "exponent", "—"]] },
 { n: "Porovnávacie kritérium", f: "0 ≤ aₙ ≤ bₙ: Σbₙ konv. ⇒ Σaₙ konv. · Σaₙ div. ⇒ Σbₙ div.", w: "Väčší konvergentný rad potiahne menší, menší divergentný potiahne väčší.", v: [["aₙ, bₙ", "členy porovnávaných radov", "—"]], x: ["užitočné odhady: arctg n ≥ π/4 pre n ≥ 1 · eᵘ − 1 ≥ u, teda ⁿ√3 − 1 = e<sup>(ln 3)/n</sup> − 1 ≥ (ln 3)/n · ln n &lt; n"] },
 { n: "Podielové kritérium", f: "q = lim<sub>n→∞</sub> aₙ₊₁/aₙ: q &lt; 1 konverguje · q &gt; 1 diverguje · q = 1 nerozhodne", w: "Pre rady s kladnými členmi, hodí sa pri n!, aⁿ a nᵖ.", v: [["q", "limita podielu susedných členov", "—"]], x: ["(n + 1)!/n! = n + 1"] },
 { n: "Odmocninové kritérium", f: "q = lim<sub>n→∞</sub> ⁿ√aₙ: q &lt; 1 konverguje · q &gt; 1 diverguje · q = 1 nerozhodne", w: "Keď je celý člen n-tou mocninou.", v: [["q", "limita n-tej odmocniny", "—"]] },
 { n: "Integrálne kritérium", f: "f kladná a nerastúca, aₙ = f(n): Σaₙ konv. ⇔ ∫<sub>1</sub><sup>∞</sup> f(x) dx konv.", w: "Rad a nevlastný integrál majú rovnaké správanie, hodnoty sa líšia.", v: [["f", "funkcia, z ktorej vznikne člen aₙ = f(n)", "—"]] },
 { n: "Integrály v integrálnom kritériu", f: "∫1/(x ln x) dx = ln(ln x) · ∫1/(x ln²x) dx = −1/ln x · ∫x/(x² + 1) dx = (1/2)·ln(x² + 1) · ∫1/(1 + x²) dx = arctg x", w: "Substitúcia u = ln x (du = dx/x) alebo typ f′/f z levelu Neurčitý integrál.", v: [["u", "nová premenná", "—"]] },
 { n: "Leibnizovo kritérium", f: "Σ(−1)ⁿaₙ, aₙ ≥ 0 nerastúca a aₙ → 0 ⇒ konverguje", w: "Pre alternujúce rady.", v: [["aₙ", "absolútna hodnota člena", "—"]] },
 { n: "Absolútna konvergencia", f: "Σ|aₙ| konv. ⇒ Σaₙ konv. (absolútne) · Σaₙ konv., Σ|aₙ| div. ⇒ neabsolútne", w: "Najprv Σ|aₙ| kritériami pre kladné rady, potom Leibniz.", v: [] },
 { n: "Limity v kritériách", f: "lim arctg n = π/2 · lim ln n = ∞ · lim (n + c)/n = 1 · lim (an + b)/(cn + d) = a/c", w: "Z levelu Limita a spojitosť.", v: [["a, b, c, d", "konštanty", "—"]] },
 { n: "Polomer konvergencie", f: "Σaₙ(x − x₀)ⁿ: R = lim<sub>n→∞</sub> |aₙ/aₙ₊₁| = 1/lim ⁿ√|aₙ|", w: "Konverguje pre |x − x₀| &lt; R, diverguje pre |x − x₀| &gt; R. R = ∞: celé ℝ, R = 0: len x₀.", v: [["x₀", "stred radu", "—"], ["R", "polomer konvergencie", "—"]] },
 { n: "Obor konvergencie", f: "(x₀ − R, x₀ + R) a krajné body x₀ ± R vyšetrené zvlášť", w: "Na krajoch dosaď x, dostaneš číselný rad (často Σ1/nᵖ alebo alternujúci).", v: [] },
 { n: "Súčet cez geometrický rad", f: "Σ<sub>n=0</sub><sup>∞</sup> xⁿ = 1/(1 − x) · Σ<sub>n=1</sub><sup>∞</sup> xⁿ/n = −ln(1 − x) · Σ<sub>n=1</sub><sup>∞</sup> n·xⁿ = x/(1 − x)²", w: "Druhý vznikne integrovaním, tretí derivovaním a vynásobením x; platia pre |x| &lt; 1.", v: [["x", "premenná, |x| &lt; 1", "—"]], x: ["Σ<sub>n=1</sub><sup>∞</sup> (−1)<sup>n+1</sup>xⁿ/n = ln(1 + x) (dosaď −x)"] }
],
explain: { q: "Vysvetli, ako rozhodneš o konvergencii Σ<sub>n=1</sub><sup>∞</sup> n/2ⁿ.", keys: ["Členy sú kladné a je tam 2ⁿ, použijem podielové kritérium", "aₙ₊₁/aₙ = (n + 1)/2<sup>n+1</sup> · 2ⁿ/n = (n + 1)/(2n)", "Limita je 1/2", "1/2 &lt; 1, rad konverguje (súčet je 2)"] },
quiz: [
 { q: "Aký je súčet Σ<sub>n=1</sub><sup>∞</sup> 1/5<sup>n−1</sup>?", o: ["5/4", "1/4", "5", "1/5"], e: "Geometrický rad s prvým členom 1 a q = 1/5: 1/(1 − 1/5) = 5/4 (príklad 1a).", h: "Prvý člen/(1 − q)." },
 { q: "Aký je súčet Σ<sub>n=1</sub><sup>∞</sup> 1/(n(n + 1))?", o: ["1", "1/2", "diverguje", "2"], e: "1/(n(n + 1)) = 1/n − 1/(n + 1), sₙ = 1 − 1/(n + 1) → 1 (príklad 1c).", h: "Teleskopický rad." },
 { q: "Ktorý rad diverguje?", o: ["Σ1/n", "Σ1/n²", "Σ1/2ⁿ", "Σn/2ⁿ"], e: "Harmonický rad Σ1/n diverguje, hoci 1/n → 0. Ostatné konvergujú.", h: "Σ1/nᵖ konverguje len pre p &gt; 1." },
 { q: "Čo vieš o rade Σaₙ, ak lim aₙ = 1/3?", o: ["diverguje", "konverguje", "konverguje so súčtom 1/3", "nedá sa rozhodnúť"], e: "Nutná podmienka konvergencie je aₙ → 0. Tu aₙ ↛ 0, rad diverguje.", h: "Nutná podmienka." },
 { q: "Čo dá podielové kritérium pre Σn⁵/5ⁿ?", o: ["q = 1/5, konverguje", "q = 1, nerozhodne", "q = 5, diverguje", "q = 0, konverguje"], e: "aₙ₊₁/aₙ = ((n + 1)/n)⁵·(1/5) → 1/5 &lt; 1 (príklad 2n).", h: "((n + 1)/n)⁵ → 1." },
 { q: "Ako konverguje Σ(−1)<sup>n+1</sup>/√(n + 1)?", o: ["neabsolútne", "absolútne", "diverguje", "nedá sa rozhodnúť"], e: "Leibniz: 1/√(n + 1) klesá k 0, rad konverguje. Σ1/√(n + 1) diverguje (1/√(n + 1) ≥ 1/(n + 1)), konvergencia je neabsolútna (príklad 3f).", h: "Leibniz a potom Σ|aₙ|." },
 { q: "Aký je polomer konvergencie Σ5ⁿxⁿ?", o: ["1/5", "5", "1", "∞"], e: "R = lim 5ⁿ/5<sup>n+1</sup> = 1/5 (príklad 4a).", h: "R = lim |aₙ/aₙ₊₁|." },
 { q: "Aký je súčet Σ<sub>n=1</sub><sup>∞</sup> n/2ⁿ?", o: ["2", "1", "1/2", "ln 2"], e: "Σn·xⁿ = x/(1 − x)², pre x = 1/2: (1/2)/(1/4) = 2 (príklad 5b).", h: "Derivácia geometrického radu." },
 { q: "Aký je obor konvergencie Σ<sub>n=1</sub><sup>∞</sup> (x − 1)ⁿ/n?", o: ["⟨0, 2) · 0 patrí, 2 nepatrí", "(0, 2) · 0 nepatrí, 2 nepatrí", "⟨0, 2⟩ · 0 patrí, 2 patrí", "(0, 2⟩ · 0 nepatrí, 2 patrí"], e: "R = 1, stred 1. Pre x = 2 je to Σ1/n (diverguje), pre x = 0 Σ(−1)ⁿ/n (konverguje podľa Leibniza) (príklad 4d).", h: "Polomer, potom oba krajné body.", b: true }
]
}
],
boss: []
});

/* pomocné funkcie pre počítacie úlohy Matematiky */
const maC = x => String(x).replace(".", ",").replace("-", "−");   // číslo s desatinnou čiarkou a pravým mínusom
const maFr = (p, q) => { const g = (a, b) => b ? g(b, a % b) : Math.abs(a); if (q < 0) { p = -p; q = -q; } const d = g(p, q) || 1; return maC(q / d === 1 ? p / d : `${p / d}/${q / d}`); };
const maV = a => "(" + a.map(maC).join("; ") + ")";
const maDet3 = m => m[0][0] * m[1][1] * m[2][2] + m[0][1] * m[1][2] * m[2][0] + m[0][2] * m[1][0] * m[2][1] - m[0][2] * m[1][1] * m[2][0] - m[0][0] * m[1][2] * m[2][1] - m[0][1] * m[1][0] * m[2][2];
const maNz = () => rnd([-3, -2, -1, 1, 2, 3, 4]);
const maS = s => s.replace(/(^|[\s(=·,+/])-(?=\d)/g, "$1−");   // mínus v texte s číslami
const maLin = (cs, vars) => cs.map((c, i) => `${i ? (c < 0 ? " − " : " + ") : (c < 0 ? "−" : "")}${Math.abs(c) === 1 ? "" : Math.abs(c)}${vars[i]}`).join("");   // ľavá strana rovnice: maLin([2, -1], "xy") = 2x − y
const maPoly = cs => cs.map((c, i) => [c, cs.length - 1 - i]).filter(([c]) => c).map(([c, p], j) => `${j ? (c < 0 ? " − " : " + ") : (c < 0 ? "−" : "")}${Math.abs(c) === 1 && p ? "" : maC(Math.abs(c))}${p ? "x" + (p > 1 ? sup(p) : "") : ""}`).join("") || "0";   // mnohočlen od najvyššej mocniny: maPoly([1, -3, 0, 4]) = x³ − 3x² + 4
const maF = r => r ? `(x ${r > 0 ? "−" : "+"} ${maC(Math.abs(r))})` : "x";   // koreňový činiteľ (x − r)
const maUniq = (cands, n) => cands.filter((x, i, a) => a.indexOf(x) === i).slice(0, n);   // rôzne možnosti, správna ostáva prvá
const maK = (p, q) => { const f = maFr(p, q); return f === "1" ? "" : f === "−1" ? "−" : f.includes("/") ? (f[0] === "−" ? `−(${f.slice(1)})·` : `(${f})·`) : f + "·"; };   // koeficient pred výrazom: maK(3, 2) = (3/2)·, maK(-1, 1) = −
const maAbs = r => r ? `|x ${r > 0 ? "−" : "+"} ${maC(Math.abs(r))}|` : "|x|";   // |x − r|
const maJoin = ts => ts.filter(t => t && t !== "0").map((t, i) => i === 0 ? t : t[0] === "−" ? " − " + t.slice(1) : " + " + t).join("") || "0";   // členy súčtu so správnymi znamienkami
const maMono = (n, d, p) => { if (!n) return ""; const [nn, dd] = maFr(n, d).split("/"), c = nn === "1" ? "" : nn === "−1" ? "−" : nn; return `${c}x${p > 1 ? sup(p) : ""}${dd ? "/" + dd : ""}`; };   // člen (n/d)·xᵖ: maMono(1, 3, 3) = x³/3
const maPar = t => t[0] === "−" ? `(${t})` : t;   // záporné číslo v zátvorke pri odčítaní
const maSer = cs => maJoin(cs.map(([n, d], p) => !n ? "" : p ? maMono(n, d, p) : maFr(n, d)));   // mnohočlen z koeficientov [čitateľ, menovateľ] od x⁰: maSer([[0, 1], [1, 1], [1, 2]]) = x + x²/2

/* počítacie úlohy rovnakého typu ako v zadaniach cvičení */
GEN.ma1 = {
 l1: [
  () => { const typ = rnd(["ln", "sqrt"]), a = rnd([1, 2, 3]), b = rnd([-6, -4, -2, 2, 4, 6]), cs = maFr(-b, a), inner = `${a === 1 ? "" : a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
    const fx = typ === "ln" ? `ln(${inner})` : `√(${inner})`, right = typ === "ln" ? `(${cs}; ∞)` : `⟨${cs}; ∞)`, other = typ === "ln" ? `⟨${cs}; ∞)` : `(${cs}; ∞)`;
    return kalk(false, hint(typ === "ln" ? "Argument logaritmu musí byť kladný (ostrá nerovnosť)." : "Výraz pod odmocninou musí byť nezáporný.", { q: `Aký je definičný obor funkcie f(x) = ${fx}?`, o: [right, other, `(−∞; ${cs})`, `ℝ ∖ {${cs}}`], e: kroky(
      `Karta <b>Podmienky definičného oboru</b>: ${typ === "ln" ? "ln u: u &gt; 0" : "√u: u ≥ 0"}.`,
      `${inner} ${typ === "ln" ? "&gt;" : "≥"} 0 ⇒ ${a === 1 ? "" : a}x ${typ === "ln" ? "&gt;" : "≥"} ${maC(-b)}${a === 1 ? "" : ` ⇒ x ${typ === "ln" ? "&gt;" : "≥"} ${cs}`}.`,
      `D(f) = ${right}${typ === "ln" ? " (krajný bod nepatrí, ln 0 neexistuje)" : " (krajný bod patrí, √0 = 0)"}.`) })); },
  () => { const [f, p] = rnd([["x² + cos x", "párna"], ["x³ − sin x", "nepárna"], ["x² + x", "ani párna, ani nepárna"], ["|x|·sin x", "nepárna"], ["eˣ + e<sup>−x</sup>", "párna"], ["x·e<sup>x²</sup>", "nepárna"], ["x⁴ − 3x²", "párna"], ["ln(1 + x²)", "párna"], ["tg x + x", "nepárna"], ["eˣ", "ani párna, ani nepárna"]]);
    return kalk(false, hint("Dosaď −x a porovnaj s f(x) a s −f(x).", { q: `Je funkcia f(x) = ${f} párna, nepárna, alebo ani jedno?`, o: [p].concat(["párna", "nepárna", "ani párna, ani nepárna", "periodická"].filter(x => x !== p)).slice(0, 4), e: kroky(
      "Karta <b>Párnosť</b>: párna f(−x) = f(x), nepárna f(−x) = −f(x).",
      "Pomôcka: x², x⁴, cos x, |x|, ln(1 + x²) sú párne; x, x³, sin x, tg x sú nepárne. Súčin párnej a nepárnej je nepárny, súčet párnej a nepárnej nie je ani jedno.",
      `f(x) = ${f} je ${p}.`) })); },
  () => { const a = rnd([1, 2, 3]), b = rnd([-3, -1, 1, 2]), c = rnd([1, 2, 4]), x0 = rnd([-2, -1, 1, 2, 3]), g0 = a * x0 + b, fg = g0 * g0 - c, gf = a * (x0 * x0 - c) + b;
    return kalk(false, hint("Najprv vypočítaj vnútornú g(x₀), výsledok dosaď do f.", mk(`f(x) = x² − ${c}, g(x) = ${a === 1 ? "" : a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}. Vypočítaj (f ∘ g)(${maC(x0)}).`, fg, "", [gf, g0, fg + 2 * c, g0 * g0 + c, fg + 1, fg - 1], kroky(
      "Karta <b>Zložená funkcia</b>: (f ∘ g)(x₀) = f(g(x₀)).",
      maS(`g(${x0}) = ${a}·(${x0}) ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${g0}.`),
      maS(`f(${g0}) = (${g0})² − ${c} = ${fg}.`),
      maS(`Pozor: (g ∘ f)(${x0}) = g(f(${x0})) = ${gf} je iné číslo.`))))); },
  () => { const x0 = rnd([0.7, 1.3, 2.4, 3.7]), [nf, f, ng, g] = rnd([["ln x", Math.log, "x² + 1", t => t * t + 1], ["sin x", Math.sin, "2x − 1", t => 2 * t - 1], ["eˣ", Math.exp, "1/(x + 1)", t => 1 / (t + 1)], ["√x", Math.sqrt, "x² + 3", t => t * t + 3]]), gv = g(x0), r = f(gv);
    return kalk(true, hint("Najprv g(x₀), potom f z výsledku. Uhly v radiánoch.", mk(`f(x) = ${nf}, g(x) = ${ng}. Vypočítaj (f ∘ g)(${maC(x0)}).`, r, "", [g(f(x0)), f(x0), gv], kroky(
      "Karta <b>Zložená funkcia</b>: (f ∘ g)(x₀) = f(g(x₀)).",
      `g(${maC(x0)}) = ${num(gv, 5)}.`,
      `f(${num(gv, 5)}) = ${num(r, 5)}${nf === "sin x" ? " (kalkulačka v radiánoch)" : ""}.`,
      `Pre porovnanie g(f(${maC(x0)})) = ${num(g(f(x0)), 5)}, poradie je dôležité.`), 4))); }
 ],
 l2: [
  () => { let u, v, d; do { u = [maNz(), maNz()]; v = [maNz(), maNz()]; d = u[0] * v[1] - u[1] * v[0]; } while (!d); const al = rnd([-2, -1, 1, 2, 3]), be = rnd([-2, -1, 1, 2]), a = [al * u[0] + be * v[0], al * u[1] + be * v[1]];
    return kalk(false, hint("Zapíš αu + βv = a po zložkách a vyrieš sústavu dvoch rovníc.", { q: `Vyjadri a = ${maV(a)} ako lineárnu kombináciu αu + βv vektorov u = ${maV(u)}, v = ${maV(v)}.`, o: maUniq([[al, be], [be, al], [al + 1, be - 1], [-al, -be], [al - 1, be + 1], [al, -be]].map(([p, q]) => `α = ${maC(p)}, β = ${maC(q)}`), 4), e: kroky(
      "Karta <b>Lineárna kombinácia</b>: αu + βv = a po zložkách.",
      maS(`1. zložka: ${maLin([u[0], v[0]], "αβ")} = ${a[0]}; 2. zložka: ${maLin([u[1], v[1]], "αβ")} = ${a[1]}.`),
      maS(`Determinant sústavy D = (${u[0]})·(${v[1]}) − (${v[0]})·(${u[1]}) = ${d} ≠ 0, riešenie je jediné; vyrieš dosadením alebo sčítaním násobkov rovníc.`),
      maS(`α = ${al}, β = ${be}. Kontrola: ${al}·${maV(u)} + (${be})·${maV(v)} = ${maV(a)}.`)) })); },
  () => { const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; let u, v, w; do { u = [maNz(), maNz(), maNz()]; v = [maNz(), maNz(), maNz()]; w = rnd([true, false]) ? [u[0] + v[0], u[1] + v[1], u[2] + v[2]] : [maNz(), maNz(), maNz()]; } while (!dot(u, v) && !dot(u, w) && !dot(v, w)); const d = maDet3([u, v, w]), yes = "lineárne nezávislé, tvoria bázu ℝ³", no = "lineárne závislé, netvoria bázu";
    return kalk(false, hint("Zapíš vektory do riadkov matice 3 × 3 a vypočítaj determinant (Sarrus).", { q: `Sú vektory u = ${maV(u)}, v = ${maV(v)}, w = ${maV(w)} lineárne nezávislé?`, o: [d ? yes : no, d ? no : yes, "sú navzájom kolmé", "nedá sa rozhodnúť bez ďalších údajov"], e: kroky(
      "Karta <b>Lineárna nezávislosť</b>: determinant z vektorov v riadkoch.",
      maS(`Sarrus pre ${mat([u, v, w])}: diagonály dolu ${u[0] * v[1] * w[2] + u[1] * v[2] * w[0] + u[2] * v[0] * w[1]}, hore ${u[2] * v[1] * w[0] + u[0] * v[2] * w[1] + u[1] * v[0] * w[2]}, det = ${d}.`),
      d === 0 ? "det = 0 ⇒ závislé (jeden vektor sa dá vyjadriť z ostatných), bázu netvoria." : "det ≠ 0 ⇒ nezávislé, tri nezávislé vektory v ℝ³ tvoria bázu.") })); },
  () => { const u = [maNz(), maNz(), maNz()], v = [maNz(), maNz(), maNz()], s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    return kalk(false, hint("u·v = u₁v₁ + u₂v₂ + u₃v₃.", mk(`Vypočítaj skalárny súčin u·v pre u = ${maV(u)}, v = ${maV(v)}.`, s, "", [u[0] * v[0] + u[1] * v[1], s + 2, s - 3, s + 5, s - 1], kroky(
      "Karta <b>Skalárny súčin</b>.",
      maS(`u·v = (${u[0]})·(${v[0]}) + (${u[1]})·(${v[1]}) + (${u[2]})·(${v[2]}) = ${s}.`),
      s === 0 ? "Súčin je 0 ⇒ vektory sú kolmé." : "Súčin nie je 0 ⇒ vektory nie sú kolmé.")))); },
  () => { let u, v, s; do { u = [maNz(), maNz(), maNz()]; v = [maNz(), maNz(), maNz()]; s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; } while (!s || (u[1] * v[2] === u[2] * v[1] && u[2] * v[0] === u[0] * v[2] && u[0] * v[1] === u[1] * v[0])); const nu = Math.hypot(...u), nv = Math.hypot(...v), c = s / (nu * nv), phi = Math.acos(c) * 180 / Math.PI;
    const deg = q => { q.o = q.o.map(o => o + "°"); return q; };
    return kalk(true, hint("cos φ = u·v/(|u|·|v|), potom φ = arccos(…).", deg(mk(`Aký uhol zvierajú vektory u = ${maV(u)} a v = ${maV(v)}?`, phi, "", [180 - phi, phi / 2, 90 - phi / 3], kroky(
      "Karta <b>Uhol vektorov</b>: cos φ = u·v/(|u|·|v|).",
      `u·v = ${maC(s)}.`,
      `|u| = √${u[0] ** 2 + u[1] ** 2 + u[2] ** 2} = ${num(nu, 4)}, |v| = √${v[0] ** 2 + v[1] ** 2 + v[2] ** 2} = ${num(nv, 4)}.`,
      `cos φ = ${maC(s)} / (${num(nu, 4)} · ${num(nv, 4)}) = ${num(c, 4)}.`,
      `φ = arccos(${num(c, 4)}) = ${num(phi, 4)}°. V kalkulačke: acos(…)*180/pi.`), 4)))); }
 ],
 l3: [
  () => { const A = [[maNz(), maNz()], [maNz(), maNz()]], B = [[maNz(), maNz()], [maNz(), maNz()]], P = (X, Y) => [[X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]], [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]]], AB = P(A, B), BA = P(B, A);
    const cand = [AB, BA, [[A[0][0] * B[0][0], A[0][1] * B[0][1]], [A[1][0] * B[1][0], A[1][1] * B[1][1]]], [[AB[0][0], AB[1][0]], [AB[0][1], AB[1][1]]], [[AB[0][0] + 1, AB[0][1]], [AB[1][0], AB[1][1] - 1]], [[-AB[0][0], AB[0][1]], [AB[1][0], -AB[1][1] + 2]]].map(mat).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
    return kalk(false, hint("Prvok (AB)ᵢⱼ = i-tý riadok A krát j-tý stĺpec B.", { q: `Vypočítaj AB pre A = ${mat(A)}, B = ${mat(B)}.`, o: cand, e: kroky(
      "Karta <b>Súčin matíc</b>.",
      maS(`(AB)₁₁ = (${A[0][0]})·(${B[0][0]}) + (${A[0][1]})·(${B[1][0]}) = ${AB[0][0]}; (AB)₁₂ = (${A[0][0]})·(${B[0][1]}) + (${A[0][1]})·(${B[1][1]}) = ${AB[0][1]}.`),
      maS(`(AB)₂₁ = (${A[1][0]})·(${B[0][0]}) + (${A[1][1]})·(${B[1][0]}) = ${AB[1][0]}; (AB)₂₂ = (${A[1][0]})·(${B[0][1]}) + (${A[1][1]})·(${B[1][1]}) = ${AB[1][1]}.`),
      `AB = ${mat(AB)}; pre porovnanie BA = ${mat(BA)}.`) })); },
  () => { const M = [[maNz(), maNz(), maNz()], [maNz(), maNz(), maNz()], [maNz(), maNz(), maNz()]], d = maDet3(M), p = M[0][0] * M[1][1] * M[2][2] + M[0][1] * M[1][2] * M[2][0] + M[0][2] * M[1][0] * M[2][1], m = p - d;
    return kalk(false, hint("Sarrus: tri diagonály dolu mínus tri diagonály hore.", mk(`Vypočítaj determinant ${mat(M)}.`, d, "", [p + m, d + 6, p, d - 4, d + 10], kroky(
      "Karta <b>Determinant 3 × 3 (Sarrus)</b>.",
      maS(`Diagonály dolu: (${M[0][0]})(${M[1][1]})(${M[2][2]}) + (${M[0][1]})(${M[1][2]})(${M[2][0]}) + (${M[0][2]})(${M[1][0]})(${M[2][1]}) = ${p}.`),
      maS(`Diagonály hore: (${M[0][2]})(${M[1][1]})(${M[2][0]}) + (${M[0][0]})(${M[1][2]})(${M[2][1]}) + (${M[0][1]})(${M[1][0]})(${M[2][2]}) = ${m}.`),
      maS(`det = ${p} − (${m}) = ${d}.`))))); },
  () => { const r1 = [maNz(), maNz(), maNz()], r2 = [maNz(), maNz(), maNz()], k = rnd([1, 2, 3]), c = rnd([-2, 2, 3]), rows = k === 1 ? [r1, r1.map(x => x * c), r1.map(x => -x)] : k === 2 ? [r1, r2, r1.map((x, i) => x + c * r2[i])] : [r1, r2, [maNz(), maNz(), maNz()]];
    const minors = [[0, 1], [0, 2], [1, 2]].flatMap(([i, j]) => [[0, 1], [0, 2], [1, 2]].map(([a, b]) => rows[i][a] * rows[j][b] - rows[i][b] * rows[j][a])), h = maDet3(rows) ? 3 : minors.some(x => x) ? 2 : 1;
    return kalk(false, hint("Hľadaj riadky, ktoré sú násobkom alebo súčtom iných; alebo GEM.", { q: `Aká je hodnosť matice ${mat(rows)}?`, o: [String(h)].concat(["1", "2", "3", "0"].filter(x => x !== String(h))).slice(0, 4), e: kroky(
      "Karta <b>Hodnosť</b>: počet lineárne nezávislých riadkov.",
      h === 3 ? `det = ${maC(maDet3(rows))} ≠ 0, všetky tri riadky sú nezávislé.` : h === 2 ? `det = 0, riadky sú závislé, h &lt; 3. Niektoré dva riadky nie sú násobkami (ich minor 2 × 2 je nenulový), preto h ≥ 2.` : "Všetky riadky sú násobkami prvého.",
      `h(A) = ${h}.`) })); },
  () => { const M = [[maNz() + 0.5, maNz(), 1.2], [0.8, maNz() - 0.5, maNz()], [maNz(), 2.5, maNz() + 0.3]], d = maDet3(M), dn = M[0][0] * M[1][1] * M[2][2] + M[0][1] * M[1][2] * M[2][0] + M[0][2] * M[1][0] * M[2][1];
    return kalk(true, hint("Sarrus; čísla zadaj do kalkulačky po diagonálach.", mk(`Vypočítaj determinant ${mat(M)}.`, d, "", [-d, d * 2, dn], kroky(
      "Karta <b>Determinant 3 × 3 (Sarrus)</b>.",
      `Diagonály dolu spolu: ${num(dn, 5)}.`,
      `Diagonály hore spolu: ${num(dn - d, 5)}.`,
      `det = ${num(dn, 5)} − (${num(dn - d, 5)}) = ${num(d, 5)}.`), 4))); }
 ],
 l4: [
  () => { let a, b, c, d, D; do { a = maNz(); b = maNz(); c = maNz(); d = maNz(); D = a * d - b * c; } while (!D); const x = rnd([-3, -2, -1, 1, 2, 3, 4, 5]), y = rnd([-3, -1, 1, 2, 3, 4]), e = a * x + b * y, f = c * x + d * y, Dx = e * d - b * f, Dy = a * f - e * c;
    const eq = (p, q, r) => `${maLin([p, q], "xy")} = ${maC(r)}`;
    return kalk(false, hint("Cramer: D z koeficientov, Dₓ a D<sub>y</sub> s nahradeným stĺpcom.", { q: `Vyrieš Cramerovým pravidlom: ${eq(a, b, e)}, ${eq(c, d, f)}.`, o: maUniq([[x, y], [y, x], [-x, y], [x + 1, y - 1], [x + 2, y], [x, -y], [x - 1, y + 1]].map(([p, q]) => `x = ${maC(p)}, y = ${maC(q)}`), 4), e: kroky(
      "Karta <b>Cramerovo pravidlo</b>.",
      maS(`D = (${a})·(${d}) − (${b})·(${c}) = ${D}.`),
      maS(`Dₓ = (${e})·(${d}) − (${b})·(${f}) = ${Dx}; D<sub>y</sub> = (${a})·(${f}) − (${e})·(${c}) = ${Dy}.`),
      maS(`x = Dₓ/D = ${Dx}/${D} = ${x}; y = D<sub>y</sub>/D = ${Dy}/${D} = ${y}.`)) })); },
  () => { let A, D; do { A = [[1, maNz(), maNz()], [maNz(), maNz(), maNz()], [maNz(), maNz(), maNz()]]; D = maDet3(A); } while (!D); const s = [rnd([-2, -1, 1, 2, 3]), rnd([-1, 1, 2, 3]), rnd([-2, 1, 2, 4])], b = A.map(r => r[0] * s[0] + r[1] * s[1] + r[2] * s[2]);
    const R = A.map((r, i) => r.concat(b[i])), sub = (r, k, t) => r.map((x, j) => x - k * t[j]), gcd = (x, y) => y ? gcd(y, x % y) : Math.abs(x), aug = rows => mat(rows.map(r => r.slice(0, 3).concat(["|", r[3]]).map(maC)));
    const e2 = sub(R[1], R[1][0], R[0]), e3 = sub(R[2], R[2][0], R[0]), swap = !e2[1], r2 = swap ? e3 : e2, r3 = swap ? e2 : e3, pp = r2[1], qq = r3[1], full = r3.map((x, j) => pp * x - qq * r2[j]), k = full.reduce(gcd, 0) * Math.sign(full[2]), r4 = full.map(x => x / k);
    return kalk(false, hint("GEM: z rozšírenej matice urob stupňovitý tvar a dosadzuj odspodu.", { q: `Vyrieš sústavu: ${A.map((r, i) => `${maLin(r, "xyz")} = ${maC(b[i])}`).join(", ")}.`, o: maUniq([s, [s[1], s[0], s[2]], [s[0], s[1], -s[2]], s.map(t => t + 1), s.map(t => t - 1)].map(maV), 4), e: kroky(
      `Karta <b>GEM</b>: rozšírená matica ${aug(R)}.`,
      maS(`Vynuluj 1. stĺpec pod jednotkou: R₂ − (${R[1][0]})·R₁ a R₃ − (${R[2][0]})·R₁ ⇒ ${aug([R[0], e2, e3])}${swap ? ". Druhý riadok má v 2. stĺpci nulu, vymeň R₂ a R₃" : ""}.`),
      maS(`Vynuluj 2. stĺpec v treťom riadku: (${pp})·R₃ − (${qq})·R₂${k === 1 ? "" : `, potom vydeľ (${k})`} ⇒ ${aug([R[0], r2, r4])}.`),
      maS(`Z 3. riadku: ${r4[2] === 1 ? "" : r4[2]}z = ${r4[3]}${r4[2] === 1 ? "" : ` ⇒ z = ${s[2]}`}. Z 2. riadku: (${r2[1]})·y + (${r2[2]})·(${s[2]}) = ${r2[3]} ⇒ y = ${s[1]}. Z 1. riadku: x = ${b[0]} − (${A[0][1]})·(${s[1]}) − (${A[0][2]})·(${s[2]}) = ${s[0]}.`),
      `(x; y; z) = ${maV(s)}.`) })); },
  () => { let a, b, c, d; do { a = maNz(); b = maNz(); c = maNz(); d = maNz(); } while (Math.abs(a * d - b * c) !== 1); const D = a * d - b * c, inv = [[d / D, -b / D], [-c / D, a / D]];
    return kalk(false, hint("A⁻¹ = (1/det A)·(d −b; −c a).", { q: `Urči inverznú maticu k A = ${mat([[a, b], [c, d]])}.`, o: [inv, [[d, b], [c, a]], [[a, -b], [-c, d]], [[-inv[0][0], inv[0][1]], [inv[1][0], -inv[1][1]]]].map(mat).filter((x, i, arr) => arr.indexOf(x) === i).concat([mat([[inv[0][0] + 1, inv[0][1]], [inv[1][0], inv[1][1]]])]).slice(0, 4), e: kroky(
      "Karta <b>Inverzná matica 2 × 2</b>.",
      maS(`det A = (${a})·(${d}) − (${b})·(${c}) = ${D}.`),
      `Vymeň prvky na diagonále, zmeň znamienka vedľajšej: ${mat([[d, -b], [-c, a]])}; vydeľ ${maC(D)}.`,
      `A⁻¹ = ${mat(inv)}; kontrola A·A⁻¹ = I.`) })); },
  () => { const a = rnd([1.2, 2.5, 3.1]), b = rnd([-1.4, 0.8, 2.2]), c = rnd([0.6, 1.5, -2.3]), d = rnd([2.4, -1.1, 3.6]), e = rnd([4.2, -3.5, 7.1]), f = rnd([1.9, -2.8, 5.3]), D = a * d - b * c, Dx = e * d - b * f, x = Dx / D, y = (a * f - e * c) / D;
    return kalk(true, hint("Cramer s desatinnými číslami: D, Dₓ, D<sub>y</sub> na kalkulačke.", mk(`Vyrieš sústavu ${maC(a)}x ${b < 0 ? "−" : "+"} ${maC(Math.abs(b))}y = ${maC(e)}, ${maC(c)}x ${d < 0 ? "−" : "+"} ${maC(Math.abs(d))}y = ${maC(f)}. Aké je x?`, x, "", [y, (e * d + b * f) / D, -x], kroky(
      "Karta <b>Cramerovo pravidlo</b>.",
      `D = ${maC(a)}·(${maC(d)}) − (${maC(b)})·(${maC(c)}) = ${num(D, 5)}.`,
      `Dₓ = ${maC(e)}·(${maC(d)}) − (${maC(b)})·(${maC(f)}) = ${num(Dx, 5)}.`,
      `x = Dₓ/D = ${num(x, 5)} (pre úplnosť y = ${num(y, 5)}).`), 4))); }
 ],
 l5: [
  () => { const a = rnd([-3, -2, -1, 1, 2, 3]); let b, c; do { b = rnd([-4, -3, -2, -1, 0, 1, 2, 4]); c = rnd([-4, -3, -2, -1, 0, 1, 3, 4]); } while (b === a || c === a || b === c);
    const P = maPoly([1, -(a + b), a * b]), Q = maPoly([1, -(a + c), a * c]), ans = maFr(a - b, a - c);
    return kalk(false, hint("Dosadenie dá 0/0: rozlož čitateľ aj menovateľ a skráť spoločný činiteľ.", { q: `Vypočítaj lim<sub>x→${maC(a)}</sub> (${P})/(${Q}).`, o: maUniq([ans, maFr(a - c, a - b), "0", "neexistuje", maFr(b - a, a - c), "1"], 4), e: kroky(
      `Karta <b>Typ 0/0: rozklad a krátenie</b>: po dosadení x = ${maC(a)} vyjde 0/0, čitateľ aj menovateľ majú koreň ${maC(a)}.`,
      `Čitateľ ${P} = ${maF(a)}${maF(b)}, menovateľ ${Q} = ${maF(a)}${maF(c)}.`,
      `Skráť ${maF(a)}: zostane ${maF(b)}/${maF(c)}.`,
      maS(`Dosaď x = ${a}: (${a} − (${b}))/(${a} − (${c})) = ${a - b}/${a - c} = ${ans}.`)) })); },
  () => { const m = rnd([1, 2, 3]), n = rnd([1, 2, 3]), p = rnd([-4, -3, -2, 2, 3, 5]), q = rnd([-3, -2, 1, 2, 4]), dir = rnd(["∞", "−∞"]);
    const N = [p].concat(Array.from({ length: m }, () => rnd([-5, -2, -1, 1, 3, 7]))), D = [q].concat(Array.from({ length: n }, () => rnd([-6, -1, 1, 2, 5])));
    const s = Math.sign(p / q) * (dir === "−∞" && (m - n) % 2 ? -1 : 1), ans = m < n ? "0" : m === n ? maFr(p, q) : s > 0 ? "∞" : "−∞";
    const lead = `${maPoly([p].concat(Array(m).fill(0)))}/(${maPoly([q].concat(Array(n).fill(0)))})`;
    return kalk(false, hint("Rozhoduje najvyššia mocnina v čitateli a v menovateli.", { q: `Vypočítaj lim<sub>x→${dir}</sub> (${maPoly(N)})/(${maPoly(D)}).`, o: maUniq([ans, "0", maFr(p, q), "∞", "−∞", maFr(q, p)], 4), e: kroky(
      "Karta <b>Typ ∞/∞ pri racionálnej funkcii</b>: porovnaj stupne.",
      `Stupeň čitateľa m = ${m}, menovateľa n = ${n}; pre veľké |x| sa výraz správa ako ${lead}.`,
      m < n ? "m &lt; n ⇒ limita je 0." : m === n ? `m = n ⇒ podiel koeficientov pri najvyšších mocninách: ${maC(p)}/${maC(q)}${ans === `${maC(p)}/${maC(q)}` ? "" : ` = ${ans}`}.` : `m &gt; n ⇒ ±∞: (${maFr(p, q)})·x${m - n > 1 ? sup(m - n) : ""} pre x → ${dir} ide do ${ans}.`) })); },
  () => { const a = rnd([-2, -1, 1, 2, 3]); let c; do { c = rnd([-3, -2, -1, 1, 2, 4]); } while (a + c === 0); const side = rnd(["⁺", "⁻"]), up = a + c, ans = Math.sign(up) * (side === "⁺" ? 1 : -1) > 0 ? "+∞" : "−∞";
    return kalk(false, hint("Čitateľ sa blíži k nenulovému číslu, menovateľ k nule: výsledok je ±∞, rozhodne znamienko.", { q: `Vypočítaj lim<sub>x→${maC(a)}${side}</sub> (${maPoly([1, c])})/(${maPoly([1, -a])}).`, o: [ans, ans === "+∞" ? "−∞" : "+∞", "0", maC(up)], e: kroky(
      "Karta <b>Typ a/0</b>.",
      maS(`Čitateľ → ${a} + (${c}) = ${up}; menovateľ → ${a} − (${a}) = 0.`),
      `x → ${maC(a)}${side}: x ${side === "⁺" ? "&gt;" : "&lt;"} ${maC(a)}, menovateľ je ${side === "⁺" ? "kladný" : "záporný"}, teda → 0${side}.`,
      `${maC(up)}/0${side} = ${ans}.`) })); },
  () => { const b = rnd([1, 4, 9, 16]), r = Math.sqrt(b), k = rnd([1, 2, 3, 4, 5, 6]), kx = `${k === 1 ? "" : k}x`, inner = `${b} + ${kx}`, ans = maFr(k, 2 * r);
    return kalk(false, hint("Dosadenie dá 0/0. Vynásob čitateľ aj menovateľ súčtom odmocnín.", { q: `Vypočítaj lim<sub>x→0</sub> (√(${inner}) − ${r})/x.`, o: maUniq([ans, maFr(k, r), "0", maFr(1, 2 * r), maFr(k, 2), "neexistuje"], 4), e: kroky(
      `Karta <b>Racionalizácia</b>: vynásob aj vydeľ (√(${inner}) + ${r}), lebo (√A − √B)(√A + √B) = A − B.`,
      `Čitateľ: (√(${inner}) − ${r})(√(${inner}) + ${r}) = ${inner} − ${b} = ${kx}.`,
      `Po skrátení x: ${k}/(√(${inner}) + ${r}).`,
      `Dosaď x = 0: ${k}/(${r} + ${r}) = ${ans}.`) })); },
  () => { const a = rnd([-2, -1, 1, 2, 3]), k = rnd([-3, -2, 1, 2, 4]), r = rnd([-4, -1, 0, 3, 5]), c = k * a + r - a * a, R = maPoly([k, r]);
    return kalk(false, hint("Spojitá v bode a: hodnota f(a) = limita zľava = limita sprava.", { q: `Pre aké c je funkcia f(x) = x² + c pre x ≤ ${maC(a)} a f(x) = ${R} pre x &gt; ${maC(a)} spojitá v bode ${maC(a)}?`, o: maUniq([c, k * a + r + a * a, k * a + r, -c, c + 1, c - 2, c + 3].map(v => `c = ${maC(v)}`), 4), e: kroky(
      "Karta <b>Spojitosť</b>: lim<sub>x→a⁻</sub> f(x) = lim<sub>x→a⁺</sub> f(x) = f(a).",
      maS(`Zľava (bod ${a} patrí ľavej časti): f(${a}) = (${a})² + c = ${a * a} + c.`),
      maS(`Sprava: lim (${R}) = ${k}·(${a})${r ? ` ${r < 0 ? "−" : "+"} ${Math.abs(r)}` : ""} = ${k * a + r}.`),
      maS(`${a * a} + c = ${k * a + r} ⇒ c = ${c}.`)) })); },
  () => { const [nf, f] = rnd([["arctg x · √x", t => Math.atan(t) * Math.sqrt(t)], ["(eˣ − 1)/(x + 1)", t => (Math.exp(t) - 1) / (t + 1)], ["ln(x² + 1)/x", t => Math.log(t * t + 1) / t], ["sin x / x", t => Math.sin(t) / t], ["x·e<sup>−x</sup> + ln x", t => t * Math.exp(-t) + Math.log(t)]]), a = rnd([0.5, 1.2, 2.5, 3.4]), v = f(a);
    return kalk(true, hint("Funkcia je v bode spojitá: limita = funkčná hodnota. Uhly v radiánoch.", mk(`Vypočítaj lim<sub>x→${maC(a)}</sub> ${nf}.`, v, "", [f(a + 1), -v, v + 1], kroky(
      `Karta <b>Spojitosť</b>: ${nf} je elementárna funkcia a x = ${maC(a)} patrí do jej definičného oboru, preto je tam spojitá.`,
      `Limita = funkčná hodnota: dosaď x = ${maC(a)} do kalkulačky (v radiánoch).`,
      `lim = f(${maC(a)}) = ${num(v, 5)}.`), 4))); }
 ],
 l6: [
  () => { const a = rnd([2, 3, 4, 5]), n = rnd([2, 3, 4]), inner = `${a}x${sup(n)}`, xn1 = `x${n > 2 ? sup(n - 1) : ""}`, din = `${a * n}${xn1}`, sq = `${a * a}x${sup(2 * n)}`;
    const [fx, d, wrong, rule] = rnd([
      [`sin(${inner})`, `${din}·cos(${inner})`, [`cos(${inner})`, `−${din}·cos(${inner})`, `${din}·sin(${inner})`, `cos(${din})`], "(sin u)′ = cos u"],
      [`cos(${inner})`, `−${din}·sin(${inner})`, [`−sin(${inner})`, `${din}·sin(${inner})`, `−${din}·cos(${inner})`, `sin(${din})`], "(cos u)′ = −sin u"],
      [`e<sup>${inner}</sup>`, `${din}·e<sup>${inner}</sup>`, [`e<sup>${inner}</sup>`, `${din}·e<sup>${din}</sup>`, `${inner}·e<sup>${inner}</sup>`, `e<sup>${din}</sup>`], "(e<sup>u</sup>)′ = e<sup>u</sup>"],
      [`ln(${inner})`, `${n}/x`, [`1/(${inner})`, `${a * n}/x`, `${din}·ln(${inner})`, `${a}/x`], "(ln u)′ = 1/u"],
      [`arctg(${inner})`, `${din}/(1 + ${sq})`, [`1/(1 + ${sq})`, `${din}/(1 + ${inner})`, `−${din}/(1 + ${sq})`, `${din}/√(1 − ${sq})`], "(arctg u)′ = 1/(1 + u²)"]
    ]);
    return kalk(false, hint("Zložená funkcia: derivácia vonkajšej (vnútro nechaj) krát derivácia vnútra.", { q: `Zderivuj f(x) = ${fx}.`, o: maUniq([d].concat(wrong), 4), e: kroky(
      "Karta <b>Derivácia zloženej funkcie</b>: [f(g(x))]′ = f′(g(x))·g′(x).",
      `Vnútorná funkcia u = ${inner}, u′ = ${a}·${n}${xn1} = ${din} (karta <b>Derivácie mocnín</b>: (xⁿ)′ = nxⁿ⁻¹).`,
      `Vonkajšia funkcia: ${rule}${fx.startsWith("ln") ? `, teda 1/(${inner})` : ""}.`,
      fx.startsWith("ln") ? `f′(x) = ${din}/(${inner}) = ${n}/x (skráti sa ${a}${xn1}).` : `f′(x) = ${d}.`) })); },
  () => { let a, b, c, d, x0, D; do { a = maNz(); b = maNz(); c = rnd([1, 2, -1]); d = maNz(); x0 = rnd([-1, 0, 1, 2]); D = a * d - b * c; } while (!D || c * x0 + d === 0); const den = c * x0 + d, U = maPoly([a, b]), V = maPoly([c, d]), ans = maFr(D, den * den);
    return kalk(false, hint("Podiel: (u/v)′ = (u′v − uv′)/v², potom dosaď x₀.", { q: `Vypočítaj f′(${maC(x0)}) pre f(x) = (${U})/(${V}).`, o: maUniq([ans, maFr(-D, den * den), maFr(D, den), maFr(a, c), maFr(D + 2 * b * c, den * den), "0"], 4), e: kroky(
      "Karta <b>Pravidlá derivovania</b>, podiel: (u/v)′ = (u′v − uv′)/v².",
      maS(`u = ${U}, u′ = ${a}; v = ${V}, v′ = ${c}.`),
      maS(`f′(x) = ((${a})·(${V}) − (${U})·(${c}))/(${V})² = ${D}/(${V})².`),
      maS(`f′(${x0}) = ${D}/(${den})² = ${ans}.`)) })); },
  () => { const p = rnd([-4, -3, -2, -1, 1, 2, 3, 4]), q = rnd([-3, -1, 0, 1, 2, 5]), x0 = rnd([-2, -1, 0, 1, 2, 3]), f0 = x0 * x0 + p * x0 + q, k = 2 * x0 + p, m = f0 - k * x0, line = (s, t) => `y = ${maPoly([s, t])}`;
    return kalk(false, hint("y − f(x₀) = f′(x₀)(x − x₀).", { q: `Urči rovnicu dotyčnice ku grafu f(x) = ${maPoly([1, p, q])} v bode x₀ = ${maC(x0)}.`, o: maUniq([line(k, m), line(k, f0), line(f0, m), line(-k, m), line(k, m + k), line(k + 1, m), line(k, m + 2), line(k - 2, m - 1)], 4), e: kroky(
      "Karta <b>Dotyčnica</b>: y − f(x₀) = f′(x₀)(x − x₀).",
      maS(`f(${x0}) = (${x0})² + (${p})·(${x0}) + (${q}) = ${f0}.`),
      maS(`f′(x) = ${maPoly([2, p])}, f′(${x0}) = ${k}.`),
      maS(`y − (${f0}) = ${k}·(x − (${x0})) ⇒ ${line(k, m)}.`)) })); },
  () => { const a = rnd([2, 3, 4, 5]), n = rnd([5, 6, 7, 9, 13, 22, 35, 67]), fn = rnd(["sin", "cos"]), r = n % 4, co = `${a}${sup(n)}`;
    const cyc = c => fn === "sin" ? [`${c}·sin ${a}x`, `${c}·cos ${a}x`, `−${c}·sin ${a}x`, `−${c}·cos ${a}x`] : [`${c}·cos ${a}x`, `−${c}·sin ${a}x`, `−${c}·cos ${a}x`, `${c}·sin ${a}x`], all = cyc(co);
    return kalk(false, hint("Hľadaj vzor: po štyroch deriváciách sa funkcia vráti, rozhodne zvyšok n po delení 4.", { q: `Urči ${n}. deriváciu funkcie f(x) = ${fn} ${a}x.`, o: [all[r]].concat(all.filter((_, i) => i !== r)), e: kroky(
      `Karta <b>Vyššie derivácie</b>: každá derivácia pridá činiteľ ${a} (derivácia vnútra ${a}x) a posunie funkciu v cykle.`,
      `Prvé štyri derivácie: ${[1, 2, 3, 4].map(i => cyc(i === 1 ? String(a) : a + sup(i))[i % 4]).join(", ")}.`,
      `${n} = 4·${Math.floor(n / 4)} + ${r}, zvyšok ${r}.`,
      `f<sup>(${n})</sup>(x) = ${all[r]}.`) })); },
  () => { const [nf, f, df, x0, f0s, dfs, card] = rnd([
      ["√x", Math.sqrt, t => 1 / (2 * Math.sqrt(t)), rnd([4, 9, 16, 25]), null, "1/(2√x)", "Derivácie mocnín, exponenciál a logaritmov"],
      ["ln x", Math.log, t => 1 / t, 1, "ln 1 = 0", "1/x", "Derivácie mocnín, exponenciál a logaritmov"],
      ["arctg x", Math.atan, t => 1 / (1 + t * t), 1, "arctg 1 = π/4 ≈ 0,7854", "1/(1 + x²)", "Derivácie cyklometrických funkcií"],
      ["eˣ", Math.exp, Math.exp, 0, "e⁰ = 1", "eˣ", "Derivácie mocnín, exponenciál a logaritmov"],
      ["x³", t => t ** 3, t => 3 * t * t, 2, "2³ = 8", "3x²", "Derivácie mocnín, exponenciál a logaritmov"]]), h = rnd([0.1, -0.2, 0.05, 0.3, -0.04]), x1 = maC(+(x0 + h).toFixed(2)), d0 = df(x0), v = f(x0) + d0 * h;
    return kalk(true, hint("f(x₀ + h) ≈ f(x₀) + f′(x₀)·h.", mk(`Odhadni pomocou diferenciálu hodnotu f(${x1}) pre f(x) = ${nf} (x₀ = ${x0}, h = ${maC(h)}).`, v, "", [f(x0) - d0 * h, d0 * h, f(x0) + h], kroky(
      "Karta <b>Diferenciál</b>: f(x₀ + h) ≈ f(x₀) + f′(x₀)·h.",
      `f(${x0}) = ${f0s || `√${x0} = ${Math.sqrt(x0)}`}.`,
      `f′(x) = ${dfs} (karta <b>${card}</b>), f′(${x0}) = ${num(d0, 4)}.`,
      `df = f′(x₀)·h = ${num(d0, 4)}·(${maC(h)}) = ${num(d0 * h, 4)}.`,
      `f(${x1}) ≈ ${num(f(x0), 5)} + (${num(d0 * h, 4)}) = ${num(v, 4)} (presne ${num(f(x0 + h), 5)}).`), 4))); },
  () => { const [what, deg, poly, xs, sub, v, exact, t1] = rnd([
      () => { const h = rnd([0.2, 0.3, -0.1, 0.5]); return [`e<sup>${maC(h)}</sup>`, 2, "eˣ ≈ 1 + x + x²/2", `x = ${maC(h)}`, `1 + (${maC(h)}) + (${maC(h)})²/2`, 1 + h + h * h / 2, Math.exp(h), 1 + h]; },
      () => { const h = rnd([0.1, 0.2, 0.3]); return [`ln ${maC(1 + h)}`, 3, "ln(1 + x) ≈ x − x²/2 + x³/3", `ln ${maC(1 + h)} = ln(1 + ${maC(h)}), x = ${maC(h)}`, `${maC(h)} − ${maC(h)}²/2 + ${maC(h)}³/3`, h - h * h / 2 + h ** 3 / 3, Math.log(1 + h), h]; },
      () => { const al = rnd([10, 20, 35]), x = al * Math.PI / 180; return [`sin ${al}°`, 3, "sin x ≈ x − x³/6", `x = ${al}·π/180 = ${num(x, 5)} (karta <b>Stupne na radiány</b>)`, `${num(x, 5)} − ${num(x, 5)}³/6`, x - x ** 3 / 6, Math.sin(x), x]; },
      () => { const al = rnd([5, 10, 20]), x = al * Math.PI / 180; return [`cos ${al}°`, 2, "cos x ≈ 1 − x²/2", `x = ${al}·π/180 = ${num(x, 5)} (karta <b>Stupne na radiány</b>)`, `1 − ${num(x, 5)}²/2`, 1 - x * x / 2, Math.cos(x), 1]; }
    ])();
    return kalk(true, hint("Taylorov polynóm so stredom 0, dosaď malé x (uhol v radiánoch).", mk(`Odhadni ${what} Taylorovým polynómom ${deg}. stupňa so stredom 0.`, v, "", [t1, 2 * t1 - v, v + 2 * (v - t1)], kroky(
      `Karta <b>Taylorove polynómy so stredom 0</b>: ${poly}.`,
      `Dosaď ${xs}.`,
      `${sub} = ${num(v, 5)}.`,
      `Odhad ${num(v, 4)}; presná hodnota ${num(exact, 5)}.`), 4))); },
  () => { const [nm, a] = rnd([["exp", rnd([-2, -1, 2, 3])], ["cos", rnd([2, 3, 4])], ["ln", rnd([-2, -1, 2, 3])], ["x2exp", rnd([-2, -1, 2, 3])]]), a2 = a * a, a3 = a2 * a, F = (n, d = 1) => [n, d], ax = `${a === -1 ? "−" : maC(a)}x`, t = `(${ax})`, E = `e<sup>${ax}</sup>`, ln1 = `ln(1 ${a < 0 ? "−" : "+"} ${Math.abs(a) === 1 ? "" : Math.abs(a)}x)`;
    const ex = { f: `x·${E}`, g: E, m: 1, base: "eˣ ≈ 1 + x + x²/2 + x³/6", sub: `1 + ${t} + ${t}²/2 + ${t}³/6`, gc: [F(1), F(a), F(a2, 2), F(a3, 6)] };
    const V = {
      exp: ex,
      x2exp: Object.assign({}, ex, { f: `x²·${E}`, m: 2 }),
      cos: { f: `x·cos ${ax}`, g: `cos ${ax}`, m: 1, base: "cos x ≈ 1 − x²/2 + x⁴/24", sub: `1 − ${t}²/2 + ${t}⁴/24`, gc: [F(1), F(0), F(-a2, 2), F(0), F(a2 * a2, 24)] },
      ln: { f: `x·${ln1}`, g: ln1, m: 1, base: "ln(1 + x) ≈ x − x²/2 + x³/3", sub: `${t} − ${t}²/2 + ${t}³/3`, gc: [F(0), F(a), F(-a2, 2), F(a3, 3)] }
    }[nm];
    /* gc = rozvoj vnútornej funkcie po dosadení ax do tej mocniny, ktorú uvádza karta (eˣ a ln do x³, cos do x⁴); prod = vynásobený x alebo x²; T = prvé štyri koeficienty (T₃) */
    const prod = Array(V.m).fill(F(0)).concat(V.gc), T = prod.slice(0, 4), hi = prod.slice(4).some(c => c[0]), mx = V.m === 1 ? "x" : "x²", dg = V.gc.length - 1, X = [0.3, -0.7, 1.1, 2];
    const gcd = (p, q) => q ? gcd(q, p % q) : Math.abs(p), pc = s => /[\/−]/.test(s) ? `(${s})` : s;
    const asc = cs => cs.map(([n, d], p) => { const g = gcd(n, d); return !n ? "" : `${n < 0 ? "-" : "+"} ${Math.abs(n / g)}${p ? "*x" + (p > 1 ? "^" + p : "") : ""}${d / g === 1 ? "" : "/" + d / g}`; }).filter(Boolean).join(" ").replace(/^\+ /, "") || "0";   // mnohočlen v syntaxi kalkulačky
    const [n3, d3] = T[3], g3 = gcd(6 * n3, d3), c3 = maFr(n3, d3), f3 = maFr(6 * n3, d3);
    const steps = [
      { p: `Rozvoj ${V.g} so stredom 0 do x${sup(dg)} vrátane (ako na karte, za x dosaď ${ax}): ${V.g} ≈`, a: asc(V.gc), x: X, s: `${V.g} ≈ ${maSer(V.gc)}`, b: 4,
        h: `Karta <b>Taylorove polynómy so stredom 0</b>: ${V.base}. Každé x nahraď celou zátvorkou ${t} a umocňuj celú zátvorku (aj znamienko a číslo pred x).`,
        e: `Karta <b>Taylorove polynómy so stredom 0</b>: ${V.base}; za x dosaď ${ax}: ${V.g} ≈ ${V.sub} = ${maSer(V.gc)}.` },
      { p: `Taylorov polynóm 3. stupňa funkcie f(x) = ${V.f} so stredom 0: T₃(x) =`, a: asc(T), x: X, s: `T₃(x) = ${maSer(T)}`, b: 6,
        h: `Rozvoj z kroku 1 vynásob ${mx} a nechaj len mocniny najviac x³.`,
        e: `Vynásob ${mx}: ${V.f} ≈ ${mx}·(${maSer(V.gc)}) = ${maSer(prod)}. T₃ obsahuje mocniny najviac x³${hi ? ", vyššie vynechaj" : ""}: T₃(x) = ${maSer(T)}.` },
      { p: "Kontrola cez derivácie: f‴(0) =", a: d3 / g3 === 1 ? String(6 * n3 / g3) : `${6 * n3 / g3}/${d3 / g3}`, s: `f‴(0) = 3!·${pc(c3)} = ${f3}`, b: 4,
        h: "Karta <b>Taylorov polynóm</b>: koeficient pri x³ je f‴(0)/3!.",
        e: `Karta <b>Taylorov polynóm</b>: koeficient pri x³ je f‴(0)/3!, v T₃ je to ${c3}, teda f‴(0) = 3!·${pc(c3)} = 6·${pc(c3)} = ${f3}.` }
    ];
    return kalk(false, hint("Známy rozvoj: za x dosaď ax, vynásob a nechaj mocniny najviac x³.", { q: `Urči Taylorov polynóm 3. stupňa so stredom x₀ = 0 funkcie f(x) = ${V.f}. Môžeš použiť známe rozvoje.`, steps, e: kroky(...steps.map(s => s.e), `Výsledok: T₃(x) = ${maSer(T)}, f‴(0) = ${f3}.`) })); }
 ],
 l7: [
  () => { const a = rnd([2, 3, 4, 5]), b = rnd([1, 2, 3, 5, 6]), bs = b === 1 ? "" : b, bx = b === 1 ? "x" : `(${b}x)`, bd = b === 1 ? "" : ` / ${b}`;
    const [fx, step, ans] = rnd([
      [`sin ${a}x / ${bx}`, `(${a}cos ${a}x)${bd}`, maFr(a, b)],
      [`(e<sup>${a}x</sup> − 1)/${bx}`, `${a}e<sup>${a}x</sup>${bd}`, maFr(a, b)],
      [`ln(1 + ${a}x)/${bx}`, `(${a}/(1 + ${a}x))${bd}`, maFr(a, b)],
      [`tg ${a}x / sin ${bs}x`, `(${a}/cos²${a}x) / (${bs}cos ${bs}x)`, maFr(a, b)],
      [`(1 − cos ${a}x)/x²`, `${a}sin ${a}x / (2x), stále 0/0; znova: ${a * a}cos ${a}x / 2`, maFr(a * a, 2)]
    ]);
    return kalk(false, hint("Dosadenie dá 0/0: zderivuj čitateľ a menovateľ zvlášť.", { q: `Vypočítaj lim<sub>x→0</sub> ${fx}.`, o: maUniq([ans, maFr(b, a), "0", "1", "∞", maFr(a, 2 * b)], 4), e: kroky(
      "Dosadenie x = 0 dá 0/0. Karta <b>l'Hospitalovo pravidlo</b>: lim f/g = lim f′/g′.",
      `Derivácie čitateľa a menovateľa (karty <b>Základné derivácie</b> a <b>Pravidlá derivovania</b>, zložená funkcia): ${step}.`,
      `Dosaď x = 0: ${ans}.`) })); },
  () => { const s = rnd([-3, -2, -1, 0, 1, 2]), t = s + rnd([2, 4]), r = rnd([-5, -2, 0, 1, 4]), A = -1.5 * (s + t), B = 3 * s * t, f = x => x ** 3 + A * x * x + B * x + r, ok = `max v x = ${maC(s)}, min v x = ${maC(t)}`;
    return kalk(false, hint("f′(x) = 0, potom znamienko f′ okolo stacionárnych bodov.", { q: `Nájdi lokálne extrémy funkcie f(x) = ${maPoly([1, A, B, r])}.`, o: maUniq([ok, `max v x = ${maC(t)}, min v x = ${maC(s)}`, `max v x = ${maC(-t)}, min v x = ${maC(-s)}`, `max v x = ${maC(s + 1)}, min v x = ${maC(t + 1)}`, `len minimum v x = ${maC((s + t) / 2)}`], 4), e: kroky(
      "Karta <b>Lokálne extrémy</b>: f′(x) = 0 a zmena znamienka f′.",
      `f′(x) = ${maPoly([3, 2 * A, B])} = 3${maF(s)}${maF(t)}.`,
      `Stacionárne body x = ${maC(s)} a x = ${maC(t)}.`,
      `Znamienko f′: na (−∞; ${maC(s)}) +, na (${maC(s)}; ${maC(t)}) −, na (${maC(t)}; ∞) + ⇒ rastie, klesá, rastie (karta <b>Monotónnosť</b>).`,
      maS(`Maximum f(${s}) = ${f(s)}, minimum f(${t}) = ${f(t)}.`)) })); },
  () => { const a = rnd([1, 2, 3, -1]), b = rnd([-3, -1, 1, 2, 4]), c = rnd([-2, 1, 3, 5]), d = rnd([-2, -1, 1, 3]), q = b - a * d, P = maPoly([a, b, c]), Q = maPoly([1, d]), line = (k, m) => `y = ${maPoly([k, m])}`;
    return kalk(false, hint("k = lim f(x)/x, q = lim (f(x) − kx).", { q: `Urči šikmú asymptotu funkcie f(x) = (${P})/(${Q}) pre x → ∞.`, o: maUniq([line(a, q), line(a, b), line(a, b + a * d), line(b, c), line(a, c), "nemá šikmú asymptotu"], 4), e: kroky(
      "Karta <b>Asymptoty</b>: y = kx + q, k = lim f(x)/x, q = lim (f(x) − kx).",
      `k = lim (${P})/(x(${Q})) = ${maC(a)} (v čitateli aj menovateli je x², podiel koeficientov).`,
      maS(`f(x) − (${maPoly([a, 0])}) = (${P} − (${maPoly([a, a * d, 0])}))/(${Q}) = (${maPoly([q, c])})/(${Q}) → ${q}.`),
      `Šikmá asymptota ${line(a, q)}.`) })); },
  () => { const p = rnd([-9, -6, -3, 3, 6]), q = rnd([-4, -1, 2, 5]), r = rnd([-3, 0, 1, 4]), x0 = -p / 3, konv = rnd([true, false]), F = maPoly([1, p, q, r]);
    return kalk(false, hint("Rozhoduje znamienko druhej derivácie.", { q: konv ? `Na ktorom intervale je funkcia f(x) = ${F} konvexná?` : `V ktorom bode má funkcia f(x) = ${F} inflexný bod?`, o: konv ? [`(${maC(x0)}; ∞)`, `(−∞; ${maC(x0)})`, `(${maC(-x0)}; ∞)`, "ℝ"] : [`x = ${maC(x0)}`, `x = ${maC(-x0)}`, `x = ${maC(2 * x0)}`, "nemá inflexný bod"], e: kroky(
      "Karta <b>Konvexnosť a inflexný bod</b>: rozhoduje znamienko f″.",
      `f′(x) = ${maPoly([3, 2 * p, q])}, f″(x) = ${maPoly([6, 2 * p])}.`,
      maS(`f″(x) = 0 ⇒ x = ${-2 * p}/6 = ${x0}; f″ &lt; 0 pre x &lt; ${x0} (konkávna), f″ &gt; 0 pre x &gt; ${x0} (konvexná).`),
      konv ? `Konvexná na (${maC(x0)}; ∞).` : `f″ mení v x = ${maC(x0)} znamienko ⇒ inflexný bod x = ${maC(x0)}.`) })); },
  () => { const a = rnd([0.5, 1.5, -0.4, 2.5, -1.2]), b = rnd([1, 2, 3, -1]), ab = a * b, v = Math.exp(ab), bx = b === 1 ? "1/x" : b === -1 ? "−1/x" : `${b}/x`, base = `1 ${a < 0 ? "−" : "+"} ${maC(Math.abs(a))}x`;
    return kalk(true, hint("Typ 1^∞: f^g = e^(g·ln f), limitu exponentu vypočítaj l'Hospitalom.", mk(`Vypočítaj lim<sub>x→0</sub> (${base})<sup>${bx}</sup>.`, v, "", [Math.exp(a / b), Math.exp(a), ab, Math.exp(-ab)], kroky(
      "Typ 1<sup>∞</sup>. Karta <b>Prevod iných neurčitých výrazov</b>: f<sup>g</sup> = e<sup>g·ln f</sup>.",
      `Exponent: ${b === 1 ? "" : maC(b) + "·"}ln(${base})/x je typ 0/0.`,
      `l'Hospital: ${b === 1 ? "" : maC(b) + "·"}(${maC(a)}/(${base}))/1 → ${b === 1 ? maC(a) : `${maC(b)}·(${maC(a)}) = ${num(ab, 4)}`} (karta <b>Známa limita s číslom e</b>).`,
      `Výsledok e<sup>${num(ab, 4)}</sup> = ${num(v, 5)}.`), 4))); },
  () => { const a = rnd([0.4, 0.8, 1.5, 2.5, 0.25]), xm = 1 / a, v = xm / Math.E, ex = `e<sup>−${maC(a)}x</sup>`;
    return kalk(true, hint("f′(x) = 0 (súčin a zložená funkcia), potom dosaď do f.", mk(`Aká je maximálna hodnota funkcie f(x) = x·${ex} pre x ≥ 0?`, v, "", [xm, Math.exp(-a), a / Math.E], kroky(
      "Karty <b>Lokálne extrémy</b> a <b>Pravidlá derivovania</b> (súčin, zložená funkcia).",
      `f′(x) = ${ex} + x·(−${maC(a)})·${ex} = ${ex}(1 − ${maC(a)}x).`,
      `f′ = 0 ⇒ x = 1/${maC(a)} = ${num(xm, 4)}; f′ mení znamienko z + na − ⇒ maximum.`,
      `f(${num(xm, 4)}) = ${num(xm, 4)}·e<sup>−1</sup> = ${num(v, 4)}.`), 4))); },
  () => { const [p, k] = rnd([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]), r = Math.round(Math.hypot(p, k)), s = rnd([1, -1]), K = k * k, x0 = s * (p - r), x2 = s * (p + r), u0 = K - x0 * x0, C = maC, D = `(${C(-k)}; ${C(k)})`, sg = s < 0 ? "−" : "", quad = maPoly([1, -2 * s * p, -K]), X0 = maPar(C(x0));
    const val = `${maFr(p - r, p)} − ln ${u0}`, raw = `${C(p - r)}/${p} − ln ${u0}`, mono = (a, b, x, min) => min ? `klesá na (${a}; ${x}), rastie na (${x}; ${b})` : `rastie na (${a}; ${x}), klesá na (${x}; ${b})`, ok = mono(C(-k), C(k), C(x0), true), ext = kind => ` · lokálne ${kind} v x₀`;
    const steps = [
      { p: "Definičný obor je D(f) = (−a; a). Zadaj a =", a: String(k), s: `a = ${k}, D(f) = ${D}`, b: 2,
        h: `Karta <b>Podmienky definičného oboru</b>: argument logaritmu musí byť kladný. Vyrieš nerovnicu ${K} − x² &gt; 0.`,
        e: `Karta <b>Podmienky definičného oboru</b>: ln u: u &gt; 0, teda ${K} − x² &gt; 0 ⇒ x² &lt; ${K} ⇒ |x| &lt; ${k} ⇒ D(f) = ${D}, a = ${k}.` },
      { p: "Derivácia f′(x) =", a: `${s}/${p} + 2x/(${K} - x^2)`, x: [-2.3, -1.1, 0.35, 1.7, 2.45], s: `f′(x) = ${sg}1/${p} + 2x/(${K} − x²)`, b: 4,
        h: `Karty <b>Základné derivácie</b> a <b>Pravidlá derivovania</b>: člen ${sg}x/${p} je konštanta krát x, ln(${K} − x²) je zložená funkcia s vnútrom u = ${K} − x². Nezabudni na deriváciu vnútra a na mínus pred ln.`,
        e: `Karty <b>Základné derivácie</b> a <b>Pravidlá derivovania</b> (zložená funkcia: (ln u)′ = (1/u)·u′, u = ${K} − x², u′ = −2x): f′(x) = ${sg}1/${p} − (−2x)/(${K} − x²) = ${sg}1/${p} + 2x/(${K} − x²).` },
      { p: "Stacionárny bod v D(f): x₀ =", a: String(x0), s: `x₀ = ${C(x0)} (druhý koreň ${C(x2)} nepatrí do D(f))`, b: 3,
        h: "Karta <b>Lokálne extrémy</b>: polož f′(x) = 0. Zlož zlomky na spoločný menovateľ, čitateľ polož rovný nule (karta <b>Kvadratická rovnica</b>) a nechaj len koreň z D(f).",
        e: `Karta <b>Lokálne extrémy</b>: f′(x) = 0. Spoločný menovateľ: f′(x) = (${maPoly([-s, 2 * p, s * K])})/(${p}(${K} − x²)), čitateľ je nulový, keď ${quad} = 0${s > 0 ? " (vynásobené −1)" : ""}. Karta <b>Kvadratická rovnica</b>: x = (${C(2 * s * p)} ± √(${4 * p * p} + ${4 * K}))/2 = (${C(2 * s * p)} ± ${2 * r})/2, x = ${C(x0)} alebo x = ${C(x2)}. Bod ${C(x2)} nepatrí do D(f) = ${D}, stacionárny bod je len x₀ = ${C(x0)}.` },
      { p: "Monotónnosť a lokálny extrém (D(f) = (−a; a), x₀ je stacionárny bod):", o: [mono("−a", "a", "x₀", true) + ext("minimum"), mono("−a", "a", "x₀", true) + ext("maximum"), mono("−a", "a", "x₀", false) + ext("maximum"), mono("−∞", "∞", "x₀", true) + ext("minimum")], s: `${ok} · lokálne minimum v x₀ = ${C(x0)}`, b: 3,
        h: "Karta <b>Monotónnosť</b>: urči znamienko f′ naľavo a napravo od x₀, napr. dosaď x = 0 (menovateľ je na D(f) kladný). Karta <b>Lokálne extrémy</b>: typ extrému určí, ako f′ mení znamienko.",
        e: `Menovateľ ${p}(${K} − x²) je na D(f) kladný, f′ mení znamienko len v ${C(x0)}. f′(0) = ${sg}1/${p} ${s > 0 ? "&gt;" : "&lt;"} 0 a 0 leží ${s > 0 ? "vpravo" : "vľavo"} od ${C(x0)}: f ${ok} (karta <b>Monotónnosť</b>). Karta <b>Lokálne extrémy</b>: f′ mení znamienko z − na + ⇒ v x₀ = ${C(x0)} je lokálne minimum.` },
      { p: "Hodnota extrému f(x₀) = (presne, s ln)", a: `${p - r}/${p} - ln(${u0})`, s: `f(${C(x0)}) = ${val}`, b: 2,
        h: "Dosaď x₀ do pôvodnej funkcie f, nie do f′. Logaritmus nechaj v tvare ln.",
        e: `Dosaď x₀ do f: f(${C(x0)}) = ${sg}${X0}/${p} − ln(${K} − ${X0}²) = ${raw === val ? "" : raw + " = "}${val} (lokálne minimum).` }
    ];
    return kalk(false, hint("D(f) z podmienky logaritmu, potom f′ = 0 a znamienko f′; koreň mimo D(f) vyhoď.", { q: `Vyšetri funkciu f(x) = ${sg}x/${p} − ln(${K} − x²): urči definičný obor, lokálne extrémy a intervaly, kde rastie a klesá.`, steps, e: kroky(...steps.map(t => t.e), `Výsledok: D(f) = ${D}; f ${ok}; lokálne minimum f(${C(x0)}) = ${val}.`) })); },
  () => { let r, b, c, N; do { r = rnd([-2, -1, 1, 2]); b = rnd([-3, -2, -1, 0, 1, 2, 3]); c = rnd([-4, -3, -2, -1, 1, 2, 3, 4]); N = r ** 3 + b * r * r + c * r; } while (!N);
    const P = maPoly([1, b, c, 0]), Q = `${maF(r)}²`, q = b + 2 * r, R = maC(r), pl = N > 0 ? "+∞" : "−∞", mi = N > 0 ? "−∞" : "+∞", Q2 = maPoly([1, -2 * r, r * r]), Q3 = maPoly([1, -2 * r, r * r, 0]), A = maPoly([1, q]), rp = r < 0 ? `(${R})` : R;
    const lim = (l1, l2) => `lim<sub>x→x₀⁻</sub> f(x) = ${l1}, lim<sub>x→x₀⁺</sub> f(x) = ${l2}`, sub = maJoin([`${rp}³`, b ? `${maC(b)}·${rp}²` : "", `${maC(c)}·${rp}`]), kp = "šikmá y = kx + q";
    const steps = [
      { p: "Bod x₀, v ktorom f nie je definovaná: x₀ =", a: String(r), s: `x₀ = ${R}, D(f) = ℝ ∖ {${R}}`, b: 2,
        h: "Karta <b>Podmienky definičného oboru</b>: menovateľ ≠ 0. Kedy je menovateľ nulový?",
        e: `Karta <b>Podmienky definičného oboru</b>: menovateľ ≠ 0. ${Q} = 0 len pre x = ${R}, teda x₀ = ${R} a D(f) = ℝ ∖ {${R}}.` },
      { p: `Limita čitateľa v bode x₀: lim<sub>x→x₀</sub> (${P}) =`, a: String(N), s: `lim<sub>x→${R}</sub> (${P}) = ${maC(N)}`, b: 2,
        h: "Čitateľ je mnohočlen, limitu dostaneš dosadením x₀. Ak je x₀ záporné, daj ho do zátvorky a pozor na znamienka mocnín.",
        e: `Čitateľ je mnohočlen (spojitý), limitu dostaneš dosadením x = ${R}: ${sub} = ${maJoin([maC(r ** 3), maC(b * r * r), maC(c * r)])} = ${maC(N)}.` },
      { p: "Jednostranné limity f v bode x₀:", o: [lim(pl, pl), lim(mi, pl), lim(pl, mi), lim(mi, mi)], s: `lim<sub>x→${R}⁻</sub> f(x) = lim<sub>x→${R}⁺</sub> f(x) = ${pl}, zvislá asymptota x = ${R}`, b: 3,
        h: "Karta <b>Typ a/0</b>: rozhoduje znamienko čitateľa z kroku 2 a to, z ktorej strany ide menovateľ k 0. Aké znamienko má druhá mocnina?",
        e: `Karta <b>Typ a/0</b>: menovateľ ${Q} je druhá mocnina, k 0 ide z oboch strán cez kladné hodnoty (0⁺). Preto lim<sub>x→${R}⁻</sub> f(x) = lim<sub>x→${R}⁺</sub> f(x) = ${maC(N)}/0⁺ = ${pl}. Karta <b>Asymptoty</b>: limita je nekonečná, x = ${R} je zvislá asymptota.` },
      { p: "Smernica šikmej asymptoty k =", a: "1", s: "k = 1", b: 2,
        h: "Karta <b>Asymptoty</b>: k = lim f(x)/x. Menovateľ x(x − x₀)² roznásob a použi kartu <b>Typ ∞/∞ pri racionálnej funkcii</b>.",
        e: `Karta <b>Asymptoty</b>: k = lim<sub>x→±∞</sub> f(x)/x = lim (${P})/(${Q3}). Karta <b>Typ ∞/∞ pri racionálnej funkcii</b>: stupne sú rovnaké (3 = 3), k = podiel koeficientov pri x³ = 1/1 = 1.` },
      { p: "Posun šikmej asymptoty q =", a: String(q), s: `q = ${maC(q)}, šikmá asymptota y = ${A}`, b: 3,
        h: "Karta <b>Asymptoty</b>: q = lim (f(x) − kx). Zlož f(x) − x na jeden zlomok, x(x − x₀)² roznásob a odčítaj od čitateľa.",
        e: `Karta <b>Asymptoty</b>: q = lim<sub>x→±∞</sub> (f(x) − x). Spoločný menovateľ, x${Q} = ${Q3}: f(x) − x = (${P} − (${Q3}))/${Q} = (${maPoly([q, c - r * r, 0])})/(${Q2}). Karta <b>Typ ∞/∞ pri racionálnej funkcii</b>: ${q ? `stupne sú rovnaké (2 = 2), q = podiel koeficientov pri x² = ${maC(q)}/1 = ${maC(q)}` : "čitateľ má nižší stupeň (1 &lt; 2), q = 0"}. Šikmá asymptota y = ${A}.` },
      { p: "Asymptoty pre x → ±∞:", o: [`${kp} pre x → ∞ aj x → −∞, vodorovná nie je`, `${kp} len pre x → ∞, pre x → −∞ žiadna`, `${kp} a navyše vodorovná y = 1`, "žiadna, lebo lim<sub>x→±∞</sub> f(x) = ±∞"], s: `šikmá asymptota y = ${A} pre x → ∞ aj x → −∞, vodorovná nie je`, b: 2,
        h: "Karta <b>Asymptoty</b>: k a q sú limity pre x → ∞ aj pre x → −∞. Vodorovná asymptota je šikmá s k = 0.",
        e: `Karta <b>Asymptoty</b>: k a q vyjdú pre x → −∞ rovnako ako pre x → ∞ (karta <b>Typ ∞/∞ pri racionálnej funkcii</b> pozerá len na najvyššie mocniny), šikmá asymptota y = ${A} platí v oboch smeroch. Vodorovná asymptota je šikmá s k = 0, tu k = 1, preto vodorovná nie je. To, že f(x) → ±∞ (stupeň 3 &gt; 2), neznamená, že asymptota nie je: rozhoduje f(x)/x a f(x) − kx.` }];
    return kalk(false, hint("Zvislá asymptota: znamienko čitateľa delené 0⁺. Šikmá: k = lim f(x)/x, q = lim (f(x) − kx).", { q: `Urči limity funkcie f(x) = (${P})/${Q} v bode, kde nie je definovaná, a všetky jej asymptoty.`, steps, e: kroky(...steps.map(t => t.e),
      `Výsledok: D(f) = ℝ ∖ {${R}}, lim<sub>x→${R}⁻</sub> f(x) = lim<sub>x→${R}⁺</sub> f(x) = ${pl}, asymptoty x = ${R} a y = ${A} (pre x → ∞ aj x → −∞).`) })); }
 ],
 l8: [
  () => { const a = rnd([2, 3, 4, 5, -2, -3]), b = rnd([-5, -3, -1, 1, 2, 4]), k = rnd([1, 2, 3, 4, 6]), u = maPoly([a, b]), K = k === 1 ? "" : k, pa = a < 0 ? `(${maC(a)})` : a;
    const V = rnd([
      { f: `${K}cos(${u})`, F: `sin(${u})`, s: 1, t: "∫cos x dx = sin x", w: `cos(${u})` },
      { f: `${K}sin(${u})`, F: `cos(${u})`, s: -1, t: "∫sin x dx = −cos x", w: `sin(${u})` },
      { f: `${K}e<sup>${u}</sup>`, F: `e<sup>${u}</sup>`, s: 1, t: "∫eˣ dx = eˣ", w: `x·e<sup>${u}</sup>` },
      { f: `${k}/(${u})`, F: `ln|${u}|`, s: 1, t: "∫1/x dx = ln|x|", w: "ln|x|" }]), ans = `${maK(V.s * k, a)}${V.F} + C`;
    return kalk(false, hint("Vnútro je lineárne: integruj ako obvykle a vydeľ koeficientom pri x.", { q: `Vypočítaj ∫${V.f} dx.`, o: maUniq([ans, `${maK(V.s * k * a, 1)}${V.F} + C`, `${maK(-V.s * k, a)}${V.F} + C`, `${maK(V.s * k, 1)}${V.F} + C`, `${maK(V.s * k, a)}${V.w} + C`], 4), e: kroky(
      `Karta <b>Lineárna substitúcia</b>: vnútro je ${u}, teda a = ${maC(a)} a ∫f(ax + b) dx = F(ax + b)/a + C.`,
      `Karta <b>Základné integrály</b>: ${V.t}${k > 1 ? `; konštantu ${k} vyber pred integrál (karta <b>Linearita</b>)` : ""}.`,
      `∫${V.f} dx = ${k > 1 ? k + "·" : ""}${V.s < 0 ? `(−${V.F})` : V.F}/${pa} + C = ${ans}.`) })); },
  () => { const n = rnd([2, 3, 4]); let k; do { k = rnd([1, 2, 3, 4, 5, 6, 8]); } while (k === n);
    const c = rnd([-4, -1, 1, 2, 3, 5]), den = maPoly([1].concat(Array(n - 1).fill(0), [c])), xn1 = n > 2 ? `x${sup(n - 1)}` : "x", nu = `${k === 1 ? "" : k}${xn1}`, kn = maFr(k, n), kp = kn.includes("/") ? `(${kn})` : kn, lnD = `ln|${den}| + C`, ans = maK(k, n) + lnD;
    return kalk(false, hint("Čitateľ je až na konštantu derivácia menovateľa.", { q: `Vypočítaj ∫${nu}/(${den}) dx.`, o: maUniq([ans, maK(k * n, 1) + lnD, maK(k, 1) + lnD, maK(k, n + 1) + lnD, `${maK(k, n)}ln|${xn1}| + C`], 4), e: kroky(
      `Karta <b>Typ f′/f</b>: derivácia menovateľa je (${den})′ = ${n}${xn1}.`,
      `Čitateľ ${nu} = ${kp}·${n}${xn1}, konštantu ${kn} vyber pred integrál (karta <b>Linearita</b>).`,
      `∫${nu}/(${den}) dx = ${kp}·∫${n}${xn1}/(${den}) dx = ${ans}.`) })); },
  () => { const kind = rnd(["exp", "sin", "cos"]);
    if (kind === "exp") { const a = rnd([2, 3, -2, -3]), b = rnd([-2, -1, 0, 1, 3]), P = maPoly([1, b]), Pu = b ? `(${P})` : "x", E = `e<sup>${maC(a)}x</sup>`, pa = a < 0 ? `(${maC(a)})` : a, a2 = a * a, R = (c1, d) => `(${maPoly([a, c1])})·${E}/${d} + C`, ans = R(a * b - 1, a2);
      return kalk(false, hint("Per partes: u = mnohočlen, v′ = exponenciála.", { q: `Vypočítaj ∫${Pu}·${E} dx.`, o: maUniq([ans, R(a * b + 1, a2), `${maK(1, a)}${Pu}·${E} + C`, `(${maPoly([1, b - 1])})·${E} + C`, R(a * b - 1, Math.abs(a))], 4), e: kroky(
        `Karta <b>Per partes</b>: u = ${P}, v′ = ${E}; u′ = 1, v = ${E}/${pa} (karta <b>Lineárna substitúcia</b>).`,
        `∫${Pu}·${E} dx = ${Pu}·${E}/${pa} − (1/${pa})·∫${E} dx.`,
        `(1/${pa})·∫${E} dx = ${E}/${a2}.`,
        maS(`Spolu ${E}·(${Pu}/${pa} − 1/${a2}) = (${a}·${Pu} − 1)·${E}/${a2} = ${ans}.`)) })); }
    const a = rnd([2, 3, 4, 5]), s = kind === "sin", A = `${a}x`, a2 = a * a, T = (c1, f1, sg, f2, d2) => `${c1}x·${f1} ${A}/${a} ${sg} ${f2} ${A}/${d2} + C`;
    const ans = s ? T("−", "cos", "+", "sin", a2) : T("", "sin", "+", "cos", a2);
    const wr = s ? [T("", "cos", "+", "sin", a2), T("−", "cos", "−", "sin", a2), T("−", "cos", "+", "sin", a), T("−", "sin", "+", "cos", a2)] : [T("", "sin", "−", "cos", a2), T("−", "sin", "+", "cos", a2), T("", "sin", "+", "cos", a), T("", "cos", "+", "sin", a2)];
    return kalk(false, hint("Per partes: u = x, v′ = goniometrická funkcia.", { q: `Vypočítaj ∫x·${kind} ${A} dx.`, o: maUniq([ans].concat(wr), 4), e: kroky(
      `Karta <b>Per partes</b>: u = x, v′ = ${kind} ${A}; u′ = 1, v = ${s ? "−cos" : "sin"} ${A}/${a} (karta <b>Lineárna substitúcia</b>).`,
      `∫x·${kind} ${A} dx = ${s ? "−" : ""}x·${s ? "cos" : "sin"} ${A}/${a} ${s ? "+" : "−"} (1/${a})·∫${s ? "cos" : "sin"} ${A} dx.`,
      `(1/${a})·∫${s ? "cos" : "sin"} ${A} dx = ${s ? "" : "−"}${s ? "sin" : "cos"} ${A}/${a2} (karta <b>Základné integrály</b>).`,
      `Výsledok: ${ans}.`) })); },
  () => { let r1, r2; do { r1 = rnd([-4, -3, -2, -1, 0, 1, 2, 3]); r2 = rnd([-3, -2, -1, 1, 2, 4]); } while (r1 === r2);
    const A = maNz(), B = maNz(), P = maPoly([A + B, -(A * r2 + B * r1)]), Pp = P.includes("x") ? `(${P})` : P, D = maPoly([1, -(r1 + r2), r1 * r2]), L = (c, r) => `${maK(c, 1)}ln${maAbs(r)}`, I = (c1, c2, s1, s2) => maJoin([L(c1, s1), L(c2, s2)]) + " + C", ans = I(A, B, r1, r2);
    return kalk(false, hint("Rozlož menovateľ na súčin a zlomok na parciálne zlomky.", { q: `Vypočítaj ∫${Pp}/(${D}) dx.`, o: maUniq([ans, I(B, A, r1, r2), I(-A, -B, r1, r2), I(A, -B, r1, r2), r1 + r2 ? I(A, B, -r1, -r2) : I(2 * A, 2 * B, r1, r2), I(-B, A, r1, r2)], 4), e: kroky(
      `Karta <b>Parciálne zlomky</b>: ${D} = ${maF(r1)}${maF(r2)}, korene ${maC(r1)} a ${maC(r2)}.`,
      `${Pp}/(${D}) = A/${maF(r1)} + B/${maF(r2)}, teda ${P} = A·${maF(r2)} + B·${maF(r1)}.`,
      maS(`Dosaď x = ${r1}: ${A * (r1 - r2)} = A·(${r1 - r2}) ⇒ A = ${A}. Dosaď x = ${r2}: ${B * (r2 - r1)} = B·(${r2 - r1}) ⇒ B = ${B}.`),
      `∫A/(x − x₁) dx = A·ln|x − x₁|, výsledok ${ans}.`) })); },
  () => { const V = rnd([
      () => { const a = rnd([2, 0.5, -1]), b = rnd([0.6, 1.2, 1.5, 2]), ex = { 2: "2x", 0.5: "0,5x", "-1": "−x" }[a], E = `e<sup>${ex}</sup>`, vs = { 2: `${E}/2`, 0.5: `2${E}`, "-1": `−${E}` }[a];
        const FT = { 2: (t, e) => `${t}·e<sup>${e}</sup>/2 − e<sup>${e}</sup>/4`, 0.5: (t, e) => `2·${t}·e<sup>${e}</sup> − 4e<sup>${e}</sup>`, "-1": (t, e) => `−${t}·e<sup>${e}</sup> − e<sup>${e}</sup>` }[a], Fs = FT("x", ex).replace("2·x", "2x");
        const C = 1 / (a * a), Cs = maFr(1, a * a), Ft = x => Math.exp(a * x) * (a * x - 1) / (a * a), v = Ft(b) + C;
        return { f: `x·${E}`, x0: 0, b, v, w: [Ft(b), b * Math.exp(a * b), -v], s: [
          `Karta <b>Per partes</b>: u = x, v′ = ${E}; u′ = 1, v = ${vs} (karta <b>Lineárna substitúcia</b>).`,
          `F(x) = x·${vs} − ∫${vs} dx = ${Fs} + C.`,
          `F(0) = 0 − ${Cs} + C = 0 ⇒ C = ${Cs}.`,
          `F(${maC(b)}) = ${FT(maC(b), maC(+(a * b).toFixed(2)))} + ${Cs} = ${num(v, 4)}.`] }; },
      () => { const b = rnd([2.5, 3.2, 4.7, 6, 0.4]), v = b * Math.log(b) - b + 1;
        return { f: "ln x", x0: 1, b, v, w: [b * Math.log(b) - b, Math.log(b), 1 / b], s: [
          "Karta <b>Per partes</b>: ln x = 1·ln x, u = ln x, v′ = 1; u′ = 1/x, v = x.",
          "F(x) = x·ln x − ∫x·(1/x) dx = x·ln x − x + C.",
          "F(1) = 1·ln 1 − 1 + C = −1 + C = 0 ⇒ C = 1.",
          `F(${maC(b)}) = ${maC(b)}·ln ${maC(b)} − ${maC(b)} + 1 = ${num(v, 4)}.`] }; },
      () => { const c = rnd([1, 2, 4, 9]), b = rnd([1.5, 2, 3, 0.8]), v = 0.5 * Math.log((b * b + c) / c);
        return { f: `x/(x² + ${c})`, x0: 0, b, v, w: [0.5 * Math.log(b * b + c), Math.log((b * b + c) / c), b / (b * b + c)], s: [
          `Karta <b>Typ f′/f</b>: (x² + ${c})′ = 2x, teda F(x) = (1/2)·ln(x² + ${c}) + C.`,
          c === 1 ? "F(0) = (1/2)·ln 1 + C = C = 0." : `F(0) = (1/2)·ln ${c} + C = 0 ⇒ C = −(1/2)·ln ${c}.`,
          `F(${maC(b)}) = (1/2)·ln(${maC(b)}² + ${c})${c === 1 ? "" : ` − (1/2)·ln ${c} = (1/2)·ln(${maC(+(b * b + c).toFixed(2))}/${c})`} = ${num(v, 4)}.`] }; }
    ])();
    return kalk(true, hint("Najprv primitívna funkcia, konštantu C urči z podmienky F(x₀) = 0.", mk(`F je primitívna funkcia k f(x) = ${V.f}, pre ktorú F(${maC(V.x0)}) = 0. Vypočítaj F(${maC(V.b)}).`, V.v, "", V.w, kroky(...V.s), 4))); },
  () => { const kind = rnd(["e", "cos", "sin", "poly"]);
    if (kind === "e") { const a = rnd([1, 2, 3, -1, -2]), k = rnd([1, 2, 4, 6]), ax2 = `${a === 1 ? "" : a === -1 ? "−" : maC(a)}x²`, E = `e<sup>${ax2}</sup>`, f = `${k === 1 ? "" : k}x·${E}`, ans = `${maK(k, 2 * a)}${E} + C`;
      return kalk(false, hint("Substitúcia za exponent, v dt sa objaví x dx.", { q: `Vypočítaj ∫${f} dx.`, o: maUniq([ans, `${maK(2 * a * k, 1)}${E} + C`, `${maK(k, a)}${E} + C`, `${maK(-k, 2 * a)}${E} + C`, `${maK(k, 2 * a)}x²·${E} + C`], 4), e: kroky(
        `Karta <b>Substitúcia</b>: t = ${ax2}, dt = ${maC(2 * a)}x dx, teda x dx = ${maK(1, 2 * a)}dt.`,
        `∫${f} dx = ${maK(k, 2 * a)}∫eᵗ dt = ${maK(k, 2 * a)}eᵗ + C (karta <b>Základné integrály</b>).`,
        `Dosaď späť t = ${ax2}: ${ans}.`) })); }
    if (kind === "poly") { const n = rnd([2, 3, 4]), c = rnd([1, 2, 3, 5, -1, -4]), D = maPoly([1, 0, c]), ans = `(${D})${sup(n + 1)}/${2 * (n + 1)} + C`;
      return kalk(false, hint("Substitúcia t = obsah zátvorky, dt = 2x dx.", { q: `Vypočítaj ∫x·(${D})${sup(n)} dx.`, o: maUniq([ans, `(${D})${sup(n + 1)}/${n + 1} + C`, `(${D})${sup(n)}/${2 * n} + C`, `x²·(${D})${sup(n + 1)}/${2 * (n + 1)} + C`], 4), e: kroky(
        `Karta <b>Substitúcia</b>: t = ${D}, dt = 2x dx, teda x dx = dt/2.`,
        `∫x·(${D})${sup(n)} dx = (1/2)·∫t${sup(n)} dt = (1/2)·t${sup(n + 1)}/${n + 1} + C (karta <b>Základné integrály</b>).`,
        `Dosaď späť t = ${D}: ${ans}.`) })); }
    const n = rnd([2, 3, 4, 5]), g = kind, h = g === "cos" ? "sin" : "cos", sg = g === "cos" ? "−" : "", P = m => `${g}${sup(m)}x`, ans = `${sg}${P(n + 1)}/${n + 1} + C`;
    return kalk(false, hint(`Substitúcia t = ${g} x, v integráli je aj jeho derivácia.`, { q: `Vypočítaj ∫${h} x·${P(n)} dx.`, o: maUniq([ans, `${sg ? "" : "−"}${P(n + 1)}/${n + 1} + C`, `${sg}${P(n + 1)}/${n} + C`, `${sg}${h}${sup(n + 1)}x/${n + 1} + C`], 4), e: kroky(
      `Karta <b>Substitúcia</b>: t = ${g} x, dt = ${g === "cos" ? "−sin x" : "cos x"} dx, teda ${h} x dx = ${g === "cos" ? "−dt" : "dt"}.`,
      `∫${h} x·${P(n)} dx = ${sg}∫t${sup(n)} dt = ${sg}t${sup(n + 1)}/${n + 1} + C (karta <b>Základné integrály</b>).`,
      `Dosaď späť t = ${g} x: ${ans}.`) })); },
  () => { const [a, b] = rnd([[1, -2], [1, -1], [1, 1], [1, 2], [2, -1], [2, 1], [3, -2], [3, -1], [3, 1], [3, 2]]), j = rnd([1, 2]), m = j * b * b, A = -j * a, B = j * b, Dk = j * a * a, L = j * a, ax = maPoly([a, b]), den = maPoly([a, b, 0, 0]), xr = maFr(-b, a), pq = f => /[/−]/.test(f) ? `(${f})` : f, aa = a === 1 ? "" : a, ka = "<b>Parciálne zlomky s dvojnásobným koreňom</b>";
    const roz = maJoin([`${maC(A)}/x`, `${maC(B)}/x²`, `${Dk}/(${ax})`]), F = maJoin([`${maK(A, 1)}ln|x|`, `${maC(-B)}/x`, `${maK(L, 1)}ln|${ax}|`]) + " + C", rov = `${m} = A·x(${ax}) + B·(${ax}) + D·x²`;
    const cf = c => c === 1 ? "" : c === -1 ? "-" : String(c), Fa = `${cf(A)}ln|x| ${B > 0 ? "-" : "+"} ${Math.abs(B)}/x + ${cf(L)}ln|${aa}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}|`;
    /* body z troch intervalov D(f) = ℝ ∖ {0; −b/a}: jeden výraz s |…| sa od správneho líši o tú istú konštantu na celom D(f), ln bez absolútnej hodnoty v záporných bodoch neprejde */
    const lo = Math.min(0, -b / a), hi = Math.max(0, -b / a), xs = [lo - 1.7, lo - 0.45, lo + 0.35 * (hi - lo), lo + 0.8 * (hi - lo), hi + 0.55, hi + 2.3].map(v => +v.toFixed(4));
    const steps = [
      { p: `Rozklad: ${m}/(x²(${ax})) = A/x + B/x² + D/(${ax}). Koeficient B (pri 1/x²) =`, a: String(B), s: `B = ${maC(B)}`, b: 3,
        h: `Vynásob rozklad menovateľom x²(${ax}) a dosaď x = 0, členy s A a D budú nulové (karta ${ka}).`,
        e: `Menovateľ: ${den} = x²(${ax}), x = 0 je dvojnásobný koreň. Karta ${ka}: ${m}/(x²(${ax})) = A/x + B/x² + D/(${ax}). Vynásob menovateľom: ${rov}. Dosaď x = 0: ${m} = B·${maPar(maC(b))} ⇒ B = ${b === 1 ? "" : `${m}/${maPar(maC(b))} = `}${maC(B)}.` },
      { p: `Koeficient D (pri 1/(${ax})) =`, a: String(Dk), s: `D = ${Dk}`, b: 3,
        h: `Do rovnosti ${rov} dosaď x, pre ktoré ${ax} = 0 (karta ${ka}).`,
        e: `Dosaď x = ${xr}, tam ${ax} = 0 a členy s A a B sú nulové: ${m} = D·${pq(xr)}² = D·${pq(maFr(b * b, a * a))} ⇒ D = ${Dk}.` },
      { p: "Koeficient A (pri 1/x) =", a: String(A), s: `A = ${maC(A)}`, b: 3,
        h: `Roznásob pravú stranu ${rov} a porovnaj koeficienty pri x². Vľavo je len číslo ${m}, takže pri x² je 0; D už poznáš (karta ${ka}).`,
        e: `Koeficienty pri x²: vľavo 0, vpravo ${aa}A + D ⇒ 0 = ${aa}A + ${Dk} ⇒ A = ${a === 1 ? "" : `−${Dk}/${a} = `}${maC(A)}. Kontrola pri x: b·A + a·B = ${maC(b)}·${maPar(maC(A))} + ${a}·${maPar(maC(B))} = 0. Rozklad: ${m}/(${den}) = ${roz}.` },
      { p: "Primitívna funkcia F(x) = (bez + C, logaritmus píš s absolútnou hodnotou ako ln|x|)", a: Fa, x: xs, c: true, s: `F(x) = ${F}`, b: 5,
        h: `Integruj rozklad po členoch: A/x dá A·ln|x| (karta <b>Základné integrály</b>), B/x² dá −B/x (karta ${ka}), D/(${ax}) dá ${a === 1 ? "D" : `(D/${a})`}·ln|${ax}| (karta <b>Lineárna substitúcia</b>).`,
        e: `Integruj po členoch: ∫${maC(A)}/x dx = ${maK(A, 1)}ln|x| (karta <b>Základné integrály</b>: ∫1/x dx = ln|x|); ∫${maC(B)}/x² dx = ${B < 0 ? `−${maPar(maC(B))}/x = ` : ""}${maC(-B)}/x (karta ${ka}: ∫B/x² dx = −B/x); ∫${Dk}/(${ax}) dx = ${a === 1 ? "" : `(${Dk}/${a})·ln|${ax}| = `}${maK(L, 1)}ln|${ax}| (karta <b>Lineárna substitúcia</b>: ∫f(ax + b) dx = F(ax + b)/a). Spolu F(x) = ${F}.` }
    ];
    return kalk(false, hint("x² v menovateli je dvojnásobný koreň: A/x + B/x² + D/(ax + b).", { q: `Rozlož na parciálne zlomky a vypočítaj ∫${m}/(${den}) dx.`, steps, e: kroky(...steps.map(t => t.e), `Výsledok: ∫${m}/(${den}) dx = ${F}.`) })); }
 ],
 l9: [
  () => { const a = rnd([-2, -1, 0, 1]), b = a + rnd([1, 2, 3]), p = rnd([3, -3, 6, 1, -1]), q = rnd([-4, -2, 2, 4, 6, 1]), r = rnd([-5, -2, 1, 3, 5]);
    const F6 = t => 2 * p * t ** 3 + 3 * q * t * t + 6 * r * t, Fs = maJoin([maMono(p, 3, 3), maMono(q, 2, 2), maMono(r, 1, 1)]), sub = t => t ? `${maJoin([maFr(p * t ** 3, 3), maFr(q * t * t, 2), maFr(r * t, 1)])} = ${maFr(F6(t), 6)}` : "0", ans = maFr(F6(b) - F6(a), 6), f = t => p * t * t + q * t + r;
    return kalk(false, hint("Primitívna funkcia po členoch, potom F(b) − F(a).", { q: `Vypočítaj ∫<sub>${maC(a)}</sub><sup>${maC(b)}</sup> (${maPoly([p, q, r])}) dx.`, o: maUniq([ans, maFr(F6(a) - F6(b), 6), maFr(F6(b), 6), maFr(F6(b) + F6(a), 6), maC(f(b) - f(a)), maFr(F6(b) - F6(a) + 6, 6), maFr(F6(b) - F6(a) - 6, 6), maFr(2 * (F6(b) - F6(a)), 6), maFr(F6(b) - F6(a) + 12, 6), maFr(F6(b) - F6(a) - 12, 6)], 4), e: kroky(
      `Karta <b>Základné integrály</b>, ∫xⁿ dx = xⁿ⁺¹/(n + 1): F(x) = ${Fs}.`,
      `F(${maC(b)}) = ${sub(b)}; F(${maC(a)}) = ${sub(a)}.`,
      `Karta <b>Newtonova–Leibnizova formula</b>: F(${maC(b)}) − F(${maC(a)}) = ${maFr(F6(b), 6)} − ${maPar(maFr(F6(a), 6))} = ${ans}.`) })); },
  () => { const x1 = rnd([-3, -2, -1, 0, 1]), d = rnd([1, 2, 3, 4]), x2 = x1 + d, m = rnd([-2, -1, 0, 1, 2]), k = rnd([-3, -1, 0, 2, 4]), sg = rnd([1, -1]);
    const par = [sg, -sg * (x1 + x2) + m, sg * x1 * x2 + k], P = maPoly(par), L = maPoly([m, k]), mid = (x1 + x2) / 2, pv = par[0] * mid * mid + par[1] * mid + par[2], lv = m * mid + k;
    const G = t => -2 * t ** 3 + 3 * (x1 + x2) * t * t - 6 * x1 * x2 * t, ans = maFr(d ** 3, 6);
    return kalk(false, hint("Priesečníky z rovnosti funkcií, potom ∫ (horná − dolná) dx.", { q: `Vypočítaj obsah plochy ohraničenej krivkami y = ${P} a y = ${L}.`, o: maUniq([ans, maFr(d ** 3, 3), maFr(d ** 2, 2), maFr(d ** 3, 2), maFr(d ** 3 + 6, 6)], 4), e: kroky(
      `Priesečníky: ${P} = ${L} ⇒ ${maPoly([sg, -sg * (x1 + x2), sg * x1 * x2])} = 0 ⇒ x = ${maC(x1)}, x = ${maC(x2)}.`,
      `Ktorá je hore: v x = ${maC(mid)} je parabola ${maC(pv)} a priamka ${maC(lv)}, hore je ${sg < 0 ? "parabola" : "priamka"}.`,
      `Karta <b>Obsah plochy</b>: S = ∫<sub>${maC(x1)}</sub><sup>${maC(x2)}</sup> (${maPoly([-1, x1 + x2, -x1 * x2])}) dx, F(x) = ${maJoin([maMono(-1, 3, 3), maMono(x1 + x2, 2, 2), maMono(-x1 * x2, 1, 1)])}.`,
      `S = F(${maC(x2)}) − F(${maC(x1)}) = ${maFr(G(x2), 6)} − ${maPar(maFr(G(x1), 6))} = ${ans}.`) })); },
  () => { const V = rnd([
      () => { const k = rnd([0.5, 2, -1, -0.5]), b = rnd([1, 1.5, 2, 3]), E = `e<sup>${k === -1 ? "−" : maC(k)}x</sup>`, pk = k < 0 ? `(${maC(k)})` : maC(k), ekb = Math.exp(k * b), v = (ekb - 1) / k;
        return { q: `∫<sub>0</sub><sup>${maC(b)}</sup> ${E} dx`, v, w: [ekb / k, ekb - 1], s: [
          `Karty <b>Základné integrály</b> a <b>Lineárna substitúcia</b>: F(x) = ${E}/${pk}.`,
          `Karta <b>Newtonova–Leibnizova formula</b>: F(${maC(b)}) − F(0) = (e<sup>${maC(+(k * b).toFixed(2))}</sup> − e⁰)/${pk}.`,
          `= (${num(ekb, 4)} − 1)/${pk} = ${num(v, 4)}.`] }; },
      () => { const c = rnd([1, 2, 3]), a = rnd([0, 1]), b = rnd([2, 4, 5]), v = Math.log((b + c) / (a + c));
        return { q: `∫<sub>${a}</sub><sup>${b}</sup> 1/(x + ${c}) dx`, v, w: [Math.log(b + c), 1 / (a + c) - 1 / (b + c)], s: [
          `Karty <b>Základné integrály</b> (∫1/x dx = ln|x|) a <b>Lineárna substitúcia</b>: F(x) = ln|x + ${c}|.`,
          `Karta <b>Newtonova–Leibnizova formula</b>: F(${b}) − F(${a}) = ln ${b + c} − ln ${a + c}${a + c === 1 ? ` = ln ${b + c}` : ` = ln(${b + c}/${a + c})`}.`,
          `= ${num(v, 4)}.`] }; },
      () => { const k = rnd([2, 3, 0.5]), b = rnd([0.4, 0.7, 1.2]), v = Math.sin(k * b) / k;
        return { q: `∫<sub>0</sub><sup>${maC(b)}</sup> cos ${maC(k)}x dx`, v, w: [Math.sin(k * b), k * Math.sin(k * b)], s: [
          `Karty <b>Základné integrály</b> a <b>Lineárna substitúcia</b>: F(x) = sin ${maC(k)}x/${maC(k)}.`,
          `Karta <b>Newtonova–Leibnizova formula</b>: F(${maC(b)}) − F(0) = sin(${maC(+(k * b).toFixed(2))})/${maC(k)} − sin 0/${maC(k)}.`,
          `V radiánoch: ${num(Math.sin(k * b), 4)}/${maC(k)} = ${num(v, 4)}.`] }; },
      () => { const b = rnd([2, 3, 1.5, 4]), v = Math.atan(b) - Math.PI / 4;
        return { q: `∫<sub>1</sub><sup>${maC(b)}</sup> 1/(1 + x²) dx`, v, w: [Math.atan(b), Math.atan(b) - 1], s: [
          "Karta <b>Základné integrály</b>: F(x) = arctg x.",
          `Karta <b>Newtonova–Leibnizova formula</b>: F(${maC(b)}) − F(1) = arctg ${maC(b)} − arctg 1 = arctg ${maC(b)} − π/4.`,
          `V radiánoch: ${num(Math.atan(b), 4)} − ${num(Math.PI / 4, 4)} = ${num(v, 4)}.`] }; }
    ])();
    return kalk(true, hint("F(b) − F(a); goniometrické funkcie počítaj v radiánoch.", mk(`Vypočítaj ${V.q}.`, V.v, "", V.w, kroky(...V.s), 4))); },
  () => { const kind = rnd(["inf", "inf", "exp", "zero"]), k = rnd([1, 2, 3, 4, 6]), opts = ans => maUniq([ans, "diverguje", maC(k), maFr(2 * k, 1), "0", maFr(k, 2)], 4);
    if (kind === "exp") { const a = rnd([1, 2, 3, 4]), at = `${a === 1 ? "" : a}`, E = `e<sup>−${at}x</sup>`, ans = maFr(k, a);
      return kalk(false, hint("Nekonečná hranica: integruj do t a urob limitu t → ∞.", { q: `Vypočítaj ∫<sub>0</sub><sup>∞</sup> ${k === 1 ? "" : k}${E} dx.`, o: opts(ans), e: kroky(
        "Karta <b>Nevlastný integrál – nekonečná hranica</b>: ∫<sub>0</sub><sup>∞</sup> = lim<sub>t→∞</sub> ∫<sub>0</sub><sup>t</sup>.",
        `Karta <b>Lineárna substitúcia</b>: F(x) = ${maK(-k, a)}${E}.`,
        `∫<sub>0</sub><sup>t</sup> = F(t) − F(0) = ${maK(-k, a)}e<sup>−${at}t</sup> + ${ans}.`,
        `lim<sub>t→∞</sub> e<sup>−${at}t</sup> = 0 (karta <b>Limity na krajoch</b>), integrál konverguje k ${ans}.`) })); }
    const inf = kind === "inf", [p, ps] = inf ? rnd([[2, "x²"], [3, "x³"], [4, "x⁴"], [1, "x"], [0.5, "√x"]]) : rnd([[0.5, "√x"], [0.5, "√x"], [1, "x"], [2, "x²"]]), conv = inf ? p > 1 : p < 1, ans = conv ? (inf ? maFr(k, p - 1) : maFr(2 * k, 1)) : "diverguje";
    const [kk, dd] = (maFr(k, Math.max(p - 1, 1)) + "/1").split("/"), dn = p > 1 ? `${dd === "1" ? "" : dd}x${p - 1 > 1 ? sup(p - 1) : ""}` : "", F = p === 1 ? `${k === 1 ? "" : k + "·"}ln x` : p === 0.5 ? `${2 * k}√x` : `−${kk}/${dd === "1" ? dn : `(${dn})`}`, Ft = F.replace(/x/g, "t");
    const prim = `Primitívna funkcia: ${p === 1 ? `∫${k}/x dx = ${F}` : p === 0.5 ? `${k}/√x = ${k === 1 ? "" : k}x<sup>−1/2</sup>, F(x) = ${F}` : `${k}/${ps} = ${k === 1 ? "" : k}x<sup>−${p}</sup>, F(x) = ${k === 1 ? "" : k}x<sup>−${p - 1}</sup>/(−${p - 1}) = ${F}`} (karta <b>Základné integrály</b>).`;
    if (inf) return kalk(false, hint("Nekonečná hranica: integruj do t a urob limitu t → ∞.", { q: `Vypočítaj ∫<sub>1</sub><sup>∞</sup> ${k}/${ps} dx.`, o: opts(ans), e: kroky(
      "Karta <b>Nevlastný integrál – nekonečná hranica</b>: ∫<sub>1</sub><sup>∞</sup> = lim<sub>t→∞</sub> ∫<sub>1</sub><sup>t</sup>.",
      prim,
      `∫<sub>1</sub><sup>t</sup> = F(t) − F(1) = ${p === 1 ? `${Ft} − 0` : p === 0.5 ? `${Ft} − ${2 * k}` : `${Ft} + ${ans}`}.`,
      conv ? `lim<sub>t→∞</sub>: prvý člen → 0, integrál konverguje k ${ans} (karta <b>Integrály 1/xᵖ</b>: p = ${p} &gt; 1).` : `lim<sub>t→∞</sub> ${p === 1 ? "ln t" : "√t"} = ∞, integrál diverguje (karta <b>Integrály 1/xᵖ</b>: p = ${maC(p)} ≤ 1).`) }));
    return kalk(false, hint("Funkcia nie je ohraničená v nule: integruj od t a urob limitu t → 0⁺.", { q: `Vypočítaj ∫<sub>0</sub><sup>1</sup> ${k}/${ps} dx.`, o: opts(ans), e: kroky(
      "Karta <b>Nevlastný integrál – neohraničená funkcia</b>: funkcia nie je ohraničená v bode 0, ∫<sub>0</sub><sup>1</sup> = lim<sub>t→0⁺</sub> ∫<sub>t</sub><sup>1</sup>.",
      prim,
      `∫<sub>t</sub><sup>1</sup> = F(1) − F(t) = ${p === 1 ? `0 − ${Ft}` : p === 0.5 ? `${2 * k} − ${Ft}` : `−${k} + ${k}/t`}.`,
      conv ? `lim<sub>t→0⁺</sub> √t = 0, integrál konverguje k ${ans} (karta <b>Integrály 1/xᵖ</b>: p = 0,5 &lt; 1).` : `lim<sub>t→0⁺</sub> ${p === 1 ? "(−ln t)" : "1/t"} = ∞, integrál diverguje (karta <b>Integrály 1/xᵖ</b>: p = ${p} ≥ 1).`) })); },
  () => { const V = rnd([
      () => { const b = rnd([0.5, 1.5, 2, 2.5]), eb = Math.exp(b), v = (b - 1) * eb + 1, B = maC(b);
        return { q: `∫<sub>0</sub><sup>${B}</sup> x·eˣ dx`, v, w: [b * eb, (b - 1) * eb], s: [
          "Karta <b>Per partes v určitom integráli</b>: u = x, v′ = eˣ; u′ = 1, v = eˣ.",
          `[x·eˣ]<sub>0</sub><sup>${B}</sup> − ∫<sub>0</sub><sup>${B}</sup> eˣ dx = ${B}·e<sup>${B}</sup> − 0 − (e<sup>${B}</sup> − 1).`,
          `= (${B} − 1)·e<sup>${B}</sup> + 1 = ${num(v, 4)}.`] }; },
      () => { const b = rnd([2, 3, 5, 1.5]), v = b * Math.log(b) - b + 1, B = maC(b);
        return { q: `∫<sub>1</sub><sup>${B}</sup> ln x dx`, v, w: [b * Math.log(b) - b, b * Math.log(b)], s: [
          "Karta <b>Per partes v určitom integráli</b>: ln x = 1·ln x, u = ln x, v′ = 1; u′ = 1/x, v = x.",
          `[x·ln x]<sub>1</sub><sup>${B}</sup> − ∫<sub>1</sub><sup>${B}</sup> 1 dx = ${B}·ln ${B} − 1·ln 1 − (${B} − 1).`,
          `= ${num(v, 4)}.`] }; },
      () => { const b = rnd([1, 2, 0.5, 2.5]), sn = rnd([true, false]), v = sn ? Math.sin(b) - b * Math.cos(b) : Math.cos(b) + b * Math.sin(b) - 1, B = maC(b);
        return { q: `∫<sub>0</sub><sup>${B}</sup> x·${sn ? "sin" : "cos"} x dx`, v, w: sn ? [-b * Math.cos(b), Math.sin(b)] : [b * Math.sin(b), Math.cos(b) + b * Math.sin(b)], s: sn ? [
          "Karta <b>Per partes v určitom integráli</b>: u = x, v′ = sin x; u′ = 1, v = −cos x.",
          `[−x·cos x]<sub>0</sub><sup>${B}</sup> + ∫<sub>0</sub><sup>${B}</sup> cos x dx = −${B}·cos ${B} + sin ${B}.`,
          `V radiánoch: ${num(v, 4)}.`] : [
          "Karta <b>Per partes v určitom integráli</b>: u = x, v′ = cos x; u′ = 1, v = sin x.",
          `[x·sin x]<sub>0</sub><sup>${B}</sup> − ∫<sub>0</sub><sup>${B}</sup> sin x dx = ${B}·sin ${B} + [cos x]<sub>0</sub><sup>${B}</sup> = ${B}·sin ${B} + cos ${B} − 1.`,
          `V radiánoch: ${num(v, 4)}.`] }; }
    ])();
    return kalk(true, hint("Per partes s hranicami: [u·v] − ∫u′·v dx.", mk(`Vypočítaj ${V.q}.`, V.v, "", V.w, kroky(...V.s), 4))); },
  () => { const plus = rnd([true, false]), k = rnd([1, 2, 3]), K = k === 1 ? "" : k, [d, u2, us] = rnd(plus ? [[9, 16, "4"], [16, 9, "3"], [36, 64, "8"], [64, 36, "6"], [1, 3, "√3"], [4, 5, "√5"], [9, 7, "√7"], [1, 8, "2√2"]] : [[4, 3, "√3"], [25, 9, "3"], [25, 16, "4"], [100, 36, "6"], [100, 64, "8"], [169, 25, "5"], [169, 144, "12"]]);
    const T = plus ? u2 + d : d - u2, hi = Math.sqrt(plus ? T : d), lo = Math.sqrt(plus ? d : T), ans = maC(k * (hi - lo)), rad = plus ? `x² + ${d}` : `${d} − x²`, Kd = K ? K + "·" : "";
    return kalk(false, hint(`Substitúcia t = ${rad}; nezabudni prepočítať hranice.`, { q: `Vypočítaj ∫<sub>0</sub><sup>${us}</sup> ${K}x/√(${rad}) dx.`, o: maUniq([ans, maC(k * (hi + lo)), maC(k * hi), maC(2 * k * (hi - lo)), maC(k * (hi * hi - lo * lo)), maC(k * (hi - lo) + 1), maC(k * (hi - lo) / 2), maC(k * (hi * hi + lo * lo))], 4), e: kroky(
      `Karta <b>Substitúcia v určitom integráli</b>: t = ${rad}, dt = ${plus ? "" : "−"}2x dx, teda x dx = ${plus ? "" : "−"}dt/2.`,
      `Nové hranice: x = 0 → t = ${d}; x = ${us} → t = ${plus ? `${u2} + ${d}` : `${d} − ${u2}`} = ${T}.`,
      plus ? `∫<sub>${d}</sub><sup>${T}</sup> ${k}/(2√t) dt = ${Kd}[√t]<sub>${d}</sub><sup>${T}</sup>, lebo ∫t<sup>−1/2</sup> dt = 2√t (karta <b>Základné integrály</b>).` : `∫<sub>${d}</sub><sup>${T}</sup> −${k}/(2√t) dt = ∫<sub>${T}</sub><sup>${d}</sup> ${k}/(2√t) dt = ${Kd}[√t]<sub>${T}</sub><sup>${d}</sup> (výmena hraníc zmení znamienko; ∫t<sup>−1/2</sup> dt = 2√t).`,
      `${Kd}(${hi} − ${lo}) = ${ans}.`) })); },
  () => { const sn = rnd([true, false]), w = rnd([1, 2, 3]), th = rnd([1, 2]), j = rnd([2, 3, 4, 5]), k = j * w * w, c1 = j * w, uD = th * w, sT = th === 2 ? 1 : 0, cT = th === 2 ? 0 : -1;
    const wx = w === 1 ? "x" : `${w}x`, Us = uD === 1 ? "π" : `π/${uD}`, Up = uD === 1 ? "π" : `(${Us})`, thS = th === 2 ? "π/2" : "π", an = sn ? -c1 * cT : c1 * sT, bn = sn ? j * sT : j * (cT - 1), fn = sn ? "sin" : "cos", I = `∫<sub>0</sub><sup>${Us}</sup>`, br = `]<sub>0</sub><sup>${Us}</sup>`;
    const piT = (n, d) => { if (!n) return ""; const [nn, dd] = maFr(n, d).split("/"); return `${nn === "1" ? "" : nn === "−1" ? "−" : nn}π${dd ? "/" + dd : ""}`; }, ok = maJoin([piT(an, uD), maFr(bn, 1)]), U2 = piT(an, uD) || "0";
    const asc = t => t.replace(/−/g, "-").replace(/π/g, "pi"), vS = `${sn ? "−cos" : "sin"} ${wx}${w === 1 ? "" : "/" + w}`, vA = `${sn ? "-cos" : "sin"}(${wx})${w === 1 ? "" : "/" + w}`;
    const lin = w === 1 ? "<b>Základné integrály</b>" : "<b>Lineárna substitúcia</b>", tv = sn ? "cos" : "sin", tvV = sn ? cT : sT;
    const steps = [
      { p: `Per partes s u = ${k}x, v′ = ${fn} ${wx}. Primitívna funkcia v = ∫${fn} ${wx} dx = (bez konštanty, argument do zátvorky, napr. sin(5x))`, a: vA, x: [-1.3, -0.45, 0.35, 0.9, 1.7, 2.6], c: true, s: `v = ${vS}, u′ = ${k}`,
        h: `∫${fn} x dx je na karte <b>Základné integrály</b>${w === 1 ? "" : `, vnútornú funkciu ${wx} rieši karta <b>Lineárna substitúcia</b> s a = ${w}`}.`,
        e: `Karta <b>Per partes v určitom integráli</b>: u = ${k}x, v′ = ${fn} ${wx}; u′ = ${k}, v = ${vS} (karta <b>Základné integrály</b>: ∫${fn} x dx = ${sn ? "−cos" : "sin"} x${w === 1 ? "" : `; karta <b>Lineárna substitúcia</b> s a = ${w}: výsledok delíš ${w}`}).`, b: 3 },
      { p: `Hraničný člen [u·v]<sub>0</sub><sup>${Us}</sup> = (s v z kroku 1; číslo, môže vyjsť aj 0, napr. 3π/4)`, a: asc(U2), s: `[u·v]<sub>0</sub><sup>${Us}</sup> = ${U2}`,
        h: `Do u·v = ${k}x·v dosaď x = ${Us}${w === 1 ? "" : ` (vtedy ${wx} = ${thS})`} a odčítaj hodnotu v x = 0. Hodnotu ${tv} ${thS} nájdeš na karte <b>Hodnoty sínusu a kosínusu</b>.`,
        e: `[u·v${br} = [${k}x·(${vS})${br} = [${sn ? "−" : ""}${c1}x·${tv} ${wx}${br} = ${sn ? "−" : ""}${c1}·${Up}·${tv} ${thS} − 0 = ${sn ? "−" : ""}${c1}·${Up}·${maPar(maC(tvV))} = ${U2} (karta <b>Hodnoty sínusu a kosínusu</b>: ${tv} ${thS} = ${maC(tvV)}; v dolnej hranici x = 0 je člen 0).`, b: 4 },
      { p: `Druhý člen −∫<sub>0</sub><sup>${Us}</sup> u′·v dx = (číslo, môže vyjsť aj 0)`, a: String(bn), s: `−∫<sub>0</sub><sup>${Us}</sup> u′·v dx = ${maC(bn)}`,
        h: `u′ = ${k}. Integrál ${k}·v vypočítaj podľa karty ${lin} a hranice dosaď podľa karty <b>Newtonova–Leibnizova formula</b>; pozor na znamienko pred integrálom.`,
        e: sn ? `−${I} u′·v dx = −${I} ${k}·(${vS}) dx = ${I} ${c1}·cos ${wx} dx = [${j}·sin ${wx}${br} = ${j}·sin ${thS} − ${j}·sin 0 = ${j}·${sT} − ${j}·0 = ${maC(bn)} (karty ${lin}, <b>Newtonova–Leibnizova formula</b> a <b>Hodnoty sínusu a kosínusu</b>).`
           : `−${I} u′·v dx = −${I} ${k}·(${vS}) dx = −${I} ${c1}·sin ${wx} dx = [${j}·cos ${wx}${br} = ${j}·cos ${thS} − ${j}·cos 0 = ${j}·${maPar(maC(cT))} − ${j}·1 = ${maC(bn)} (karty ${lin}, <b>Newtonova–Leibnizova formula</b> a <b>Hodnoty sínusu a kosínusu</b>).`, b: 4 },
      { p: `Výsledok ${I} ${k}x·${fn} ${wx} dx = (číslo)`, a: asc(ok), s: `${I} ${k}x·${fn} ${wx} dx = ${ok}`,
        h: "Karta <b>Per partes v určitom integráli</b>: výsledok je [u·v] − ∫u′·v dx, teda súčet krokov 2 a 3.",
        e: `Výsledok, karta <b>Per partes v určitom integráli</b>: ${I} ${k}x·${fn} ${wx} dx = [u·v${br} − ${I} u′·v dx = ${U2} ${bn < 0 ? "−" : "+"} ${Math.abs(bn)}${an && bn ? "" : ` = ${ok}`}.`, b: 3 }
    ];
    return kalk(false, hint("Per partes: u = kx, v′ = goniometrická funkcia; v hraniciach potrebuješ sin a cos v 0, π/2 a π.", { q: `Vypočítaj ${I} ${k}x·${fn} ${wx} dx.`, steps, e: kroky(...steps.map(t => t.e)) })); }
 ],
 l10: [
  () => { const q = rnd([2, 3, 4, 5]), p = rnd([-2, -1, 1, 2, 3].filter(v => Math.abs(v) < q)), s = rnd([0, 1]), c = rnd([1, 2, 3]), Q = maFr(p, q), C = c === 1 ? "" : c + "·";
    const term = p === 1 ? `${c}/${q}ⁿ` : p === -1 ? `${C}(−1)ⁿ/${q}ⁿ` : `${C}(${Q})ⁿ`, first = s ? maFr(c * p, q) : maC(c), ans = maFr(c * (s ? p : q), q - p);
    return kalk(false, hint("Geometrický rad: súčet = prvý člen/(1 − q).", { q: `Vypočítaj súčet Σ<sub>n=${s}</sub><sup>∞</sup> ${term}.`, o: maUniq([ans, maFr(c * (s ? q : p), q - p), maFr(c * q, q + p), "diverguje", maFr(c * (q - p), q)], 4), e: kroky(
      `Karta <b>Geometrický rad</b>: kvocient q = ${Q}, |q| &lt; 1, rad konverguje.`,
      `Prvý člen (n = ${s}): ${s ? `${C}(${Q})¹ = ${first}` : `${C}(${Q})⁰ = ${first}`}.`,
      `Súčet = prvý člen/(1 − q) = ${first}/(1 − (${Q})) = ${first}/(${maFr(q - p, q)}) = ${ans}.`) })); },
  () => { const k = rnd([1, 2, 3]), c = rnd([1, 2, 3, 4, 6]), H = [[1, 1], [3, 2], [11, 6]][k - 1], Hs = ["1", "1 + 1/2", "1 + 1/2 + 1/3"][k - 1], ans = maFr(c * H[0], k * H[1]), ck = maFr(c, k), cp = ck.includes("/") ? `(${ck})` : ck, den = rnd([`n(n + ${k})`, `n² + ${k === 1 ? "" : k}n`]);
    return kalk(false, hint("Rozlož člen na rozdiel dvoch zlomkov, v čiastočnom súčte sa vnútorné členy odčítajú.", { q: `Vypočítaj súčet Σ<sub>n=1</sub><sup>∞</sup> ${c}/(${den}).`, o: maUniq([ans, ck, maFr(c * H[0], H[1]), "diverguje", maFr(c, k + 1), maFr(2 * c * H[0], k * H[1])], 4), e: kroky(
      `Karta <b>Teleskopický rad</b>: ${c}/(n(n + ${k})) = ${cp}·(1/n − 1/(n + ${k})).`,
      `V sₙ sa každý člen −1/(n + ${k}) odčíta s kladným členom o ${k} ďalej. Zostanú kladné ${Hs} a ${k === 1 ? "jeden záporný člen" : k + " záporné členy"} na konci, tie idú k 0.`,
      `Karta <b>Číselný rad a čiastočný súčet</b>: lim sₙ = ${cp}·(${Hs}) = ${ans}.`) })); },
  () => { const kind = rnd(["np", "an", "fact", "factInv"]), m = rnd([2, 3, 4, 5]), p = rnd([1, 2, 3, 5]), P = p > 1 ? sup(p) : "", P1 = sup(p + 1);
    const V = {
      np: { t: `n${P}/${m}ⁿ`, q: maFr(1, m), c: true, s: [`aₙ₊₁/aₙ = ((n + 1)${P}/${m}<sup>n+1</sup>)·(${m}ⁿ/n${P}) = ((n + 1)/n)${P}·1/${m}.`, `(n + 1)/n → 1 (karta <b>Limity v kritériách</b>), teda q = 1/${m}.`] },
      an: { t: `${m}ⁿ/n${P1}`, q: maC(m), c: false, s: [`aₙ₊₁/aₙ = (${m}<sup>n+1</sup>/(n + 1)${P1})·(n${P1}/${m}ⁿ) = ${m}·(n/(n + 1))${P1}.`, `n/(n + 1) → 1 (karta <b>Limity v kritériách</b>), teda q = ${m}.`] },
      fact: { t: `${m}ⁿ/n!`, q: "0", c: true, s: [`aₙ₊₁/aₙ = (${m}<sup>n+1</sup>/(n + 1)!)·(n!/${m}ⁿ) = ${m}/(n + 1), lebo (n + 1)!/n! = n + 1.`, `${m}/(n + 1) → 0, teda q = 0.`] },
      factInv: { t: `n!/${m}ⁿ`, q: "∞", c: false, s: [`aₙ₊₁/aₙ = ((n + 1)!/${m}<sup>n+1</sup>)·(${m}ⁿ/n!) = (n + 1)/${m}, lebo (n + 1)!/n! = n + 1.`, `(n + 1)/${m} → ∞, teda q = ∞.`] } }[kind];
    const ans = `q = ${V.q}, ${V.c ? "konverguje" : "diverguje"}`;
    return kalk(false, hint("Vypočítaj limitu podielu aₙ₊₁/aₙ a porovnaj s 1.", { q: `Rozhodni podielovým kritériom o konvergencii radu Σ<sub>n=1</sub><sup>∞</sup> ${V.t}.`, o: maUniq([ans, "q = 1, nerozhodne", `q = ${maC(m)}, diverguje`, `q = ${maFr(1, m)}, konverguje`, "q = 0, konverguje", "q = ∞, diverguje"], 4), e: kroky(
      "Karta <b>Podielové kritérium</b>: q = lim aₙ₊₁/aₙ.",
      ...V.s,
      `q ${V.c ? "&lt; 1 ⇒ rad konverguje" : "&gt; 1 ⇒ rad diverguje"}.`) })); },
  () => { const p = rnd([0, 1, 2]), R = rnd([1, 2, 3, 4, 5]), x0 = rnd([-3, -2, -1, 0, 1, 2]), L = maC(x0 - R), U = maC(x0 + R), X = x0 ? `(${maPoly([1, -x0])})ⁿ` : "xⁿ", np = ["", "n", "n²"][p], den = R === 1 ? np : np ? `${np}·${R}ⁿ` : `${R}ⁿ`, term = den ? `${X}/${den.includes("·") ? `(${den})` : den}` : X;
    const iv = (l, r) => `${l}${L}, ${U}${r} · ${L} ${l === "⟨" ? "patrí" : "nepatrí"}, ${U} ${r === "⟩" ? "patrí" : "nepatrí"}`, br = [["(", ")"], ["⟨", ")"], ["⟨", "⟩"], ["(", "⟩"]], ans = iv(...br[p]), an = R === 1 ? ["1", "1/n", "1/n²"][p] : ["1/", "1/(n·", "1/(n²·"][p] + `${R}ⁿ` + (p ? ")" : ""), rs = ["", "(n + 1)/n", "((n + 1)/n)²"][p], ratio = R === 1 ? (rs || "1") : rs ? `${R}·${rs}` : `${R}`;
    return kalk(false, hint("Polomer z lim |aₙ/aₙ₊₁|, potom oba krajné body dosaď a vyšetri zvlášť.", { q: `Urči obor konvergencie mocninného radu Σ<sub>n=1</sub><sup>∞</sup> ${term}.`, o: [ans].concat(br.filter((_, i) => i !== p).map(b => iv(...b))), e: kroky(
      `Karta <b>Polomer konvergencie</b>: aₙ = ${an}, |aₙ/aₙ₊₁| = ${ratio} → R = ${R}.`,
      `Stred x₀ = ${maC(x0)}, rad konverguje na (${L}, ${U}).`,
      `Karta <b>Obor konvergencie</b>: x = ${U} dá Σ${["1", "1/n", "1/n²"][p]}, ${["diverguje (člen nejde k 0)", "harmonický rad, diverguje", "konverguje (p = 2 &gt; 1)"][p]}.`,
      `x = ${L} dá Σ(−1)ⁿ${["", "/n", "/n²"][p]}, ${["diverguje (člen nejde k 0)", "konverguje podľa Leibniza", "konverguje absolútne"][p]}.`,
      `Obor konvergencie ${ans.split(" · ")[0]}.`) })); },
  () => { const kind = rnd(["ln", "ln", "n", "alt"]), [pp, qq] = rnd(kind === "alt" ? [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5]] : [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5], [-1, 2], [-1, 3]]), x = pp / qq, X = maFr(pp, qq), Xp = `(${X})`;
    const V = {
      ln: { t: pp === 1 ? `1/(n·${qq}ⁿ)` : `${Xp}ⁿ/n`, v: -Math.log(1 - x), w: [Math.log(1 + x), x / (1 - x)], s: ["Karta <b>Súčet cez geometrický rad</b>: Σ<sub>n=1</sub><sup>∞</sup> xⁿ/n = −ln(1 − x) pre |x| &lt; 1.", `Tu x = ${X}${pp === 1 ? `, lebo 1/(n·${qq}ⁿ) = (1/${qq})ⁿ/n` : ""}.`, `Súčet = −ln(1 − ${Xp}) = −ln(${maFr(qq - pp, qq)}) = ${num(-Math.log(1 - x), 4)}.`] },
      n: { t: pp === 1 ? `n/${qq}ⁿ` : `n·${Xp}ⁿ`, v: x / (1 - x) ** 2, w: [x / (1 - x), 1 / (1 - x) ** 2], s: ["Karta <b>Súčet cez geometrický rad</b>: Σ<sub>n=1</sub><sup>∞</sup> n·xⁿ = x/(1 − x)² pre |x| &lt; 1.", `Tu x = ${X}.`, `Súčet = ${Xp}/(1 − ${Xp})² = ${Xp}/(${maFr(qq - pp, qq)})² = ${num(x / (1 - x) ** 2, 4)}.`] },
      alt: { t: pp === 1 ? `(−1)<sup>n+1</sup>/(n·${qq}ⁿ)` : `(−1)<sup>n+1</sup>·${Xp}ⁿ/n`, v: Math.log(1 + x), w: [-Math.log(1 - x), x / (1 + x)], s: ["Karta <b>Súčet cez geometrický rad</b>: Σ<sub>n=1</sub><sup>∞</sup> (−1)<sup>n+1</sup>xⁿ/n = ln(1 + x) pre |x| &lt; 1.", `Tu x = ${X}.`, `Súčet = ln(1 + ${Xp}) = ln(${maFr(qq + pp, qq)}) = ${num(Math.log(1 + x), 4)}.`] } }[kind];
    return kalk(true, hint("Rozpoznaj rad odvodený od geometrického radu a dosaď x.", mk(`Vypočítaj súčet Σ<sub>n=1</sub><sup>∞</sup> ${V.t}.`, V.v, "", V.w, kroky(...V.s), 4))); },
  () => { const kind = rnd(["abs", "abs", "neabs", "neabs", "div"]), c = rnd([1, 2, 3]), m = rnd([2, 3, 4]);
    const V = {
      abs: rnd([
        { t: "1/n²", r: "Σ1/n² konverguje (karta <b>Rad Σ1/nᵖ</b>, p = 2 &gt; 1)" },
        { t: "1/n³", r: "Σ1/n³ konverguje (karta <b>Rad Σ1/nᵖ</b>, p = 3 &gt; 1)" },
        { t: `1/(2n + ${c})²`, r: `1/(2n + ${c})² ≤ 1/n² a Σ1/n² konverguje (karty <b>Porovnávacie kritérium</b> a <b>Rad Σ1/nᵖ</b>)` },
        { t: `1/${m}ⁿ`, r: `geometrický rad s q = 1/${m}, |q| &lt; 1, konverguje (karta <b>Geometrický rad</b>)` }]),
      neabs: rnd([
        { t: "1/n", r: "Σ1/n je harmonický rad, diverguje (karta <b>Rad Σ1/nᵖ</b>)" },
        { t: "1/√n", r: "1/√n ≥ 1/n a Σ1/n diverguje (karty <b>Porovnávacie kritérium</b> a <b>Rad Σ1/nᵖ</b>)" },
        { t: `1/(n + ${c})`, r: `1/(n + ${c}) ≥ 1/(${c + 1}n) a Σ1/(${c + 1}n) diverguje (karty <b>Porovnávacie kritérium</b> a <b>Rad Σ1/nᵖ</b>)` },
        { t: `1/√(n + ${c})`, r: `1/√(n + ${c}) ≥ 1/(n + ${c}) ≥ 1/(${c + 1}n) a Σ1/(${c + 1}n) diverguje (karty <b>Porovnávacie kritérium</b> a <b>Rad Σ1/nᵖ</b>)` },
        { t: `n/(n² + ${c === 3 ? 1 : c})`, r: `n/(n² + ${c === 3 ? 1 : c}) ≥ 1/(${(c === 3 ? 1 : c) + 1}n) a Σ1/(${(c === 3 ? 1 : c) + 1}n) diverguje (karty <b>Porovnávacie kritérium</b> a <b>Rad Σ1/nᵖ</b>)` }]),
      div: rnd([
        { t: `${c === 1 ? "" : c}n/(${m}n + ${c})`, l: maFr(c, m) },
        { t: `${c === 1 ? "" : c}n/(${m}n − 1)`, l: maFr(c, m) },
        { t: `(n + ${c})/(${m}n)`, l: maFr(1, m) }]) }[kind];
    const OPT = ["konverguje absolútne", "konverguje neabsolútne", "diverguje, členy nejdú k 0", "diverguje, lebo Σ|aₙ| diverguje"], ans = OPT[["abs", "neabs", "div"].indexOf(kind)];
    return kalk(false, hint("Najprv nutná podmienka, potom Σ|aₙ|, nakoniec Leibniz.", { q: `Ako konverguje rad Σ<sub>n=1</sub><sup>∞</sup> (−1)ⁿ${V.t.startsWith("1/") ? V.t.slice(1) : "·" + V.t}?`, o: [ans].concat(OPT.filter(x => x !== ans)), e: kind === "div" ? kroky(
      `Karta <b>Nutná podmienka</b>: |aₙ| = ${V.t} → ${V.l} ≠ 0 (karta <b>Limity v kritériách</b>).`,
      "Členy nejdú k 0, rad diverguje. Leibniz ani Σ|aₙ| tu netreba.") : kind === "abs" ? kroky(
      `Karta <b>Absolútna konvergencia</b>: Σ|aₙ| = Σ${V.t}.`,
      `${V.r[0].toUpperCase() + V.r.slice(1)}.`,
      "Σ|aₙ| konverguje, rad konverguje absolútne.") : kroky(
      `Karta <b>Leibnizovo kritérium</b>: aₙ = ${V.t} je kladné, klesá a ide k 0, rad konverguje.`,
      `Karta <b>Absolútna konvergencia</b>: Σ|aₙ| = Σ${V.t}; ${V.r}.`,
      "Rad konverguje, ale nie absolútne: konverguje neabsolútne.") })); }
 ]
};
