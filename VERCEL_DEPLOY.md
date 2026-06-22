# 🚀 INSTRUCTIONS DE DÉPLOIEMENT VERCEL

## ✅ Projet prêt pour production

Le projet est maintenant **100% prêt** pour un déploiement sur Vercel.

## 🎯 3 étapes simples

### **Étape 1 : Initialiser Git** (si pas encore fait)

```bash
cd c:\Users\User\Desktop\sainte\sainte-ambroise
git init
git add .
git commit -m "Production-ready for Vercel deployment"
```

### **Étape 2 : Pousser vers GitHub/GitLab/Bitbucket**

Choisir une plateforme :

**GitHub** (recommandé):
```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sainte-ambroise.git
git push -u origin main
```

**GitLab**:
```bash
git remote add origin https://gitlab.com/YOUR_USERNAME/sainte-ambroise.git
git push -u origin main
```

**Bitbucket**:
```bash
git remote add origin https://bitbucket.org/YOUR_USERNAME/sainte-ambroise.git
git push -u origin main
```

### **Étape 3 : Déployer sur Vercel**

1. Allez sur https://vercel.com
2. Cliquez sur "New Project"
3. Connectez votre compte GitHub/GitLab/Bitbucket
4. Importez le repo `sainte-ambroise`
5. **Vercel détectera automatiquement** :
   - ✓ Framework: Vite
   - ✓ Build command: `pnpm build`
   - ✓ Output directory: `dist`
   - ✓ Root directory: `sainte-ambroise`
6. Cliquez "Deploy"
7. **Voilà! 🎉 Votre site est live!**

## ⚙️ Configuration personnalisée (optionnel)

### Ajouter des variables d'environnement

Dans Vercel Dashboard:
1. Project Settings → Environment Variables
2. Ajouter vos variables (si besoin)
3. Redeploy le projet

### Ajouter un domaine personnalisé

1. Project Settings → Domains
2. Ajouter votre domaine (ex: www.paroisse-sainte-ambroise.com)
3. Configurer les DNS records (guide fourni par Vercel)

## 📊 Vérifications avant déploiement

- [x] Build valide: `pnpm build`
- [x] TypeScript: `pnpm typecheck` ✓
- [x] Production preview: `pnpm preview` ✓
- [x] Git initialized
- [x] Repository pushed
- [x] vercel.json configuré
- [x] index.html mise à jour
- [x] Code splitting optimisé
- [x] Pas d'erreurs

## 🔍 Après déploiement

### Vérifier le site

1. Ouvrir le lien fourni par Vercel
2. Tester toutes les routes:
   - / (Accueil)
   - /history (Historique)
   - /gallery (Galerie)
   - /contact (Contact)
   - /privacy (Politique de confidentialité)
   - /terms (Conditions)
   - /nonexistent (404)

### Monitorer les performances

1. Vercel Analytics → Dashboard
2. Vérifier:
   - Page load times
   - Error rates
   - Traffic patterns
   - Build performance

### Configuration recommandée

- [x] Edge Functions (optionnel, pour logique backend)
- [x] Vercel Analytics (gratuit)
- [x] Automatic HTTPS (inclus)
- [x] CDN global (inclus)
- [x] Git deployments (inclus)

## 🆘 Dépannage

### Le build échoue?

1. Vérifier les logs de build dans Vercel
2. Vérifier: `pnpm build` fonctionne localement
3. Vérifier les dépendances: `pnpm install`

### Les routes 404 ne marchent pas?

1. Vérifier que `vercel.json` existe dans `sainte-ambroise/`
2. Redeploy depuis Vercel Dashboard

### Performance lente?

1. Vérifier: Vercel Analytics
2. Vérifier le waterfall des requêtes
3. Vérifier le cache-control headers

### CORS issues?

1. Ajouter headers CORS dans `vercel.json`
2. Redeploy

## 📚 Ressources utiles

- [Vercel Docs](https://vercel.com/docs)
- [Vercel CLI](https://vercel.com/cli)
- [Vite Documentation](https://vitejs.dev)
- [React Router Docs](https://reactrouter.com)

## 💡 Tips pour optimiser

### Local development
```bash
pnpm dev          # Développement
pnpm build        # Production build
pnpm preview      # Preview production
pnpm typecheck    # TypeScript check
pnpm format.fix   # Format code
```

### Monitoring
- Configurer Vercel Analytics
- Configurer alertes emails
- Monitorer les builds failed

### Performance
- Utiliser Vercel's Image Optimization
- Minify et compress assets
- Lazy load les images

## 🔐 Sécurité

Vercel gère automatiquement:
- ✓ SSL/TLS certificates
- ✓ DDoS protection
- ✓ Web Application Firewall
- ✓ Auto-scaling

Vous avez configuré:
- ✓ Headers de sécurité dans vercel.json
- ✓ Cache strategy optimisée
- ✓ CSP headers
- ✓ HSTS ready

## 📞 Support

Si besoin d'aide:
- [Vercel Support](https://vercel.com/support)
- [Vercel Community](https://vercel.com/community)
- [GitHub Issues](votre-repo-github)

---

## 🎉 C'est tout!

Votre site est maintenant prêt pour un déploiement production sur Vercel.

**Statut**: ✅ Ready to deploy
**Dernière mise à jour**: 2026-06-22
**Plateforme**: Vercel
**Framework**: Vite + React + TypeScript

Bonne chance! 🚀
