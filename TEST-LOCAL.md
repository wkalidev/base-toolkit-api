# 🧪 TEST LOCAL DE L'API

Avant de déployer, teste localement pour t'assurer que tout fonctionne!

## 1. Installe les dépendances

```bash
cd base-toolkit-api
npm install
```

## 2. Lance le serveur

```bash
npm start
```

Tu devrais voir:
```
🚀 Base Toolkit API running on port 3000
📚 Documentation: http://localhost:3000/
💰 Ready to make money!
```

## 3. Teste les endpoints

Ouvre ton navigateur ou utilise curl:

### Test 1: Page d'accueil
```
http://localhost:3000/
```
Devrait afficher la documentation JSON.

### Test 2: Gas Prices
```
http://localhost:3000/api/gas
```
Devrait retourner les prix du gas en temps réel.

### Test 3: Validate Address
```
http://localhost:3000/api/validate/0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```
Devrait valider l'adresse.

### Test 4: Network Stats
```
http://localhost:3000/api/network
```
Devrait retourner les stats du réseau.

### Test 5: Block Number
```
http://localhost:3000/api/block
```
Devrait retourner le numéro du dernier bloc.

### Test 6: Calculate Fee
```
http://localhost:3000/api/calculate-fee?gasLimit=65000
```
Devrait calculer les frais.

### Test 7: Token Price (peut échouer si rate limit)
```
http://localhost:3000/api/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
```
Devrait retourner le prix du token (USDC sur Base).

## 4. Vérifications

✅ Tous les endpoints retournent du JSON
✅ Pas d'erreurs dans le terminal
✅ Les réponses contiennent les bonnes données
✅ Le cache fonctionne (teste 2 fois le même endpoint rapidement)

## Si tout fonctionne:

🎉 **TON API EST PRÊTE!**

Maintenant tu peux la déployer sur Vercel en suivant le DEPLOYMENT-GUIDE-FR.md

---

## Troubleshooting

### Erreur "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erreur de connexion Base RPC
Normal, c'est peut-être temporaire. Réessaie dans 1 minute.

### Port 3000 déjà utilisé
```bash
# Change le port:
PORT=3001 npm start
```

Ensuite teste sur http://localhost:3001/
