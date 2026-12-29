# Krokové úlohy: skúškové príklady MA1 po krokoch

## Podklad
Študent chcel Quest „interaktívnejší“. Doteraz sa všetko robilo výberom z možností: skúškový príklad dal 14 b alebo 0 a nebolo vidno, v ktorom kroku sa študent pomýlil. Riešený postup sa dal len prečítať.

## Návrh
- Päť skúškových generátorov MA1 (l7#6 priebeh s ln, l7#7 limity a asymptoty, l8#6 parciálne zlomky, l9#6 per partes, l6#6 Taylor) vracia namiesto `o` pole `steps`. Každý krok má:
  - zadanie,
  - odpoveď (číslo alebo výraz v x, prípadne výber),
  - zobrazenie správnej odpovede,
  - nápovedu,
  - postup s kartou zo Vzorcov,
  - body; súčet krokov úlohy je 14 b.
- Odpoveď sa píše ako do kalkulačky. Porovnáva ju parser kalkulačky `calcRaw(text, { x })`:
  - číslo sa porovná priamo,
  - výraz v x v bodoch kroku,
  - primitívna funkcia až na konštantu.
  - Nejednoznačný zápis (`e^2x`, `sin 2x`) je chyba zápisu s príkladom správneho tvaru, nie tiché iné čítanie. Chyba zápisu sa nepočíta ako pokus.
- **Kvíz, drill a denník chýb:** krok sa skontroluje hneď a ukáže správnu odpoveď s postupom, ďalší krok sa odkryje až potom. Krok s nápovedou dá polovicu bodov. XP úlohy sú úmerné bodom. Úloha s nesprávnym krokom ide do denníka chýb.
- **Skúšobný test:** všetky kroky sú viditeľné naraz, bez kontroly a bez nápovedy. Body sa spočítajú pri odovzdaní a test je hodnotený body z krokov (`exam.max = 70`). Mapa ukazuje najlepší výsledok v bodoch.
- Lišta znakov (x ^ ( ) / √( ln( e^( π |) pre mobil vkladá do posledného poľa s kurzorom.

## Hranice
- Zadania (náhodné parametre) sú rovnaké ako pri výberových verziách, mení sa len forma odpovede. Ostatné generátory a predmety ostávajú výberové.
- Uložené chybné úlohy v starom tvare (`o`) sa ďalej zobrazujú ako výberové.
- Na L7 pribudla karta „Typ ∞/∞ pri racionálnej funkcii“ (z L5), lebo ju používa krok so šikmou asymptotou.

## Overenie
- Každý generátor má nezávislú kontrolu v Node, 3000 behov:
  - tvar úlohy a 14 b;
  - správna odpoveď prejde porovnaním ako v hre;
  - typické chyby neprejdú;
  - výsledky súhlasia s numerickou deriváciou, integráciou alebo sympy;
  - množina zadaní je rovnaká ako predtým.
- Playwright na iPhone 13, svetlý aj tmavý režim:
  - test 70 z 70 a 65 z 70 bodov, živý počet nezodpovedaných;
  - kvíz po krokoch s chybou zápisu, lištou znakov, nápovedou a nesprávnym krokom;
  - denník chýb;
  - bez vodorovného posúvania a bez chýb v konzole.
- Regresia:
  - drill;
  - testy Fyziky 1 (body podľa `points`) a Materiálov.
