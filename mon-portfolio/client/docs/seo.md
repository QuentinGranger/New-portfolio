# SEO du portfolio

Le domaine canonique est `https://quentin-savigny.com`.

## Ce que produit le build

`npm run build` compile React puis lance automatiquement le pré-rendu et les contrôles SEO :

- 5 pages principales et 35 fiches de projet contiennent le contenu, les liens et les métadonnées dans leur HTML initial ;
- une page 404 est générée avec `noindex` ;
- les URL des projets sont `/portfolio/{id}` ; un clic normal dans la galerie conserve l'aperçu arcade, le lien « Fiche du projet » ouvre la page dédiée ;
- les filtres et paramètres de suivi sont regroupés sur l'URL canonique de la galerie, les anciens paramètres `?project=` sur la fiche correspondante ;
- le sitemap et robots.txt sont générés avec le bon domaine, sans paramètres ni dates de modification inventées ;
- chaque page possède un titre et une description propres, des balises de partage, une URL canonique et du JSON-LD ;
- les données structurées décrivent la personne, le site, les fils d'Ariane et les œuvres. Elles ne promettent pas de résultat enrichi.

Les métadonnées sont centralisées dans `src/seo/metadata.js`. Les projets restent dans `src/data/projects.js`. Ajouter une fiche au catalogue ajoute automatiquement son URL au pré-rendu et au sitemap au build suivant.

La carte de partage est `public/og/portfolio.png`, en 1200 × 630. Les icônes du manifeste sont à leurs dimensions réelles.

## Vérifier localement

```sh
npm run build
npm run check:seo
npm run preview
```

La prévisualisation du build est sur `http://127.0.0.1:3101`. Elle sert les pages statiques et renvoie une vraie réponse HTTP 404 pour une URL inconnue. Le serveur de développement sur le port 3100 utilise toujours le repli de routage de Create React App : sa réponse HTTP pour une URL inconnue ne représente pas le déploiement.

Le contrôle automatisé vérifie le HTML initial de toutes les pages, l'unicité des titres et descriptions, les liens explorables, le JSON-LD, les canoniques, le sitemap et l'image sociale. Le contenu est ensuite hydraté par React ; les états filtrés par query string sont montés côté client sur la page canonique.

## Mise en ligne

Le fichier `client/vercel.json` prévoit la racine de projet `mon-portfolio/client`, la commande `npm run build`, le dossier `build`, les URL propres sans `.html` et l'absence de réécriture générale vers l'accueil. La page `404.html` sert les erreurs. Sur un autre hébergeur, conserver ce comportement et éviter une règle qui renverrait `index.html` pour toutes les URL.

Aucun déploiement ni envoi à Google Search Console n'a été effectué. Après déploiement, vérifier les réponses HTTP des pages et soumettre `https://quentin-savigny.com/sitemap.xml` dans la propriété Search Console du domaine. L'indexation et le classement restent décidés par les moteurs.

Références : [SEO JavaScript, Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [CreativeWork, Schema.org](https://schema.org/CreativeWork), [routage Vercel](https://vercel.com/docs/routing/rewrites).
