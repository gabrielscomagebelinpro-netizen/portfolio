# Portfolio de Gabriel Scoma-Gébelin

Portfolio statique en français centré sur le BUT Informatique, parcours IAMSI, à l’IUT de Montpellier-Sète : formation, projets, compétences et expériences professionnelles. Le profil présente aussi, de façon secondaire, les engagements sportifs et les centres d’intérêt, ainsi qu’une page dédiée au portfolio d’apprentissage IAMSI.

## Structure

- `index.html` redirige vers le portfolio.
- `portfolio/index.html` contient la page d’accueil.
- `portfolio/portfolio-apprentissage.html` présente les apprentissages critiques et leurs preuves.
- `portfolio/contenu.js` centralise les textes, projets, expériences, outils et traces.
- `portfolio/commun.js` regroupe les fonctions de rendu partagées.
- `portfolio/style.css` contient le thème et les règles responsive.
- `CSS/` conserve les images du portfolio historique et les illustrations des projets.
- `.github/workflows/deploy-pages.yml` publie le site sur GitHub Pages à chaque push sur `main`.

## Mise en ligne sur GitHub Pages

Créer le dépôt `gabrielscomagebelinpro-netizen/portfolio`, puis ouvrir ses paramètres **Pages** et sélectionner **GitHub Actions** comme source de déploiement. Après avoir poussé les fichiers sur `main`, suivre l’exécution du workflow **Deploy portfolio to GitHub Pages** dans l’onglet **Actions**. L’adresse attendue est `https://gabrielscomagebelinpro-netizen.github.io/portfolio/`.

## Tester en local

Depuis la racine du dépôt :

```sh
python3 -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000/`. Pour tester directement la page d’apprentissage, ouvrir `http://localhost:8000/portfolio/portfolio-apprentissage.html`.

Le site ne nécessite ni installation de dépendances ni étape de compilation. La mise en ligne GitHub Pages doit publier la racine du dépôt.
