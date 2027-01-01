(() => {
  const niveau3 = {
    Réaliser: "Faire évoluer des applications et intégrer des solutions",
    Conduire: "Participer à la conception et à la mise en œuvre d’un projet de SI",
    Collaborer: "Accompagner le management de projets informatiques"
  };
  const competences = Object.entries(C);

  const cellule = (nom, annee, description, couleur) => {
    const miseEnAvant = annee === "BUT 3" && Boolean(description);
    const contenu = description
      ? `<b>${annee}</b><br>${esc(description)}`
      : "";

    return `<td data-k="${esc(nom)}" style="--c:${couleur}"${miseEnAvant ? ' class="n3"' : ""}>${contenu}</td>`;
  };

  $("#grille").innerHTML = `
    <table>
      <caption class="sr-only">Repères de progression des compétences du BUT Informatique</caption>
      <thead>
        <tr>${competences.map(([nom, [couleur]]) => `
          <th scope="col" style="--c:${couleur}" data-k="${esc(nom)}">
            <button type="button" aria-pressed="false" aria-label="Mettre en avant ${esc(nom)}">${esc(nom)}</button>
          </th>
        `).join("")}</tr>
      </thead>
      <tbody>
        ${["BUT 1", "BUT 2", "BUT 3"].map((annee, index) => `
          <tr>${competences.map(([nom, [couleur, but1, but2]]) => {
            const description = index === 2 ? niveau3[nom] : [but1, but2][index];
            return cellule(nom, annee, description, couleur);
          }).join("")}</tr>
        `).join("")}
      </tbody>
    </table>
  `;

  $("#apropos").innerHTML = A_PROPOS
    .map(texte => `<p>${esc(texte)}</p>`)
    .join("");

  $("#badges").innerHTML = BADGES.map((badge, index) => `
    <article class="item badge reveal">
      <p class="num">0${index + 1} · ${esc(badge.date)}</p>
      <h3>${esc(badge.titre)}</h3>
      <p class="mute">${esc(badge.organisme)}${badge.detail ? ` · ${esc(badge.detail)}` : ""}</p>
    </article>
  `).join("");

  $("#experiences").innerHTML = EXPERIENCES.map(experience => `
    <article class="item experience reveal">
      <p class="num">${esc(experience.periode)} · ${esc(experience.type)}</p>
      <h3>${esc(experience.titre)} <em>${esc(experience.organisme)}</em></h3>
      <p class="experience-meta">${esc(experience.contrat || experience.type)}${experience.lieu ? ` · ${esc(experience.lieu)}` : ""}</p>
      <p>${esc(experience.resume)}</p>
      ${experience.details ? `<p class="mute">${esc(experience.details)}</p>` : ""}
      <div class="chips">${experience.tags.map(tag => `<span class="chip">${esc(tag)}</span>`).join("")}</div>
    </article>
  `).join("");

  const projetsOrdonnes = [...PROJETS].sort((a, b) =>
    Number(a.type.includes("Projet personnel")) - Number(b.type.includes("Projet personnel"))
  );
  $("#cartes").innerHTML = projetsOrdonnes.map((projet, index) => `
    <article class="item carte reveal" data-category="${projet.type.toLowerCase().includes("personnel") ? "personnel" : "collectif"}">
      ${projet.images && projet.images.length ? `
        <div class="project-images" style="--image-count:${projet.images.length}">
          ${projet.images.map(image => `
            <img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy">
          `).join("")}
        </div>
      ` : ""}
      <p class="num">${String(index + 1).padStart(2, "0")} / ${esc(projet.type)} · ${esc(projet.meta)}</p>
      <h3>${esc(projet.titre)} <em>${esc(projet.accent)}</em></h3>
      <p>${esc(projet.resume)}</p>
      ${projet.role ? `<p class="mute">${esc(projet.role)}</p>` : ""}
      <div class="chips">${projet.tags.map(tag => `<span class="chip">${esc(tag)}</span>`).join("")}</div>
      ${projet.liens.map(item => lien(item.url, item.label)).join("")}
    </article>
  `).join("");

  $("#project-filters").innerHTML = [
    ["all", "Tous les projets"],
    ["personnel", "Personnel"],
    ["collectif", "Universitaire & collectif"]
  ].map(([filter, label], index) => `
    <button class="filter-button" type="button" data-filter="${filter}" aria-pressed="${index === 0}">
      ${label}
    </button>
  `).join("");

  const projectFilters = [...document.querySelectorAll(".filter-button")];
  projectFilters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    projectFilters.forEach(filterButton => filterButton.setAttribute("aria-pressed", String(filterButton === button)));
    document.querySelectorAll(".carte").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));

  $("#rugby-parcours").innerHTML = RUGBY.map(etape => `
    <article class="item rugby-step reveal${etape.racinesCatalanes ? " rugby-step-catalan" : ""}">
      <p class="num">${esc(etape.periode)} · ${esc(etape.format)}</p>
      <h3>${esc(etape.club)}</h3>
      <p>${esc(etape.detail)}</p>
      ${etape.racinesCatalanes ? '<span class="territory-tag">PAYS CATALAN</span>' : ""}
    </article>
  `).join("");

  $("#outils").innerHTML = Object.entries(OUTILS).map(([categorie, outils], index) => `
    <article class="item">
      <p class="num">0${index + 1}</p>
      <h3>${esc(categorie)}</h3>
      <p class="mute">${outils.map(esc).join(" · ")}</p>
    </article>
  `).join("");

  $("#contacts").innerHTML = [
    ["E-mail", CONTACT.email, `mailto:${CONTACT.email}`],
    ["LinkedIn", CONTACT.linkedinLabel, CONTACT.linkedin],
    ["GitHub", CONTACT.githubLabel, CONTACT.github]
  ].map(([label, text, url]) => `
    <a class="item contactc" href="${esc(url)}"><b>${esc(label)}</b>${esc(text)}</a>
  `).join("");

  document.querySelectorAll(
    "section > .section-heading, .formation-card, .about-aside, .about-copy > p, .interest-card, .contact-banner"
  ).forEach(element => element.classList.add("reveal"));

  const boutons = [...document.querySelectorAll("#grille th button")];
  boutons.forEach(button => button.addEventListener("click", () => {
    const competence = button.closest("th").dataset.k;
    const deselection = button.getAttribute("aria-pressed") === "true";

    boutons.forEach(element => {
      element.setAttribute("aria-pressed", String(!deselection && element === button));
    });

    document.querySelectorAll("#grille [data-k]").forEach(element => {
      element.classList.toggle("dim", !deselection && element.dataset.k !== competence);
    });
  }));

  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !motionReduced) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const progress = $(".match-progress span");
  let progressFrame = false;
  window.addEventListener("scroll", () => {
    if (progressFrame) return;
    progressFrame = true;
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
      progressFrame = false;
    });
  }, { passive: true });
})();
