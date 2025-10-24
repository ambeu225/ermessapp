# ERMESS Platform

ERMESS est une plateforme Web modulaire inspirée de WeChat, offrant messagerie temps réel, comptes officiels, mini‑programmes, paiements et analytics.

## Monorepo

Workspaces:
- `apps/server` — API Express + Prisma + Socket.IO
- `apps/web` — Frontend Next.js 14 + Tailwind
- `packages/ui` — Composants UI partagés

## Démarrage rapide

1. Installer les dépendances:

```bash
npm install
```

2. Configurer l'environnement:

```bash
cp .env.example .env
```

3. Initialiser la base SQLite et générer Prisma:

```bash
npm run -w @ermess/server prisma:generate
npm run -w @ermess/server prisma:migrate -- --name init
```

4. Lancer en développement (API sur 4000, web sur 3000):

```bash
npm run dev
```

## Palette & Design
- Vert Émeraude `#10B981`
- Gris Perle `#F9FAFB` → `#1F2937`
- Blanc `#FFFFFF`
- Accents dorés `#F59E0B`

Typographie: Inter.

## Scripts utiles
- `npm run dev` — lance API et Web en parallèle
- `npm run build` — build serveur et web
- `npm run start` — démarre les builds
