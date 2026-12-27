

# 🚀 Sprintr

**Sprintr — Ton coach sportif intelligent dans ta poche.**

Sprintr est une application web mobile-first qui utilise l'intelligence artificielle pour analyser les terrains et équipements sportifs à partir d'une photo et générer trois exercices adaptés à l'environnement de l'utilisateur.

## ✨ Fonctionnalités

- 📸 Analyse intelligente des photos.
- 🤖 Génération de trois exercices personnalisés.
- 💪 Exercices adaptés au matériel visible.
- 📚 Historique des programmes sportifs.
- 👤 Profil utilisateur.
- 📱 Interface adaptée aux mobiles et ordinateurs.

## 🛠 Technologies

- Next.js 15
- React 19
- TypeScript
- OpenAI API
- CSS personnalisé

## ⚙️ Installation

1. Installer Node.js 20 ou supérieur.
2. Télécharger ou cloner le dépôt GitHub.
3. Ouvrir un terminal dans le dossier du projet.
4. Installer les dépendances :

```bash
npm install
```

5. Créer un fichier `.env.local` à la racine du projet.
6. Ajouter la clé API :

```env
OPENAI_API_KEY=ta_cle_api
```

7. Démarrer l'application :

```bash
npm run dev
```

8. Ouvrir http://localhost:3000.

## 🌍 Déploiement

Sprintr peut être déployé sur Vercel.

1. Connecter le dépôt GitHub à Vercel.
2. Importer le projet Sprintr.
3. Configurer la variable d'environnement `OPENAI_API_KEY`.
4. Lancer le déploiement.

## 🔐 Sécurité

- La clé API OpenAI doit rester exclusivement côté serveur.
- Ne jamais publier le fichier `.env.local`.
- Protéger les routes API contre les utilisations abusives.
- Ajouter une authentification avant de proposer des comptes personnels.

## 📌 Évolutions prévues

- Inscription et connexion sécurisées.
- Base de données utilisateurs.
- Synchronisation des historiques.
- Abonnement gratuit et Premium.
- Tableau de bord personnel.
- Limitation des utilisations selon les abonnements.

## 📄 Licence

Projet privé — Sprintr.
