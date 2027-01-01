(() => {
  const descriptions = {
    Réaliser: [
      [
        "Choisir et mettre en place une architecture adaptée",
        "Faire évoluer une application existante",
        "Intégrer une solution dans son environnement de production"
      ],
      [
        ["CE1.01", "en respectant les besoins décrits par le client"],
        ["CE1.03", "en appliquant les principes algorithmiques"],
        ["CE1.04", "en veillant à la qualité du code et à sa documentation"],
        ["CE1.06", "en choisissant les ressources techniques appropriées"]
      ]
    ],
    Conduire: [
      [
        "Mesurer les impacts économiques, sociétaux et technologiques d’un projet informatique",
        "Intégrer un projet informatique dans le système d’information d’une organisation",
        "Adapter un système d’information"
      ],
      [
        ["CE5.01", "en communiquant efficacement avec les différents acteurs d’un projet"],
        ["CE5.02", "en respectant les règles juridiques et les normes en vigueur"],
        ["CE5.03", "en sensibilisant à une gestion éthique, responsable, durable et interculturelle"],
        ["CE5.04", "en adoptant une démarche proactive, créative et critique"]
      ]
    ],
    Collaborer: [
      [
        "Organiser et partager une veille numérique",
        "Identifier les enjeux de l’économie de l’innovation numérique",
        "Guider la conduite du changement informatique dans une organisation",
        "Accompagner le management de projet informatique"
      ],
      [
        ["CE6.01", "en inscrivant sa démarche au sein d’une équipe pluridisciplinaire"],
        ["CE6.02", "en accompagnant la mise en œuvre des évolutions informatiques"],
        ["CE6.03", "en veillant au respect des contraintes juridiques"],
        ["CE6.04", "en développant une communication efficace et collaborative"]
      ]
    ]
  };
  const competences = ["Réaliser", "Conduire", "Collaborer"];
  const statuts = ["En cours d'acquisition", "À documenter", "Acquis", "Non acquis"];

  function afficherStatut(preuve) {
    const classes = {
      "Acquis": "ok",
      "En cours d'acquisition": "enc",
      "À documenter": "todo",
      "Non acquis": "not"
    };

    return `<span class="pill ${classes[preuve.statut] || ""}">${esc(preuve.statut)}</span>`;
  }

  function afficherPreuve(nom, code, titre) {
    const cle = `${nom} ${code}`;
    const preuve = PREUVES[cle];
    if (!preuve) throw new Error(`Preuve manquante : ${cle}`);

    return `
      <article class="item preuve">
        <h4>${esc(code)} · ${esc(titre)}</h4>
        <p>${afficherStatut(preuve)}</p>
        <p><b>Activité :</b> ${esc(preuve.activite)}</p>
        <p><b>Analyse :</b> ${esc(preuve.argument)}</p>
        ${preuve.trace ? lien(preuve.trace, "Consulter une trace ↗") : ""}
      </article>
    `;
  }

  $("#comps").innerHTML = competences.map(nom => {
    const [apprentissages, composantes] = descriptions[nom];
    const ac = apprentissages
      .map((texte, index) => afficherPreuve(nom, `AC${index + 1}`, texte))
      .join("");
    const ce = composantes
      .map(([code, texte]) => afficherPreuve(nom, code, texte))
      .join("");

    return `
      <section class="competence-section" style="--c:${C[nom][0]}">
        <p class="num">COMPÉTENCE DE NIVEAU 3</p>
        <h2>${esc(nom)}</h2>
        <h3>Apprentissages critiques</h3>
        ${ac}
        <h3>Composantes essentielles</h3>
        ${ce}
      </section>
    `;
  }).join("");

  const evaluations = Object.values(PREUVES);
  $("#bilan").innerHTML = statuts.map(statut => `
    <div><b>${evaluations.filter(preuve => preuve.statut === statut).length}</b>${esc(statut)}</div>
  `).join("");
})();
