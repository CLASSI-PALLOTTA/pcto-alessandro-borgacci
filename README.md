# Sito PCTO di Alessandro Borgacci

Sito statico per l'orale dell'Esame di Stato 2027. Classe 5AM, Informatica, ITIS Marconi Pieralisi di Jesi.

Il sito è pubblicato qui: https://classi-pallotta.github.io/pcto-alessandro-borgacci/

## Tecnologie

HTML5, CSS e JavaScript (moduli ES6), senza librerie e senza server.

## Struttura

```
index.html            Home
chi-sono.html         profilo, percorso, competenze
fsl.html              Formazione Scuola Lavoro in JAM International
extra.html            corso su IA e Big Data
personali.html        progetti e spiegazione del sito
gioco.html            BallGame
pizzeria.html         gestionale della pizzeria
css/variables.css     colori, caratteri, misure
css/layout.css        struttura e stile
data/catalogo.json    elenco dei progetti
src/app.js            punto di partenza del JavaScript
src/models/model.js             dati e localStorage
src/views/view.js               quello che si vede
src/controllers/controller.js   click e filtri
assets/               immagini, caratteri, CV
docs/                 piano di progetto, specifiche, verbali
```

## Come funziona il modello MVC

Quando si clicca un filtro nella pagina dei progetti:

1. il Controller riceve il click;
2. il Model restituisce i progetti giusti, presi da `catalogo.json`;
3. la View ridisegna l'elenco.

## Come si avvia

Con un doppio clic su `index.html` i progetti e il cambio di tema non funzionano, perché il browser blocca i moduli JavaScript e `fetch` sui file locali. Serve un server statico: in VS Code si installa l'estensione Live Server, poi clic destro su `index.html` e "Open with Live Server".

## Come si pubblica

```
git add .
git commit -m "Descrizione della modifica"
git push
```

GitHub Pages aggiorna il sito da solo dopo qualche minuto.

## Controlli (22 dicembre 2026)

- Validatore W3C (Nu Html Checker): nessun errore nelle 7 pagine e nei 2 file CSS.
- Lighthouse, in locale, su tutte le pagine: accessibilità 100, best practice 100, SEO 100, prestazioni tra 95 e 100.

## Documentazione

- [Piano di progetto](docs/piano-di-progetto/piano-di-progetto.md)
- [Specifiche e design](docs/specifiche-e-design/specifiche-e-design.md)
- [Verbale n. 1](docs/verbali-di-riunione/verbale-01.md)
- [Verbale n. 2](docs/verbali-di-riunione/verbale-02.md)
