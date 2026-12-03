/* Matematika 1 (BPC-MA1, FEKT VUT). Podklady: zadania cvičení 1–10 (Ústav matematiky).
   Schéma predmetu je v komentári na začiatku index.html. Výsledky príkladov z cvičení sú overené symbolickým výpočtom.
   Počítacie úlohy v kvíze sú rovnakého typu ako príklady zo zadaní cvičení. */
SUBJECTS.push({
id: "ma1",
open: true,
name: "Matematika 1",
note: "BPC-MA1 · podľa zadaní cvičení · písomky 2 × 10 b, skúška 70 b",
chapters: [
 { name: "Kapitola 1 · Funkcie a lineárna algebra", note: "Funkcie, vektory, matice a determinanty, sústavy lineárnych rovníc.", exam: null }
],
levels: [

/* ---------- L1 ---------- */
{
id: "l1", ch: 0, title: "Funkcie a ich vlastnosti", sub: "definičný obor, zložená funkcia, párnosť",
lesson: [
 { h: "1. Funkcia, definičný obor a obor hodnôt", p: [
  "<b>Funkcia</b> f priraďuje každému x z <b>definičného oboru</b> D(f) práve jedno číslo f(x). Množina všetkých hodnôt je <b>obor hodnôt</b> H(f). Pri grafe je D(f) „kam siaha graf vodorovne“ a H(f) „kam siaha zvislo“.",
  "Definičný obor hľadáš tak, že vylúčiš x, pre ktoré výraz nemá zmysel. Stačí si pamätať päť podmienok:<span class=\"fm\">menovateľ ≠ 0 · √(…) ⇒ … ≥ 0 · ln(…), log(…) ⇒ … &gt; 0 · arcsin(…), arccos(…) ⇒ −1 ≤ … ≤ 1 · tg(…) ⇒ … ≠ π/2 + kπ, cotg(…) ⇒ … ≠ kπ</span>Pri viacerých častiach musia platiť všetky podmienky naraz, výsledok je prienik."
 ], c: "Aký je definičný obor f(x) = √(2x + 1)?", a: "2x + 1 ≥ 0, teda x ≥ −1/2: D(f) = ⟨−1/2; ∞)." },
 { h: "2. Elementárne funkcie", p: [
  "Lineárna kx + q (D = ℝ, graf priamka), absolútna hodnota |x| (H = ⟨0; ∞)), exponenciála aˣ (D = ℝ, H = (0; ∞)) a logaritmus log<sub>a</sub> x (D = (0; ∞), H = ℝ), ktoré sú navzájom inverzné.",
  "Mocninné xⁿ: párne mocniny majú graf ako parabola, nepárne prechádzajú prvým a tretím kvadrantom; x<sup>1/2</sup> = √x má D = ⟨0; ∞), x<sup>−1</sup> = 1/x má D = ℝ ∖ {0}.",
  "Goniometrické: sin, cos (D = ℝ, H = ⟨−1; 1⟩, perióda 2π), tg (x ≠ π/2 + kπ), cotg (x ≠ kπ), perióda π; sec x = 1/cos x, csc x = 1/sin x. Cyklometrické sú k nim inverzné: arcsin, arccos (D = ⟨−1; 1⟩, H = ⟨−π/2; π/2⟩ a ⟨0; π⟩), arctg, arccotg (D = ℝ, H = (−π/2; π/2) a (0; π))."
 ]},
 { h: "3. Zložená funkcia", p: [
  "<b>Zložená funkcia</b> (f ∘ g)(x) = f(g(x)): najprv vypočítaš vnútornú g, jej výsledok dosadíš do vonkajšej f. Poradie je dôležité, f ∘ g a g ∘ f sú väčšinou rôzne.",
  "Príklad z cvičenia: f(x) = |x|, g(x) = x² − 1. Potom f ∘ g = |x² − 1|, g ∘ f = |x|² − 1 = x² − 1, f ∘ f = ||x|| = |x| a g ∘ g = (x² − 1)² − 1 = x⁴ − 2x².",
  "Opačná úloha je <b>rozklad</b>: zo zloženej funkcie vyber vrstvy zvnútra von. F(x) = sin √(x²): h(x) = x², g(x) = √x, f(x) = sin x."
 ], c: "Pre f(x) = 2x a g(x) = x + 1 vypočítaj f(g(3)) a g(f(3)).", a: "f(g(3)) = f(4) = 8, g(f(3)) = g(6) = 7. Výsledky sú rôzne." },
 { h: "4. Vlastnosti funkcií", p: [
  "<b>Párna</b>: f(−x) = f(x), graf súmerný podľa osi y (x², cos x, |x|). <b>Nepárna</b>: f(−x) = −f(x), graf súmerný podľa počiatku (x³, sin x, tg x). Postup: dosaď −x a porovnaj. D(f) musí byť súmerný podľa nuly.",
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
  "Vektory sú <b>lineárne závislé</b>, ak sa jeden dá vyjadriť z ostatných (ekvivalentne: αu + βv + γw = 0 má aj nenulové riešenie). Inak sú <b>nezávislé</b>.",
  "Rýchly test pre n vektorov v ℝⁿ: zapíš ich do riadkov matice a vypočítaj <b>determinant</b>. det ≠ 0 ⇒ nezávislé, det = 0 ⇒ závislé. Pre iný počet vektorov rozhoduje hodnosť matice.",
  "<b>Báza</b> ℝⁿ je n lineárne nezávislých vektorov; každý vektor sa dá z nich vyjadriť práve jedným spôsobom. Báza je <b>ortogonálna</b>, ak sú vektory navzájom kolmé, a <b>ortonormálna</b>, ak majú navyše veľkosť 1 (kanonická báza (1; 0; 0), (0; 1; 0), (0; 0; 1)).",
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
  "<b>Hodnosť</b> h(A) je počet lineárne nezávislých riadkov. Zistíš ju <b>Gaussovou elimináciou (GEM)</b>: riadkovými úpravami (výmena riadkov, násobenie nenulovým číslom, pripočítanie násobku iného riadku) urobíš pod diagonálou nuly. Hodnosť = počet nenulových riadkov.",
  "Cvičenie 3, príklad 8b: riadky (2 6 3 8), (1 3 −5 −1), (−2 −6 10 2). Tretí je −2-násobok druhého, prvé dva nie sú násobky ⇒ h(A) = 2."
 ]},
 { h: "3. Determinant", p: [
  "Determinant má len štvorcová matica. 2 × 2: |a b; c d| = ad − bc. 3 × 3: <b>Sarrusovo pravidlo</b>: súčet súčinov na troch „hlavných“ diagonálach mínus súčet na troch „vedľajších“.",
  "Pre väčšie matice <b>rozvoj podľa riadku alebo stĺpca</b> (Laplace): det A = Σ (−1)<sup>i+j</sup>aᵢⱼ·Mᵢⱼ, kde Mᵢⱼ je determinant bez i-tého riadku a j-tého stĺpca. Oplatí sa rozvíjať podľa riadku s najviac nulami. Alebo GEM na trojuholníkový tvar: determinant = súčin diagonály (výmena riadkov mení znamienko).",
  "Matica je <b>regulárna</b> (má inverznú), ak det A ≠ 0; inak <b>singulárna</b>. Cvičenie 3, príklad 10c: det " + mat([[2, -2, 8], [4, 0, 6], [-3, 1, 1]]) + " = 64."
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
  "Sústavu a₁₁x + a₁₂y = b₁, a₂₁x + a₂₂y = b₂ zapíšeš ako <b>A·x = b</b>: A je matica koeficientov, x vektor neznámych, b pravé strany. Matica (A|b) s pripojeným stĺpcom b je <b>rozšírená matica</b>.",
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
const maUniq = (cands, n) => cands.filter((x, i, a) => a.indexOf(x) === i).slice(0, n);   // rôzne možnosti, správna ostáva prvá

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
 ]
};
