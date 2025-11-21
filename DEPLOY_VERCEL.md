# 🚀 Déploiement Vercel - Guide Rapide

## ✅ Votre projet est prêt !

Le build fonctionne correctement. Voici comment déployer :

## Option 1 : Via l'Interface Web (Plus Simple) ⭐

1. **Allez sur** : https://vercel.com
2. **Connectez-vous** avec GitHub
3. **Cliquez** sur "Add New Project"
4. **Sélectionnez** le dépôt : `sihammo/H-BAT-R-novation`
5. **Vercel détectera automatiquement** :
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `build`
6. **Cliquez** sur "Deploy"
7. **Attendez 2-3 minutes** → Votre site sera en ligne ! 🎉

## Option 2 : Via CLI (Pour les développeurs)

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer (dans le dossier du projet)
cd "C:\Users\Mehdi_mokkdes\Desktop\CODE MEHDI\Nouveau dossier\HbatRnovationwebsite-main"
vercel

# Pour la production
vercel --prod
```

## 📋 Configuration Actuelle

Votre `vercel.json` est déjà configuré :
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `build`
- ✅ Framework: Vite
- ✅ Cache des assets configuré

## 🔐 Variables d'Environnement (Optionnel)

Si vous utilisez l'IA pour le chatbot, ajoutez dans Vercel Dashboard :
- `VITE_AI_PROVIDER` = `openai` (ou `gemini`, `fallback`)
- `VITE_AI_API_KEY` = votre clé API
- `VITE_AI_MODEL` = `gpt-3.5-turbo`

## 🌐 Après le Déploiement

- **URL automatique** : `https://h-bat-r-novation.vercel.app`
- **Domaines personnalisés** : Ajoutez votre domaine dans Settings
- **Déploiements auto** : Chaque push sur `main` = nouveau déploiement

## ✨ C'est tout !

Votre site sera en ligne en quelques minutes ! 🚀

