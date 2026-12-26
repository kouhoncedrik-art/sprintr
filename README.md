# Sprintr

Application web mobile-first en français : analyse une photo d'un terrain ou d'un équipement sportif et propose trois exercices adaptés.

## Démarrage local

1. Installe Node.js 20 ou plus récent.
2. Ouvre un terminal dans le dossier du projet.
3. Exécute `npm install`.
4. Copie `.env.example` vers `.env.local`.
5. Ajoute ta clé API OpenAI dans `OPENAI_API_KEY`.
6. Exécute `npm run dev`, puis ouvre http://localhost:3000.

## Déploiement Vercel

1. Envoie le contenu de ce dossier dans ton dépôt GitHub.
2. Sur Vercel, importe le dépôt `sprintr`.
3. Dans les variables d'environnement Vercel, ajoute `OPENAI_API_KEY` avec ta clé.
4. Déploie le projet.

## Important — version de démarrage SaaS

- L'analyse photo et la génération d'exercices utilisent l'API OpenAI. Une clé API valide est nécessaire.
- L'historique et le prénom sont conservés dans le navigateur de l'utilisateur (localStorage) dans cette première version.
- Il n'y a pas encore de comptes utilisateurs sécurisés ni de base de données multi-utilisateur. Pour un SaaS public, ajoute ensuite une authentification et une base de données (par exemple Supabase), ainsi que des limites d'utilisation et une politique de confidentialité.
- Ne mets jamais la clé API dans le code du navigateur : elle doit rester dans les variables d'environnement du serveur.
