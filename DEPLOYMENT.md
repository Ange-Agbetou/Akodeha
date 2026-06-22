# Guide de Déploiement sur Vercel

## 🚀 Préparation avant déploiement

### 1. Configuration Vercel (✓ Déjà fait)
- **vercel.json** est configuré avec :
  - Build command: `pnpm build`
  - Output directory: `dist`
  - Rewrites SPA pour React Router
  - Headers de sécurité (cache, CSP, etc.)

### 2. Structure du projet
```
sainte-ambroise/
├── client/                 # Code React (SPA)
├── dist/                   # Build output (généré lors du build)
├── public/                 # Fichiers statiques
├── shared/                 # Code partagé
├── vercel.json             # Configuration Vercel ✓
├── vite.config.ts          # Configuration Vite optimisée ✓
├── index.html              # HTML principal avec métadonnées ✓
├── .env.example            # Variables d'environnement ✓
└── package.json            # pnpm package manager ✓
```

## 📋 Prérequis pour Vercel

1. **Node.js**: 18+ (Vercel utilise Node.js 18 par défaut)
2. **pnpm**: 10.14.0+ (spécifié dans package.json)
3. **Build**: Sans erreurs TypeScript
4. **Dépendances**: À jour et compatibles

## 🔄 Processus de déploiement

### Via Git (Recommandé)

1. **Initialiser le repo Git** (si nécessaire)
   ```bash
   git init
   git add .
   git commit -m "Initial commit - ready for Vercel"
   ```

2. **Pousser vers GitHub/GitLab/Bitbucket**
   ```bash
   git push origin main
   ```

3. **Connecter à Vercel**
   - Allez sur https://vercel.com
   - Connectez votre repo Git
   - Sélectionnez `sainte-ambroise` comme root directory
   - Vercel détectera automatiquement pnpm via `package.json`

### Variables d'environnement

1. Copier `.env.example` à `.env.local` localement (si besoin)
2. Dans Vercel Dashboard:
   - Settings → Environment Variables
   - Ajouter les variables nécessaires (si besoin)

## 🔐 Sécurité

### Headers configurés dans vercel.json
- ✓ Cache-Control pour les assets (1 an)
- ✓ X-Content-Type-Options: nosniff
- ✓ X-Frame-Options: DENY
- ✓ X-XSS-Protection
- ✓ Referrer-Policy

## 📊 Performance

### Build metrics
- **Total gzip**: ~181 kB (acceptable)
- **Chunks optimisés**: 7 fichiers
- **Code splitting**: Oui (vendor séparé)
- **CSS inliné**: ~12.5 kB gzip
- **Cache strategy**: Assets immutables pendant 1 an

### Pages optimisées
- ✓ Index (Accueil)
- ✓ History (Historique)
- ✓ Gallery (Galerie)
- ✓ Contact (Formulaire)
- ✓ Privacy (Politique de confidentialité)
- ✓ Terms (Conditions d'utilisation)
- ✓ NotFound (Page 404 stylisée)

## 🧪 Tests avant déploiement

```bash
# Test de build
pnpm build

# Vérifier les types TypeScript
pnpm typecheck

# Preview du build
pnpm preview
```

## ✅ Checklist pré-déploiement

- [x] Pas d'erreurs TypeScript
- [x] Build réussi
- [x] Code splitting optimisé
- [x] vercel.json configuré
- [x] index.html avec métadonnées
- [x] Page 404 stylisée
- [x] Headers de sécurité
- [x] Redirects SPA
- [x] Favicon présent
- [x] .env.example disponible

## 🚨 Dépannage

### Build échoue sur Vercel
1. Vérifier les logs de build
2. Vérifier que pnpm est utilisé (node_modules peut être problématique)
3. Vérifier les variables d'environnement requises

### Pages statiques ne se chargent pas
1. Vérifier la configuration des rewrites dans vercel.json
2. Vérifier que dist/ est généré correctement
3. Vérifier les headers de cache

### Performance lente
1. Utiliser Vercel Analytics
2. Vérifier le waterfall des assets
3. Vérifier le code splitting

## 📚 Ressources

- [Vercel Docs](https://vercel.com/docs)
- [Vite Docs](https://vitejs.dev/)
- [React Router Docs](https://reactrouter.com/)

## 🔗 Domaines personnalisés

1. Dans Vercel Project Settings → Domains
2. Ajouter votre domaine personnalisé
3. Configurer les DNS records (guide fourni par Vercel)

---

**Status**: ✅ Prêt pour déploiement sur Vercel
**Dernière mise à jour**: 2026-06-22
