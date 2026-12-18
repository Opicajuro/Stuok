# Drill a hľadanie

Študent si naklonoval PerFEKTní drill (Opicajuro/ssss, fork vofy/perfektni-drill) a chce rovnaké dve veci v Študijnom Queste: prejsť všetky otázky predmetu v náhodnom poradí s okamžitým vyhodnotením a vyhľadávať v otázkach. Vybral variant A: rozšíriť existujúci Vlastný tréning a pridať obrazovku Hľadanie.

## Prístupy
- **A (vybraný):** Vlastný tréning dostane počet „Všetky“ a tlačidlo na výber všetkých tém, na mape pribudne karta Hľadanie. Jeden kvíz pre všetko: vysvetlenie po krokoch, nápoveda, denník chýb a opakovanie fungujú ako v ostatných kvízoch.
- **B:** samostatný Drill ako v PerFEKTní drille (nekonečný beh, ťukanie, kým nenájdeš správnu, bez denníka chýb). Zamietnuté: druhý spôsob kvízu vedľa existujúceho.

## Drill vo Vlastnom tréningu
- Počet otázok: 10, 20, 30, **Všetky**. Pri „Všetky“ ide každá otázka z vybraných tém raz v náhodnom poradí. Každý generátor dá jednu úlohu s novými číslami. Do tém patria aj otázky zo skúšobného testu označené levelom (`lv`). Otázky skúšobného testu bez levelu ostávajú len v teste a v hľadaní.
- Tlačidlo **Vybrať všetky témy** / **Zrušiť výber**. Pri „Všetky“ obrazovka ukáže, koľko otázok kolo má.
- Kvíz s viac ako 30 otázkami ukáže namiesto riadku čísel otázok pruh priebehu a tlačidlo **← Predošlá**.
- Po poslednej otázke výsledok; pri „Všetky“ sa tlačidlo volá **Ďalšie kolo** a zamieša otázky znova.
- Rozpracované kolo sa pri odchode neuloží; chyby z neho sú už v denníku chýb a v opakovaní.

## Hľadanie
- Karta Hľadanie na mape, obrazovka s poľom na hľadanie (drží sa hore pri posúvaní) a prepínačom **Aj nesprávne možnosti**.
- Hľadá v aktuálnom predmete: otázky kvízov (otázka, správna odpoveď, vysvetlenie), otázky skúšobného testu a karty Vzorce (názov, vzorec, na čo, vyjadrenia, veličiny). S prepínačom hľadá aj v nesprávnych možnostiach a ukáže ich.
- Nezáleží na diakritike, veľkých písmenách ani poradí slov; všetky slová musia byť v texte. HTML značky sa ignorujú a horné a dolné indexy sa porovnávajú ako obyčajné znaky (x² = x2, aₙ = an).
- Každý výsledok má štítok levelu, napríklad „L9 · Určitý a nevlastný integrál · vzorec“. Prázdne pole vypíše všetko.
- Moje rozhodnutia: obyčajné hľadanie bez knižnice (preklepy neodpustí), bez zvýrazňovania nájdených slov.
