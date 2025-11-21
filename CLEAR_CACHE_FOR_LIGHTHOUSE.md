# Comment vider le cache pour Lighthouse

## Méthode 1 : Via la console du navigateur

Ouvrez la console (F12) et exécutez :

```javascript
// Vider le localStorage
localStorage.clear();

// Vider le sessionStorage
sessionStorage.clear();

// Vider le cache du navigateur (nécessite un rechargement)
location.reload(true);
```

## Méthode 2 : Via les DevTools

1. Ouvrez les DevTools (F12)
2. Allez dans l'onglet **Application** (Chrome) ou **Stockage** (Firefox)
3. Dans le panneau de gauche :
   - Cliquez sur **Local Storage** → votre domaine → Clic droit → **Clear**
   - Cliquez sur **Session Storage** → votre domaine → Clic droit → **Clear**
   - Cliquez sur **Cookies** → votre domaine → Clic droit → **Clear**
4. Rechargez la page (Ctrl+Shift+R ou Cmd+Shift+R pour un rechargement sans cache)

## Méthode 3 : Mode Navigation Privée

1. Ouvrez une fenêtre de navigation privée (Ctrl+Shift+N ou Cmd+Shift+N)
2. Accédez à `http://localhost:3000`
3. Lancez Lighthouse depuis cette fenêtre

## Méthode 4 : Script automatique

Ajoutez ce script dans la console avant de lancer Lighthouse :

```javascript
// Script de nettoyage complet
(function() {
  console.log('🧹 Nettoyage du cache...');
  
  // Vider les storages
  localStorage.clear();
  sessionStorage.clear();
  
  // Supprimer les cookies
  document.cookie.split(";").forEach(function(c) { 
    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
  });
  
  console.log('✅ Cache vidé ! Rechargez la page maintenant.');
  console.log('💡 Appuyez sur Ctrl+Shift+R (ou Cmd+Shift+R) pour recharger sans cache.');
})();
```

## Pour Lighthouse spécifiquement

Lorsque vous lancez Lighthouse dans Chrome DevTools :

1. Ouvrez DevTools (F12)
2. Allez dans l'onglet **Lighthouse**
3. Cochez **"Clear storage"** avant de lancer l'audit
4. Cela nettoiera automatiquement le cache avant le test

## Vérification

Pour vérifier que le cache est bien vidé, exécutez dans la console :

```javascript
console.log('LocalStorage:', localStorage.length === 0 ? '✅ Vide' : '❌ Contient des données');
console.log('SessionStorage:', sessionStorage.length === 0 ? '✅ Vide' : '❌ Contient des données');
console.log('Cookies:', document.cookie === '' ? '✅ Vide' : '❌ Contient des cookies');
```

