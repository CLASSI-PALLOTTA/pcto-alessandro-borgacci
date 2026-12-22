// CONTROLLER: aspetta i click, chiede i dati al Model e li passa alla View.

import { caricaProgetti, cercaProgetti, leggiTema, salvaTema } from "../models/model.js";
import { mostraProgetti, coloraFiltro, mostraTema, apriChiudiMenu } from "../views/view.js";

export function avviaTema() {
  // all'apertura della pagina uso il tema salvato l'ultima volta
  mostraTema(leggiTema());

  document.getElementById("cambia-tema").addEventListener("click", () => {
    let nuovo = "scuro";
    if (leggiTema() === "scuro") {
      nuovo = "chiaro";
    }
    salvaTema(nuovo);
    mostraTema(nuovo);
  });
}

export function avviaMenu() {
  document.getElementById("apri-menu").addEventListener("click", apriChiudiMenu);
}

export async function avviaProgetti() {
  // i progetti ci sono solo in personali.html: nelle altre pagine mi fermo
  if (document.getElementById("progetti") === null) {
    return;
  }

  await caricaProgetti();
  mostraProgetti(cercaProgetti("Tutti"));

  for (const bottone of document.querySelectorAll(".filtro")) {
    bottone.addEventListener("click", () => {
      coloraFiltro(bottone);
      mostraProgetti(cercaProgetti(bottone.textContent));
    });
  }
}
