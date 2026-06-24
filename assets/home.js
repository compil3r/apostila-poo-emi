/* Monta o catálogo da disciplina, agrupado por unidade, a partir de
   window.POO.disciplina e window.POO.unidades (em conteudo/catalogo.js). */
(function () {
  const POO = window.POO || {};
  const d = POO.disciplina || {};
  const unidades = POO.unidades || [];

  const ARROW =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  function fill(id, value) {
    const node = document.getElementById(id);
    if (node && value != null) node.textContent = value;
  }
  fill("d-curso", d.curso);
  fill("d-sub", d.subtitulo);
  fill("d-intro", d.intro);
  const titleNode = document.getElementById("d-nome");
  if (titleNode && d.nome) titleNode.innerHTML = d.nome.replace(/Objetos/i, "<em>Objetos</em>");

  const root = document.getElementById("unidades");
  if (!root) return;

  function cardHTML(ap) {
    const disponivel = ap.status === "disponivel";
    const chips = (ap.chips || []).map((c) => '<span class="chip">' + c + "</span>").join("");
    const meta = disponivel && ap.modulos ? ap.modulos + " módulos" : "";
    return (
      '<div class="card__top">' +
        '<span class="card__status ' + (disponivel ? "card__status--ok" : "card__status--soon") + '">' +
          (disponivel ? "Disponível" : "Em breve") +
        "</span>" +
        (meta ? '<span class="card__meta">' + meta + "</span>" : "") +
      "</div>" +
      '<h3 class="card__title">' + ap.title + "</h3>" +
      '<p class="card__resumo">' + (ap.resumo || "") + "</p>" +
      '<div class="card__foot">' +
        '<div class="card__chips">' + chips + "</div>" +
        (disponivel ? '<span class="card__go">Abrir ' + ARROW + "</span>" : "") +
      "</div>"
    );
  }

  unidades.forEach((u) => {
    const todasEmBreve = (u.apostilas || []).every((a) => a.status !== "disponivel");

    const section = document.createElement("section");
    section.className = "unit" + (todasEmBreve ? " unit--soon" : "");

    const head = document.createElement("div");
    head.className = "unit__head";
    head.innerHTML =
      '<div class="unit__eyebrow">Unidade ' + u.num + (u.label ? " · " + u.label : "") + "</div>" +
      '<h2 class="unit__title">' + u.nome + "</h2>" +
      (u.resumo ? '<p class="unit__resumo">' + u.resumo + "</p>" : "");
    section.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "cards";
    (u.apostilas || []).forEach((ap) => {
      const disponivel = ap.status === "disponivel";
      let card;
      if (disponivel) {
        card = document.createElement("a");
        card.className = "card";
        card.href = "apostila.html?a=" + encodeURIComponent(ap.id);
      } else {
        card = document.createElement("div");
        card.className = "card card--soon";
        card.setAttribute("aria-disabled", "true");
      }
      card.innerHTML = cardHTML(ap);
      grid.appendChild(card);
    });
    section.appendChild(grid);
    root.appendChild(section);
  });
})();
