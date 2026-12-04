# Työvuorojen suunnittelutyökalu -demo

**Kotova Oy: Software Developer Trainee rekrytointitehtävä**

**Teknologiat:** React, TypeScript, Vite

Selaimessa toimiva siivouspalveluyrityksen työvuorojen suunnittelutyökalu. Demolla ei ole backendiä, joten applikaation tila tallentuu selaimen localStorageen.

Demo on kokeiltavissa osoitteessa https://jsimell.github.io/Vuorosuunnittelu_demo/

<br>

<img width="1820" height="930" alt="image" src="https://github.com/user-attachments/assets/cb6cfee1-acf4-4d4b-9db3-b46fc29cdd25" />

## Käynnistäminen paikallisesti

Mikäli haluat käynnistää demotyökalun paikallisesti, seuraa alla olevia ohjeita.

### 1. Asenna Node.js

Tarvitset Node.js:n ja sen mukana tulevan npm:n (Node Package Manager). Mikäli sinulla ei ole Node.js asennettuna, lataa sen LTS-versio osoitteesta https://nodejs.org/ löytyvien ohjeiden mukaisesti.

Asennuksen jälkeen avaa terminaali ja tarkista asennus:

```text
node --version
npm --version
```

Jos molemmat komennot näyttävät versionumeron, asennus onnistui ja voit jatkaa seuraavaan vaiheeseen.

### 2. Hanki projektin tiedostot

Lataa projektin lähdekoodi GitHubista ZIP-tiedostona:

1. Avaa https://github.com/jsimell/Vuorosuunnittelu_demo
2. Valitse **Code** ja sen jälkeen **Download ZIP**
3. Pura ZIP-tiedosto haluamaasi kansioon

Git-käyttäjä voi vaihtoehtoisesti kloonata projektin suoraan terminaalin kautta:

```text
git clone https://github.com/jsimell/Vuorosuunnittelu_demo.git
cd Vuorosuunnittelu_demo
```

Jos käytit ZIP-tiedostoa, pura se ja siirry terminaalissa puretuun `Vuorosuunnittelu_demo`-kansioon.

### 3. Asenna riippuvuudet ja käynnistä

Suorita projektikansiossa seuraavat komennot:

```text
npm ci
npm run dev
```

Tämän jälkeen kehityspalvelimen pitäisi olla käynnissä. Avaa selain ja siirry siihen osoitteeseen, jonka Vite tulostaa terminaaliin. Tavallisesti se on:

http://localhost:5173/Vuorosuunnittelu_demo/

Jos Vite käyttää toista porttia, käytä terminaalissa näkyvää osoitetta.

## Testidata ja sen muokkaaminen

Testidata on kovakoodattu TypeScript-tiedostoihin kansiossa `src/mock-data/` — erillistä backendia tai datatiedostoa ei ole. Mikäli haluat muokata testidataa, muokkaa suoraan näitä tiedostoja:

- `employees.ts`: työntekijät, palkat, työsuhdetyypit ja saatavuus.
- `recurring-locations.ts`: toistuvat siivouskohteet ja niiden historia.
- `one-time-locations.ts`: kertaluonteiset siivouskohteet.

Matka-aikoja ei ole määritelty kohdepareittain. `travel-times.ts` laskee niille karkeat, deterministiset arviot kuvitteellisten koordinaattien perusteella. Arviot ovat 15–45 minuuttia ja samat molempiin suuntiin; ne eivät vastaa oikeita reittiaikoja. Muokkaa tätä tiedostoa, jos haluat muuttaa matka-aikojen muodostusta.

Tiedostojen tietorakenteet löytyvät `types.ts`-tiedostosta.

HUOM! Testidataan tehdyt muutokset tulevat näkyviin vasta, kun lataat sivun uudelleen.
