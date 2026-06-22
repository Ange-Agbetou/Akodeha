# 🕌 Paroisse Saint Ambroise d'Akodéha - Site Web

Site web moderne et performant pour la Paroisse Saint Ambroise d'Akodéha au Bénin.

## 🎯 Caractéristiques

- **Moderne**: React 18, TypeScript, Vite
- **Performant**: Code splitting optimisé, assets en cache long-term
- **Responsive**: Tailwind CSS, design mobile-first
- **Sécurisé**: Headers de sécurité, HTTPS, CSP
- **Accessible**: Composants Radix UI, navigation accessible
- **Multilingue Ready**: Structure prête pour i18n
- **Thème** : Mode clair/sombre avec `next-themes`

## 📋 Pages

- **Accueil** (`/`) - Informations principales, actualités, événements
- **Historique** (`/history`) - Histoire de la paroisse et de Saint Ambroise
- **Galerie** (`/gallery`) - Galerie d'images avec lightbox
- **Contact** (`/contact`) - Formulaire de contact
- **Politique de Confidentialité** (`/privacy`)
- **Conditions d'Utilisation** (`/terms`)
- **404** - Page d'erreur personnalisée

## 🚀 Démarrage rapide

### Prérequis
- Node.js 20+ (voir `.nvmrc`)
- pnpm 10.14.0+

### Installation

```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev

# Ouvrir http://localhost:8080
```

## 🏗️ Développement

```bash
# Vérifier les types TypeScript
pnpm typecheck

# Build pour la production
pnpm build

# Preview du build
pnpm preview

# Formater le code
pnpm format.fix

# Tests (si disponibles)
pnpm test
```

## 📦 Structure du projet

```
client/
├── pages/              # Pages React Router
├── components/         # Composants réutilisables
│   └── ui/            # Composants Radix UI
├── lib/               # Utilitaires et API
├── hooks/             # Custom React hooks
├── types/             # Définitions TypeScript
├── global.css         # Styles globaux
└── App.tsx            # Point d'entrée

shared/
├── api.ts             # Types partagés

public/
├── favicon.ico        # Favicon
├── robots.txt         # SEO robots
└── uploads/           # Images uploadées

dist/                  # Build output (généré)
```

## 🎨 Design & Styling

- **Tailwind CSS** 3.4: Utility-first CSS
- **Tailwind Animate**: Animations prédéfinies
- **Radix UI**: Composants accessibles et unstyled
- **Framer Motion**: Animations React avancées
- **Dark Mode**: Support complet avec `next-themes`

### Couleurs personnalisées

```css
--liturgy-navy: #1e293b      /* Bleu marine liturgique */
--liturgy-gold: #d4af37      /* Or liturgique */
--liturgy-cream: #f5f3ed     /* Crème */
```

## 🔄 API & Données

### Architecture

L'API est actuellement **statique** (fichiers en mémoire). Les données sont définies dans `client/lib/staticData.ts`.

Pour un vrai backend:
- Remplacer les appels dans `client/lib/api.ts`
- Ajouter variables d'environnement (`.env.local`)
- Gérer l'authentification si nécessaire

### Types d'API

- `publicApi.getSettings()` - Configuration du site
- `publicApi.getNews()` - Actualités
- `publicApi.getEvents()` - Événements
- `publicApi.getGallery()` - Galerie
- `publicApi.sendMessage()` - Formulaire de contact
- `publicApi.trackVisit()` - Suivi des visites

## 🔐 Sécurité

### Déploiement Vercel

Le projet est configuré pour **Vercel** avec:

- ✓ `vercel.json` avec configuration optimale
- ✓ Rewrites SPA (React Router)
- ✓ Headers de sécurité
- ✓ Cache long-term pour assets
- ✓ `.nvmrc` pour Node.js 20

Pour déployer: Voir [DEPLOYMENT.md](./DEPLOYMENT.md)

### Headers de sécurité

```json
{
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin"
}
```

## 📊 Performance

### Build Metrics

```
dist/index.html                             1.53 kB (gzip: 0.65 kB)
dist/assets/index-*.css                   73.98 kB (gzip: 12.51 kB)
dist/assets/index-*.js                    65.63 kB (gzip: 14.23 kB)
dist/assets/vendor-animation-*.js        117.71 kB (gzip: 38.73 kB)
dist/assets/vendor-common-*.js           159.06 kB (gzip: 47.65 kB)
dist/assets/vendor-react-*.js            216.01 kB (gzip: 69.13 kB)
───────────────────────────────────────────────────────────────
Total JS gzip                              ~181 kB
```

### Optimisations

- ✓ Code splitting par chunk
- ✓ Assets versionnés (long-term cache)
- ✓ CSS inliné et minifié
- ✓ JavaScript minifié
- ✓ GZIP compression

## 🌍 Localisation

Actuellement en **français**. Prêt pour intégration i18n:

1. Installer `next-intl` ou `react-i18next`
2. Créer fichiers de traduction
3. Mettre à jour les routes React Router

## 📝 Licence

À définir

## 👥 Contributeurs

- Développé pour la Paroisse Saint Ambroise d'Akodéha

## 📞 Support

Pour des questions ou des problèmes:
- 📧 Email: contact@paroisse.com
- 📍 Adresse: Akodéha, Bénin
- 📱 Téléphone: +229 00 00 00 00

---

**Status**: ✅ Production Ready
**Plateforme**: Vercel
**Dernière mise à jour**: 2026-06-22
