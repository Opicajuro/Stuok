# Predmet Matematika 1

Študent nahral zadania cvičení 1–10 (BPC-MA1, Ústav matematiky FEKT VUT) a chce „vedieť vypočítať z každého učiva príklad“. Úlohy v kvíze majú byť „ako z príkladov zo zadania“.

## Čo
- Súbor `subjects/ma1.js`, id `ma1`, `open: true` (bez odomykania), 10 levelov v 3 kapitolách podľa cvičení:
  - Kapitola 1 · Funkcie a lineárna algebra: L1 Funkcie (cv. 1), L2 Vektory (cv. 2), L3 Matice a determinanty (cv. 3), L4 Sústavy (cv. 4).
  - Kapitola 2 · Diferenciálny počet: L5 Limita (cv. 5), L6 Derivácia (cv. 6), L7 l'Hospital a priebeh funkcie (cv. 7).
  - Kapitola 3 · Integrály a rady: L8 Neurčitý integrál (cv. 8), L9 Určitý a nevlastný integrál (cv. 9), L10 Rady (cv. 10).
- Stavia sa po kapitolách, každá kapitola je vlastný pull request (kapitola 1: #26; kapitola 2: #27; kapitola 3: neurčitý, určitý a nevlastný integrál, obsah plochy, číselné a mocninné rady).
- Vzorové príklady sú priamo zo zadaní cvičení; zadania nemajú riešenia, výsledky sú overené symbolickým výpočtom (sympy).
- Generátory úloh kopírujú typy úloh zo zadaní (definičný obor, zložená funkcia, párnosť, lineárna kombinácia, nezávislosť cez determinant, súčin matíc, Sarrus, hodnosť, Cramer, GEM, inverzná matica). Väčšina `kalk(false)` s celými číslami, každý level má aj `kalk(true)` s desatinnými číslami. Vysvetlenie je postup po krokoch s číslami (pri GEM všetky riadkové úpravy).
- Matice sa v texte píšu helperom `mat(rows)` z `core.js` (štýl `.mat`).
- `exam: null`, kým študent nevie formát písomky (hodnotenie predmetu: 2 písomky × 10 b, projekt 10 b, skúška 70 b).

## Overenie
- Generátory: nezávislá kontrola správnej odpovede prepočtom zo zadania (determinant, hodnosť, riešenie sústavy, inverzná matica, uhol), 1 500 behov na generátor, 4 rôzne možnosti, žiadne NaN.
- Kapitola 3: primitívna funkcia sa overuje derivovaním v dvoch bodoch (zlé možnosti nesmú vyjsť), určité a nevlastné integrály Simpsonovým pravidlom, súčty radov čiastočnými súčtmi, obor konvergencie podľa pravidiel pre krajné body. Výsledky cvičení 8–10 overené v sympy; v zadaní cv. 10, príklad 4f je preklep ⟨−2, −2⟩, správne ⟨−4, 2).
- Prehliadač: iPhone 13, svetlý aj tmavý režim, matice sa zmestia na šírku, kalkulačka sa schová pri úlohe „Bez kalkulačky“.
