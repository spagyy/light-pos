# Light POS
## Popis projektu
Jedná se o jednoduchou a funkční pokladnu, kde uživatel zadá <b>cena za jeden kus, počet kusů a případná slevu</b>. Poté co uživatle zadá všechny potředné údaje webová stránka mu dá finální cenu.

## Spuštění aplikace

1. Otevřeme projektu v patřičném IDE.
2. Zkontrolujeme, že obsahuje soubory:
    - index.html
    - style.css
    - script.js
    - README.md
3. Otevřeme soubor index.html v internetovém prohlížeči.
4. Vyplníme formulář a klikneme na Vypočítat cenu.

## Použitý vzorec

Cena před slevou = cena jednoho kusu × počet kusů

Hodnota slevy = cena před slevou × sleva / 100

Konečná cena = cena před slevou - hodnota slevy

## Testování

| Cena | Kusy | Sleva | Výsledek |
|------|------|-------|----------|
| 200 | 3 | 15 | 510,00 Kč |
| 49.90 | 2 | 0 | 99,80 Kč |
| 100 | 1 | 100 | 0,00 Kč |
| 0 | 5 | 20 | 0,00 Kč |
| -10 | 2 | 5 | Chyba ceny |
| 50 | 0 | 10 | Chyba počtu kusů |
| 50 | 1.5 | 10 | Chyba počtu kusů |
| 50 | 2 | 120 | Chyba slevy |
| Prázdné | 2 | 10 | Chybová zpráva |
| Text | 2 | 10 | Chybová zpráva |

## Známá omezení

- Pokladna počítá/pracuje pouze s českými korunami.
- Výsledky se zobrazují na dvě desetinná místa.
- Aplikace neukládá historii nákupů.
- Aplikace neodesílá žádné údaje na server.

## Použití AI a cizích zdrojů

Při tvorbě projektu bylo použito HTML, CSS a JS.

https://www.w3schools.com/
