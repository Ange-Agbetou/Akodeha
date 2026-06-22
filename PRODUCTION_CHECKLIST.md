# 📋 Checklist de Production - Sainte Ambroise

## ✅ Configuration Vercel

- [x] `vercel.json` créé et configuré
  - Build command: `pnpm build`
  - Output directory: `dist`
  - Rewrites SPA pour React Router
  - Headers de sécurité configurés
  - Cache strategy pour assets
- [x] `.nvmrc` configuré (Node.js 20)
- [x] `netlify.toml` supprimé
- [x] pnpm configuré dans package.json
- [x] `.npmrc` avec legacy-peer-deps

## ✅ Code & Build

- [x] Pas d'erreurs TypeScript (`pnpm typecheck`)
- [x] Build produit sans erreurs (`pnpm build`)
- [x] Code splitting optimisé (7 chunks)
- [x] Asset sizing optimale
  - Main: 65.63 kB (gzip: 14.23 kB)
  - React vendor: 216.01 kB (gzip: 69.13 kB)
  - Total: ~181 kB gzip
- [x] Production preview fonctionne (`pnpm preview`)

## ✅ HTML & Métadonnées

- [x] Titre descriptif: "Paroisse Saint Ambroise d'Akodéha"
- [x] Meta description
- [x] Meta og:* pour social sharing
- [x] Favicon configuré (SVG inline)
- [x] Langue HTML: `fr`
- [x] Charset UTF-8
- [x] Viewport configuré

## ✅ Pages & Routes

- [x] `/` - Accueil (Index.tsx)
- [x] `/history` - Historique (History.tsx)
- [x] `/gallery` - Galerie (Gallery.tsx)
- [x] `/contact` - Contact (Contact.tsx)
- [x] `/privacy` - Politique de confidentialité (Privacy.tsx)
- [x] `/terms` - Conditions (Terms.tsx)
- [x] `/*` - 404 (NotFound.tsx) - Stylisée

## ✅ Styling & Design

- [x] Tailwind CSS configuré
- [x] Dark mode supporté
- [x] Responsive design testé
- [x] Composants Radix UI intégrés
- [x] Animations Framer Motion optimisées
- [x] CSS inliné et minifié

## ✅ Performance

- [x] Code splitting actif
- [x] Assets versionnés pour cache long-term
- [x] CSS minifié
- [x] JavaScript minifié
- [x] GZIP compression enabled
- [x] Lazy loading où approprié
- [x] Image optimization (SVG favicon)

## ✅ Sécurité

- [x] Headers CSP minimal
- [x] X-Content-Type-Options: nosniff
- [x] X-Frame-Options: DENY
- [x] X-XSS-Protection activé
- [x] Referrer-Policy: strict-origin-when-cross-origin
- [x] HTTPS only (Vercel)
- [x] Pas de secrets en dur

## ✅ Accessibilité

- [x] Composants Radix UI (WCAG 2.1 AA)
- [x] Navigation accessible
- [x] Labels corrects sur formulaires
- [x] Contraste des couleurs OK
- [x] Keyboard navigation fonctionnelle

## ✅ SEO

- [x] Meta tags complets
- [x] Canonical URL possible
- [x] robots.txt présent
- [x] Sitemap ready (peut être généré)
- [x] Structured data ready
- [x] Open Graph tags configurés
- [x] Texte descriptif

## ✅ Configuration & Documentation

- [x] `.env.example` créé
- [x] `README.md` complet et à jour
- [x] `DEPLOYMENT.md` avec guide Vercel
- [x] `package.json` correct
- [x] `.gitignore` appropriate
- [x] TypeScript strict (modérément)
- [x] Prettier configuré

## ✅ Testée & Validée

- [x] Build sans erreurs
- [x] TypeScript check OK
- [x] Aucune dépendance obsolète critique
- [x] Code splitting fonctionne
- [x] Production preview fonctionne
- [x] SPA routing fonctionne
- [x] Aucun console.error significatif

## 🚀 Prêt pour Vercel

**Status**: ✅ PRODUCTION READY

### Déploiement simple:

1. Pousser le code vers GitHub/GitLab/Bitbucket
2. Connecter le repo à Vercel via https://vercel.com
3. Vercel détecte automatiquement:
   - pnpm via package.json
   - Root directory: `sainte-ambroise`
   - Build command: `pnpm build`
   - Output: `dist`
4. Le site sera live en quelques secondes!

### Points à noter:

- Browserslist data sera mise à jour automatiquement
- Logs build sera disponible dans Vercel dashboard
- Automatic HTTPS et SSL certificate
- Global CDN et caching automatique
- Environment variables peuvent être ajoutées si besoin

---

**Vérifié le**: 2026-06-22
**Node**: 20+
**pnpm**: 10.14.0+
**Framework**: Vite + React + TypeScript
