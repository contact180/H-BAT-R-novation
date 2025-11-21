# 🤖 Configuration du Chatbot IA

Le chatbot utilise maintenant une **vraie IA** pour répondre aux questions au lieu de simples réponses pré-programmées.

## 🚀 Configuration Rapide

### 1. Créer le fichier `.env`

Créez un fichier `.env` à la racine du projet avec :

```env
# Provider: 'openai', 'anthropic', 'gemini', ou 'fallback' (par défaut)
VITE_AI_PROVIDER=openai

# Votre clé API
VITE_AI_API_KEY=sk-votre-cle-api-ici

# Modèle (optionnel)
VITE_AI_MODEL=gpt-3.5-turbo
```

### 2. Obtenir une clé API

#### Option 1: OpenAI (Recommandé)
1. Allez sur https://platform.openai.com/api-keys
2. Créez un compte ou connectez-vous
3. Créez une nouvelle clé API
4. Copiez la clé dans `.env`

**Modèles disponibles:**
- `gpt-3.5-turbo` (moins cher, rapide)
- `gpt-4` (plus intelligent, plus cher)
- `gpt-4-turbo` (meilleur équilibre)

#### Option 2: Google Gemini (Gratuit)
1. Allez sur https://makersuite.google.com/app/apikey
2. Créez une clé API gratuite
3. Dans `.env`, mettez:
```env
VITE_AI_PROVIDER=gemini
VITE_AI_API_KEY=votre-cle-gemini
VITE_AI_MODEL=gemini-pro
```

#### Option 3: Anthropic Claude
1. Allez sur https://console.anthropic.com/
2. Créez une clé API
3. Dans `.env`, mettez:
```env
VITE_AI_PROVIDER=anthropic
VITE_AI_API_KEY=votre-cle-anthropic
VITE_AI_MODEL=claude-3-haiku-20240307
```

### 3. Redémarrer le serveur

```bash
npm run dev
```

## 📋 Fonctionnalités

### Mode IA Actif
Quand une clé API est configurée, le chatbot :
- ✅ Comprend le langage naturel
- ✅ Répond de manière contextuelle
- ✅ S'adapte à toutes les questions
- ✅ Utilise les informations de l'entreprise automatiquement

### Mode Fallback
Sans clé API, le chatbot utilise :
- ✅ Base de connaissances pré-programmée
- ✅ Détection intelligente de mots-clés
- ✅ Réponses rapides et précises

## 💡 Exemples de Questions

Avec l'IA activée, le chatbot peut répondre à des questions comme :

- "J'ai une maison de 100m² à Paris, combien ça coûterait pour un ravalement complet ?"
- "Quelle est la différence entre isolation intérieure et extérieure ?"
- "Je suis dans le 13ème arrondissement, vous intervenez ?"
- "Comment fonctionne MaPrimeRénov' pour l'isolation ?"
- "Quels sont vos délais pour un projet urgent ?"

## 🔒 Sécurité

⚠️ **Important:** Ne commitez JAMAIS votre fichier `.env` dans Git !

Le fichier `.env` est déjà dans `.gitignore` pour votre sécurité.

## 💰 Coûts

### OpenAI GPT-3.5-turbo
- ~$0.0015 par 1000 tokens (input)
- ~$0.002 par 1000 tokens (output)
- **Exemple:** 100 conversations/jour ≈ $2-5/mois

### Google Gemini (Gratuit)
- Gratuit jusqu'à 60 requêtes/minute
- Parfait pour commencer !

### Anthropic Claude
- ~$0.25 par 1M tokens (input)
- ~$1.25 par 1M tokens (output)

## 🛠️ Dépannage

### Le chatbot ne répond pas avec l'IA
1. Vérifiez que `.env` existe et contient `VITE_AI_API_KEY`
2. Redémarrez le serveur (`npm run dev`)
3. Vérifiez la console du navigateur pour les erreurs

### Erreur "API key invalid"
- Vérifiez que la clé API est correcte
- Pour OpenAI, assurez-vous d'avoir des crédits sur votre compte

### L'IA ne répond pas correctement
- Le contexte de l'entreprise est automatiquement inclus
- Vous pouvez modifier `COMPANY_CONTEXT` dans `src/utils/aiService.ts`

## 📝 Personnalisation

Pour modifier le contexte de l'entreprise, éditez `src/utils/aiService.ts` :

```typescript
const COMPANY_CONTEXT = `Votre contexte personnalisé ici...`;
```

Le chatbot utilisera automatiquement ces informations pour répondre.

