# Specifiche e design

## Cosa deve contenere il sito

1. Una breve descrizione: chi sono, percorso scolastico, interessi.
2. La Formazione Scuola Lavoro: azienda, core business, mansioni, concetti studiati a scuola, impressioni, tutor.
3. Le attività extra scolastiche.
4. Le attività personali utili per l'orale.

## Pagine

- `index.html`: Home
- `chi-sono.html`: punto 1
- `fsl.html`: punto 2
- `extra.html`: punto 3
- `personali.html`, `gioco.html`, `pizzeria.html`: punto 4

## Wireframe

![Wireframe per computer e telefono](wireframe.svg)

## Aspetto finale

Computer:

![Home su computer](mockup-computer.jpg)

Telefono:

![Home su telefono](mockup-telefono.jpg)

## Scelte grafiche

L'idea viene dall'azienda, che costruisce macchine per cucire le tasche dei jeans.

- Blu denim `#24477d` e `#172e57`
- Arancione del filo `#f0a832`, usato per cuciture, pulsanti e voce attiva del menu
- Sfondo chiaro `#f2f5f9`, oppure `#0f1a30` nel tema scuro
- Titoli in Barlow Condensed, testo in Barlow (i file dei caratteri sono nel progetto)

## Regole tecniche

- Nessuno stile scritto nell'HTML: tutto è in `css/`.
- Prima il telefono, poi tablet e computer con le `@media`.
- Il Model non tocca mai il DOM.
