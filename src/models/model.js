// MODEL: si occupa solo dei dati, non tocca mai la pagina.

let progetti = [];

// legge i progetti dal file JSON
export async function caricaProgetti() {
  const risposta = await fetch("data/catalogo.json");
  progetti = await risposta.json();
}

// restituisce tutti i progetti, oppure solo quelli con la tecnologia scelta
export function cercaProgetti(tecnologia) {
  if (tecnologia === "Tutti") {
    return progetti;
  }
  return progetti.filter((progetto) => progetto.tecnologie.includes(tecnologia));
}

// il tema scelto resta salvato nel browser (localStorage)
export function leggiTema() {
  return localStorage.getItem("tema");
}

export function salvaTema(tema) {
  localStorage.setItem("tema", tema);
}
