# Skúšobný test Matematiky 1 podľa ostrej skúšky

## Podklad
Študent poslal fotku skúšky BPC-MA1 (variant F): 5 príkladov po 14 b (spolu 70 b), 2 hodiny, bez kalkulačky.

1. f(x) = x/3 − ln(16 − x²): definičný obor, lokálne extrémy, kde rastie a klesá.
2. Limity v bodoch, kde f(x) = (x³ − 3x)/(x + 1)² nie je definovaná, všetky asymptoty, náčrt.
3. Rozklad na parciálne zlomky a ∫dx/(2x³ − x²).
4. ∫₀^{π/2} 20x·sin 2x dx.
5. Taylorov polynóm 3. stupňa so stredom 0 pre x·e^{2x}, môžu sa použiť známe rozvoje.

Výsledky overené v sympy: minimum f(−2) = −2/3 − ln 12; limity +∞ z oboch strán, asymptoty x = −1 a y = x − 2; −2 ln|x| + 1/x + 2 ln|2x − 1| + C; 5π; x + 2x² + 2x³.

Študent ďalej: „Na kvízoch budú príklady, ktoré by som mal zvládnuť bez kalkulačky, ale aby boli náročné.“

## Návrh
- **Päť generátorov** skúškového typu, `kalk(false, …)`, pridané na koniec zoznamov `GEN.ma1` (id úloh sa nemenia): L7 #6 priebeh funkcie s ln, L7 #7 limity a asymptoty, L8 #6 parciálne zlomky s dvojnásobným koreňom, L9 #6 per partes s hranicami v násobkoch π, L6 #6 Taylorov polynóm súčinu cez známe rozvoje. Možnosť obsahuje celý výsledok boxu; zlé možnosti sú typické chyby (prehodené max/min, znamienko, uzavretý interval, chýbajúci zlomok A/x, zabudnuté delenie, ponechaný člen x⁴).
- **Skúšobný test** pod kapitolou 3: `exam: { n: 5, minutes: 120, points: [0, 14, …, 70], tasks: [[level, index], …] }`. Nové pole `tasks` určí presne tieto úlohy v poradí ako na papieri; `drawBoss` ich vygeneruje a `startQuiz` ich pri `ordered` nemieša.
- **Kvíz levelu** obsahuje úlohy skúškového typu vždy (funkcia `examTask`), zvyšok počítacích úloh sa losuje ako doteraz.
- **Výklad a karty Vzorce**: príklady zo skúšky ako riešené príklady po krokoch v L6–L9, odsek o dvojnásobnom koreni v L8, nové karty Podmienky definičného oboru, Typ a/0, Kvadratická rovnica (L7), Parciálne zlomky s dvojnásobným koreňom (L8), Hodnoty sínusu a kosínusu (L9), na karte Taylorových rozvojov dosadenie ax.

## Hranice
- Body len 14 alebo 0 za príklad, bez čiastočných bodov.
- Náčrt grafu sa nehodnotí; riešený príklad opisuje, ako graf vyzerá.
- Zamietnutá alternatíva: test z otázok všetkých levelov (ako v MTE), lebo skúška nemá vektory, matice ani rady.

## Overenie
- Nezávislá numerická kontrola 15 000 vygenerovaných úloh: správna možnosť prejde (derivácia, limity, Simpsonov integrál, zvyšok O(h⁴)), všetky zlé neprejdú.
- Playwright na iPhone, svetlý aj tmavý režim: test na mape, 5 úloh v poradí, 120 minút, Bez kalkulačky, výsledok v bodoch z 70.
