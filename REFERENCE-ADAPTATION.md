# Adaptation du ZIP au site LE VERGER

## Où se trouve la source
Le ZIP a été extrait dans `reference/waffle-bar-scroll-built-waffle/`. Son `index.html` est conservé comme référence de conception. Il n'est pas le point d'entrée du site Next.js et ne doit pas être ouvert directement pour visualiser LE VERGER.

## Intégration réelle dans Next.js
Le site est rendu par `src/app/page.tsx`. L'expérience d'accueil adaptée est le composant React `src/app/scroll-story.tsx`, stylé dans `src/app/globals.css`.

Les principes du modèle repris dans le composant :
- scène immersive sticky pendant un long défilement ;
- six étapes éditoriales et navigation latérale ;
- progression douce pilotée par requestAnimationFrame ;
- ticket récapitulatif qui se remplit avec la progression ;
- transitions d'images, adaptation mobile et prise en charge de prefers-reduced-motion.

## Adaptation au restaurant
Les étapes sont : bienvenue, cuisine locale, grillades, moments partagés, événements et réservation. Les liens dirigent vers les sections réelles du site LE VERGER. La carte Supabase et le formulaire de réservation existants restent dans la page principale.

Les images de la scène sont des visuels d'ambiance locaux dans `public/images/`, téléchargés depuis Unsplash pour ne pas dépendre du chargement des images distantes au premier affichage. Ce ne sont pas des photos authentifiées du restaurant : il faudra les remplacer par les photographies validées par LE VERGER.

## Éléments du ZIP non réutilisés
Le modèle d'origine présente une marque fictive de bar à gaufres, des prix en euros, une commande de gaufres, un panier et une vidéo de préparation de gaufres. Ces contenus ne conviennent pas à LE VERGER et n'ont pas été injectés dans le site. La source reste disponible dans `reference/` pour consultation.

## Vérifications
- 10 tests automatisés réussis.
- TypeScript validé.
- ESLint validé.
- Build Next.js de production réussi.
- Page Next.js contrôlée dans Firefox sur `http://127.0.0.1:3003/` : réponse HTTP 200 et visuels chargés.
