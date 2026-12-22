// VIEW: cambia quello che si vede nella pagina.

// crea una scheda per ogni progetto e la mette nel contenitore vuoto
export function mostraProgetti(lista) {
  let html = "";

  for (const progetto of lista) {
    html += `
      <article class="progetto">
        <img src="${progetto.immagine}" alt="${progetto.descrizione}">
        <div class="progetto-testo">
          <h3>${progetto.titolo}</h3>
          <p>${progetto.testo}</p>
          <p class="tecnologie">${progetto.tecnologie.join(", ")}</p>
          <a href="${progetto.pagina}">${progetto.link}</a>
        </div>
      </article>`;
  }

  document.getElementById("progetti").innerHTML = html;
}

// colora solo il pulsante del filtro cliccato
export function coloraFiltro(cliccato) {
  for (const bottone of document.querySelectorAll(".filtro")) {
    bottone.setAttribute("aria-pressed", bottone === cliccato);
  }
}

export function mostraTema(tema) {
  const bottone = document.getElementById("cambia-tema");

  if (tema === "scuro") {
    document.body.classList.add("scuro");
    bottone.textContent = "Tema chiaro";
  } else {
    document.body.classList.remove("scuro");
    bottone.textContent = "Tema scuro";
  }
}

// apre il menu se è chiuso, lo chiude se è aperto (solo sul telefono)
export function apriChiudiMenu() {
  document.getElementById("menu").classList.toggle("aperto");
}
