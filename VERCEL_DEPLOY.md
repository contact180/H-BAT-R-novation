# 🚀 Guide de Déploiement Vercel

## Méthode 1 : Déploiement via l'Interface Web (Recommandé)

### Étape 1 : Connecter votre compte GitHub
1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur **"Sign Up"** ou **"Log In"**
3. Connectez-vous avec votre compte GitHub

### Étape 2 : Importer votre projet
1. Cliquez sur **"Add New Project"**
2. Sélectionnez le dépôt : `sihammo/H-BAT-R-novation`
3. Vercel détectera automatiquement Vite

### Étape 3 : Configuration
Vercel détectera automatiquement :
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Install Command**: `npm install`

### Étape 4 : Variables d'environnement (Optionnel)
Si vous utilisez l'IA pour le chatbot, ajoutez :
- `VITE_AI_PROVIDER` = `openai` (ou `gemini`, `anthropic`, `fallback`)
- `VITE_AI_API_KEY` = votre clé API
- `VITE_AI_MODEL` = `gpt-3.5-turbo` (optionnel)

### Étape 5 : Déployer
1. Cliquez sur **"Deploy"**
2. Attendez 2-3 minutes
3. Votre site sera en ligne ! 🎉

---

## Méthode 2 : Déploiement via CLI

### Installation de Vercel CLI
```bash
npm install -g vercel
```

### Déploiement
```bash
# Dans le dossier du projet
cd "C:\Users\Mehdi_mokkdes\Desktop\CODE MEHDI\Nouveau dossier\HbatRnovationwebsite-main"

# Se connecter à Vercel
vercel login

# Déployer
vercel

# Pour la production
vercel --prod
```

---

## Configuration Automatique

Votre projet est déjà configuré avec `vercel.json` :

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "framework": "vite"
}
```

---

## Après le Déploiement

1. **URL de production** : Vous recevrez une URL comme `https://h-bat-r-novation.vercel.app`
2. **Domaines personnalisés** : Ajoutez votre domaine dans les paramètres Vercel
3. **Déploiements automatiques** : Chaque push sur `main` déclenchera un nouveau déploiement

---

## Dépannage

### Erreur de build
- Vérifiez que `npm run build` fonctionne localement
- Vérifiez les logs dans Vercel Dashboard

### Variables d'environnement
- Ajoutez-les dans : Project Settings → Environment Variables

### 404 Errors
- Vérifiez que `vercel.json` est correctement configuré
- Assurez-vous que le `outputDirectory` correspond à votre build

---

## Support

- Documentation Vercel : https://vercel.com/docs
- Support : support@vercel.com

