function $(selector) {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`Élément introuvable : ${selector}`);
  return element;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function lien(url, texte) {
  const adresse = String(url);
  if (!/^(https:\/\/|mailto:|\.{0,2}\/|#)/i.test(adresse) || adresse.startsWith("//")) {
    return "";
  }
  const externe = /^https:\/\//i.test(adresse);
  return `<a class="project-link" href="${esc(adresse)}"${externe ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(texte)}</a>`;
}
