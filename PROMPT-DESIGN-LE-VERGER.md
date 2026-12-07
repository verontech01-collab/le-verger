# PROMPT DE RÉALISATION — LE VERGER
## Refonte premium inspirée du concept FLARE, adaptée à un restaurant à Ngaoundéré

Tu es un directeur artistique digital et développeur front-end senior spécialisé dans les sites de restauration haut de gamme. Tu dois faire évoluer le site existant de **LE VERGER** en conservant ses fonctionnalités et sa base technique. Ne crée pas une nouvelle marque et ne réutilise aucun élément de l'identité FLARE.

### 1. Identité et vérité métier
- Marque : LE VERGER, restaurant à Ngaoundéré, Cameroun.
- Adresse : Centre commercial, centre-ville de Ngaoundéré, en face de la Maison Orange.
- Téléphone : +237 699 44 64 19.
- Promesse : « Le goût du partage, au cœur de Ngaoundéré. »
- Univers : accueil, convivialité, cuisine locale et internationale, grillades, événements et service traiteur.
- Ne jamais inventer de plats, de prix, de grammages, de températures, d'horaires, de statistiques, d'avis clients, de disponibilités ou de succursales. Si la carte n'est pas renseignée dans Supabase, afficher clairement « Carte en cours de validation ».
- Les photographies actuelles d'illustration doivent être signalées comme temporaires et remplacées par des photos authentiques du restaurant dès réception.

### 2. Direction artistique
Créer une expérience éditoriale végétale, chaleureuse et haut de gamme :
- Vert forêt #183D2B, vert profond #102C20, vert feuille #527A50.
- Sauge #A6B69A, crème #F6F1E7, blanc cassé #FFFCF6.
- Terracotta #BD704D en accent limité.
- Titres Playfair Display, textes DM Sans.
- Composition généreuse, grilles asymétriques, filets fins, numérotation discrète, grands titres serif, photographies immersives, espaces négatifs et détails inspirés du végétal.
- Ne pas employer l'esthétique burger/fast-food, le noir charbon, les flammes orange, le vocabulaire « grill queue », les quatre restaurants fictifs ou le panier de commande en dollars du site source.

### 3. Architecture de page
1. Navigation fixe ou sticky, logo typographique LE VERGER, ancres et CTA Réserver.
2. Hero plein écran : photographie immersive, voile vert profond, mot-symbole VERGER en filigrane, titre « Le goût du partage », CTA « Découvrir la carte » et « Réserver une table », repères géographiques.
3. Présentation éditoriale : « Plus qu'une table, un lieu de vie », texte authentique et bloc citation.
4. Carte : données lues depuis Supabase, images si disponibles, prix en FCFA, catégories et état vide explicite. Ne jamais créer de plats fictifs pour remplir la grille.
5. Galerie d'ambiance : compositions asymétriques et photos approuvées du lieu, de la cuisine et des moments de partage.
6. Services : restaurant, cuisine & grillades, événements & traiteur, sans prétendre à des services non confirmés.
7. Réservation : formulaire connecté à Supabase, états de chargement, succès et erreur, confirmation humaine de la disponibilité. Téléphone cliquable.
8. Contact : adresse réelle, téléphone et lien Google Maps.
9. Footer premium avec identité, coordonnées et navigation.

### 4. Traduction des animations de FLARE
Conserver la qualité du mouvement, pas les effets spécifiques au burger :
- Entrée du hero en cascade, masques de texte, reveal des sections à l'intersection, zoom photographique lent.
- Parallaxe très légère du mot-symbole filigrané.
- Hover des cartes avec déplacement vertical doux, variation d'image et filets animés.
- Transitions entre sections et soulignement de navigation.
- Éléments décoratifs végétaux subtils ou grain photographique très léger.
- Pas d'animation qui bloque le scroll, pas de loader long, pas de vidéo lourde imposée.
- Pas de scène 3D de burger : elle n'a pas de sens pour LE VERGER tant qu'un plat signature réel et photographié n'est pas confirmé. Prévoir une architecture permettant plus tard une animation scroll-scrubbed autour d'un vrai plat ou d'une composition culinaire, sans l'inventer.

### 5. Responsive, accessibilité et performance
- Mobile-first, sans débordement horizontal dès 320 px.
- Navigation accessible, cibles tactiles ≥44 px, focus visible, HTML sémantique, labels explicites.
- Respect strict de prefers-reduced-motion : toutes les informations restent visibles et les animations sont neutralisées.
- Images responsives, formats modernes, lazy loading hors hero, dimensions réservées pour éviter le CLS.
- Aucun autoplay audio, aucune animation bloquante, fallback image si vidéo ou WebGL indisponible.
- Bon contraste et navigation clavier.

### 6. Contraintes techniques du projet
- Travailler dans le dépôt existant, ne pas remplacer Next.js par un index.html autonome.
- Stack existante : Next.js 15, React 19, TypeScript, Supabase SSR/JS, Vitest, Lucide.
- Réutiliser le composant Reveal, ReservationForm, restaurantProfile et la connexion Supabase existants.
- Préserver les tables et champs Supabase déjà utilisés : menu_items et reservations.
- Ne pas afficher de secrets ni modifier .env.local.
- Garder le rendu de la carte dynamique et ses états vides.
- Éviter les dépendances payantes et les services externes obligatoires.

### 7. Méthode obligatoire
1. Inspecter le dépôt et ses règles AGENTS.md avant modification.
2. Faire un état des lieux et identifier les composants réutilisables.
3. Ajouter/adapter les tests avant toute modification de comportement.
4. Implémenter la direction artistique dans les fichiers existants.
5. Exécuter npm test, npm run typecheck, npm run lint et npm run build.
6. Corriger toutes les erreurs.
7. Démarrer le site, vérifier le rendu desktop et mobile, les ancres, la réservation, l'affichage Supabase et la console navigateur.
8. Ne jamais prétendre qu'une fonctionnalité ou un déploiement est opérationnel sans l'avoir vérifié.

### 8. Critère de réussite
Le site doit évoquer un établissement accueillant, élégant et vivant, ancré à Ngaoundéré. Il doit être immédiatement identifiable comme LE VERGER, offrir un parcours clair de découverte vers la réservation et rester fidèle aux informations réellement confirmées par le restaurant.
