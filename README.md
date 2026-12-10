
# Pokladna – výpočet ceny vstupenky

## Popis projektu

Webová aplikace vypočítá cenu vstupenky podle věku návštěvníka, studentského statusu a dne v týdnu.

Aplikace zobrazí:
- Sumu bez slevy.
- Výši slevy.
- Konečnou cenu.

## Postup spuštění

1. Otevřu složku projektu v IDE.
2. Najdu soubor index.html.
3. Otevřu ho ve webovém prohlížeči.
4. Zadám věk návštěvníka.
5. Označím, jestli jsem student.
6. Vyberu den návštěvy.
7. Kliknu na Vypočítat cenu.

## Pravidla výpočtu

Základní cena:
- Všední den: 200 Kč.
- Víkend: 250 Kč.

Slevy podle věku:
- Méně než 6 let: 100 %.
- 6 až 17 let: 50 %.
- 18 až 26 let: student má slevu 25 %.
- 27 až 64 let: bez slevy.
- 65 let a více: 30 %.

Studentská sleva platí pouze pro věk 18 až 26 let.

Děti mladší 6 let mají vstup zdarma bez ohledu na studentský status.

## Použité funkce

### basePriceFor(day)

Vrací základní cenu podle dne návštěvy.

### priceFor(age, isStudent, day)

Kontroluje vstupy a vypočítá konečnou cenu vstupenky.

Pokud jsou vstupy neplatné, vrátí řízenou chybu pomocí Error.

## Použité vzorce

Suma bez slevy = základní cena

Výše slevy = suma bez slevy × sleva / 100

Konečná cena = suma bez slevy - výše slevy

## Hraniční testy

| Věk | Student | Den | Očekávaná cena |
|---|---|---|---|
| 5 | Ne | Všední den | 0 Kč |
| 6 | Ne | Všední den | 100 Kč |
| 17 | Ne | Víkend | 125 Kč |
| 18 | Ano | Všední den | 150 Kč |
| 18 | Ne | Všední den | 200 Kč |
| 26 | Ano | Víkend | 187,50 Kč |
| 27 | Ano | Všední den | 200 Kč |
| 64 | Ne | Víkend | 250 Kč |
| 65 | Ne | Všední den | 140 Kč |
| 65 | Ano | Víkend | 175 Kč |

Další testy:
- Věk -1: chyba.
- Věk 20,5: chyba.
- Prázdný věk: chyba.
- Neplatný den návštěvy: chyba.

## Známá omezení

Aplikace používá pevně stanovené ceny.
Studentská sleva platí pouze pro věk 18 až 26 let.
Věk musí být celé nezáporné číslo.

## Použití AI a cizích zdrojů
Při tvorbě projektu bylo použito HTML, CSS a JS.

https://www.w3schools.com/

