# Jour-J

Landing page romantique pour une plateforme de planification de mariage.

## Présentation

**Jour-J** aide les futurs mariés à organiser leur mariage avec une expérience douce, élégante et inspirante.

La page présente :

- une section hero avec appel à l’action ;
- une galerie de mariages filtrable ;
- un aperçu de l’annuaire des prestataires ;
- des outils de planification ;
- un témoignage client ;
- un formulaire de contact ;
- une navigation responsive pour mobile.

## Technologies utilisées

- HTML5 sémantique
- CSS3 responsive
- JavaScript vanilla
- GSAP et ScrollTrigger pour les animations
- Images libres de droits provenant d’Unsplash
- Google Fonts : Cormorant Garamond, DM Sans et Great Vibes

## Lancer le projet

Le projet est une SPA multipage vanilla : chaque grande rubrique est une vue distincte, pilotée par un routeur hash côté client, sans rechargement de page. Il suffit d'ouvrir `index.html` dans un navigateur.

Pour utiliser un serveur local :

```bash
python3 -m http.server 4173
```

Puis ouvrir [http://localhost:4173](http://localhost:4173).

## Structure

```text
jour-j/
├── index.html     # Structure de la page
├── styles.css     # Styles principaux et responsive
├── a11y.css       # États de focus accessibles
├── app.js         # Routeur SPA multipage, interactions et animations
├── .gitignore
└── README.md
```

## Accessibilité

Le projet prend en compte les bonnes pratiques suivantes :

- textes alternatifs pour les images ;
- labels visibles pour les champs du formulaire ;
- navigation clavier et états de focus visibles ;
- lien « Aller au contenu » ;
- prise en charge de `prefers-reduced-motion` ;
- mise en page adaptée aux écrans mobiles.
