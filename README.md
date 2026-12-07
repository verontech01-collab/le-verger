# LE VERGER — site officiel

Socle Next.js du site vitrine du restaurant LE VERGER à Ngaoundéré, Cameroun.

## Stack
- Next.js 15, React 19, TypeScript
- Supabase (Postgres, Auth, Storage) — connexion à configurer
- Vitest pour les tests
- Vercel — déploiement à configurer

## Installation
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Vérifications
```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Publication
Importer le dépôt GitHub dans Vercel, configurer les variables d'environnement puis déployer. Supabase sera connecté après validation du projet et de sa région.

## Informations
Téléphone et localisation repris des informations déjà communiquées. Les horaires, la carte et les prix doivent être validés par l'établissement. Les photos intégrées sont illustratives et devront être remplacées par des visuels autorisés.
