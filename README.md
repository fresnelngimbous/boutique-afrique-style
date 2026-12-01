# Boutique Afrique Style

Site vitrine d'une boutique de mode africaine, construit en équipe avec **HTML, CSS et JavaScript** dans le cadre du TP *Travailler en équipe avec Git et GitHub* (Labo Academy).

🔗 **Site en ligne** : https://fresnelngimbous.github.io/boutique-afrique-style/

![Capture d'écran de la page d'accueil](docs/capture-accueil.png)

## Fonctionnalités

- **Accueil** : bandeau de présentation et bouton vers le catalogue
- **Catalogue** : grille de 6 produits (image, nom, prix) et bouton « Ajouter au panier » avec compteur
- **Contact** : formulaire (nom, email, message) avec validation JavaScript
- **Charte graphique** : palette indigo / ocre / hibiscus, menu et pied de page communs, site adapté au mobile

## Structure du projet

```
boutique-afrique-style/
├── index.html
├── catalogue.html
├── contact.html
├── css/
│   ├── style.css        # charte graphique globale
│   ├── accueil.css
│   ├── catalogue.css
│   └── contact.css
├── js/
│   ├── catalogue.js
│   └── contact.js
└── README.md
```

## Lancer le site en local

```bash
git clone https://github.com/fresnelngimbous/boutique-afrique-style.git
cd boutique-afrique-style
```

Puis ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.

## Équipe

| Membre | Rôle | Fichiers | GitHub |
|---|---|---|---|
| A | Mainteneur + page d'accueil | `index.html`, `css/accueil.css` | [@fresnelngimbous](https://github.com/fresnelngimbous) |
| B | Page catalogue | `catalogue.html`, `css/catalogue.css`, `js/catalogue.js` | @`<pseudo>` |
| C | Page contact | `contact.html`, `css/contact.css`, `js/contact.js` | @`<pseudo>` |
| D | Design global + README | `css/style.css`, `README.md` | @`<pseudo>` |

## Organisation du travail

- **Workflow** : GitHub Flow. Personne ne travaille directement sur `main`, chaque tâche passe par une branche et une Pull Request relue par un coéquipier.
- **Branches** : `feature/...`, `fix/...`, `style/...`, `docs/...`
- **Commits** : convention *Conventional Commits* (`feat:`, `fix:`, `style:`, `docs:`)
- **Suivi** : Issues et tableau de projet GitHub (À faire, En cours, Terminé)

## Retour d'expérience

### Qu'est-ce qui a bien fonctionné dans notre collaboration ?

_À compléter par l'équipe._

### Quel problème avons-nous rencontré ?

_À compléter par l'équipe (conflit, oubli, mauvaise communication)._

### Que ferions-nous différemment la prochaine fois ?

_À compléter par l'équipe._
