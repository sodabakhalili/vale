# ¡Vale! Spaans uit Spanje

Web-app om Spaans te leren zoals het in Spanje wordt gesproken, van A1 naar B1. Geen installatie, geen server, geen account. Voortgang staat alleen in de browser van de gebruiker.

- `woorden1.js`, `woorden2.js`: 801 woorden en uitdrukkingen met voorbeeldzin
- `gesprekken.js`: 20 gesprekken. `trucos.js`: 17 grammaticaonderwerpen en 21 uitdrukkingen
- `teken.js`: neonletters, personages, portretten en gebouwen. `geluid.js`: muziek en stem. `examen.js`: proefexamen. `app.js`: de rest
- `stem-0.bin` t/m `stem-9.bin`: de opnames per wijk, als ongewijzigde mp3's achter elkaar. `stemmen.js` wijst per zin de plek aan, met het Tatoeba-opnamenummer
- Na een wijziging: nummer van `NAAM` in `sw.js` ophogen

De woordkeuze en de indeling in niveaus zijn een eigen selectie, geen officiële lijst van het Instituto Cervantes.
Herhalen gebeurt na 1, 3, 7, 16, 35, 70 en 140 dagen. De keuze voor gespreid ophalen volgt [Latimier e.a.](https://link.springer.com/10.1007/s10648-020-09572-8).

## Muziek

De muziek start bij het openen. Staat de browser dat niet toe, dan verschijnt een startscherm en is de knop daarop de eerste tik. Tijdens de stem speelt ze zachter door.

## Stem en licenties

De opnames zijn van [arh](https://tatoeba.org/en/user/profile/arh) via [Tatoeba](https://tatoeba.org), licentie [CC BY-NC-ND 3.0](https://creativecommons.org/licenses/by-nc-nd/3.0/deed.nl): met naamsvermelding, niet commercieel en onbewerkt. De app mag dus geen geld gaan kosten zolang deze opnames erin zitten.

Een groot deel van de voorbeeldzinnen en een deel van de vertalingen komt ook van Tatoeba, licentie [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). Vertalingen zijn soms aangepast.
