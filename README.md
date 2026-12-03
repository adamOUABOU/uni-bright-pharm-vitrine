[Voir la démo du site](https://adamouabou.github.io/uni-bright-pharm-vitrine/)




# Uni Bright Pharm — Site vitrine

Site vitrine réalisé dans le cadre de mon stage chez Uni Bright Pharm. Il présente l’entreprise et illustre la mise en page d’un catalogue de produits et d’une section de contact.

## Fonctionnalités

- Navigation entre Accueil, À propos, Contact et Produits sans rechargement de la page.
- Mise en page responsive adaptée aux ordinateurs et aux téléphones.
- Onglets interactifs dans la section À propos et animations au défilement.
- Catalogue de démonstration avec des noms, des prix et des notes illustratifs.
- Formulaire de contact de démonstration. Les messages ne sont pas transmis.

## Technologies

HTML5, CSS3 et JavaScript pour le site vitrine. React pour la variante du catalogue. Les photos proviennent d’Unsplash et sont incluses au format WebP.

## Lancer le site

Téléchargez ou clonez le dépôt, puis ouvrez `index.html` dans un navigateur. Les fichiers CSS, JavaScript et le dossier `images/` doivent se trouver au même niveau que `index.html`. Aucune installation n’est nécessaire.

## Catalogue React

Le fichier `catalogue.jsx` contient le composant réutilisable
`ProductCard`. Il affiche les huit fiches produits à partir des données
de `products.json`, qui contient les noms, images, prix et notes.

## Structure du projet

| Fichier ou dossier | Rôle |
| --- | --- |
| `index.html` | Structure et contenu du site |
| `style.css` | Mise en page, styles et adaptation mobile |
| `script.js` | Navigation, onglets et animations |
| `images/` | Photos du site |
| `catalogue.jsx` | Composant React et affichage des fiches produits |
| `products.json` | Données des huit produits |

**Auteur** — Adam Ouabou
