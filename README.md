# CloneX — Un Clone de X (Twitter) avec AdonisJS 6

![AdonisJS](https://img.shields.io/badge/AdonisJS-6.0-purple)
![Node.js](https://img.shields.io/badge/Node.js-20.x-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

> **CloneX** est une application web complète qui reproduit les fonctionnalités essentielles du réseau social **X (anciennement Twitter)**.  
> Développée avec **AdonisJS 6**, **EdgeJS**, **VineJS**, et **TailwindCSS**, elle met en avant une architecture robuste, une authentification sécurisée, et même une touche d’IA pour améliorer vos tweets.

---

## 🖼️ Aperçu

| Auth | Timeline | Profil | Changer mot de passe | Modifier la bio |
|:--:|:--:|:--:|:--:|:--:|
| ![Login](./_readme_assets/welcome.png) | ![Timeline](./_readme_assets/home.png) | ![Profile](./_readme_assets/profile.png) | ![Change password](./_readme_assets/change_password.png) | ![Change bio](./_readme_assets/change_bio.png) |

---

## 📚 Table des Matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies Utilisées](#-technologies-utilisées)
- [Installation (Développeurs)](#-installation-développeurs)
- [Utilisation](#-utilisation)
- [Variables d’Environnement](#-variables-denvironnement)
- [Identifiants de Test](#-identifiants-de-test)
- [Commandes Utiles](#-commandes-utiles)
- [Licence](#-licence)
- [Auteur](#-auteur)

---

## 🚀 Fonctionnalités

### 👨‍💻 Comptes Utilisateurs
- Inscription complète avec **vérification par email**  
- Authentification sécurisée avec **mots de passe hachés**  
- Réinitialisation de mot de passe via lien sécurisé  
- Profils utilisateurs avec **bio, abonnés, abonnements**  
- Modification du profil (nom, bio, mot de passe)

### ✍️ Tweets & Interactions
- Création de tweets avec texte et/ou **médias (images)**  
- Timeline principale affichant les tweets de l’utilisateur et de ses abonnements  
- Interactions complètes : **like / unlike / réponse / retweet**  
- Affichage détaillé d’un tweet et de ses réponses  
- Suppression de ses propres tweets

### 👥 Social & Modération
- **Système d’abonnement** (Follow / Unfollow)  
- **Blocage d’utilisateur** : un utilisateur bloqué ne peut plus interagir ni voir votre profil  
- **Comptes privés** :
  - Activation via les paramètres
  - **Demandes d’abonnement** avec acceptation ou refus
  - Les tweets sont visibles uniquement par les abonnés acceptés  
- **Recherche d’utilisateurs** par nom ou nom d’utilisateur

### 🤖 IA (Grok)
- Amélioration automatique de vos tweets grâce à **l’API Gemini (gemini-pro)**  
- Reformule et optimise un brouillon pour le rendre plus percutant ✨  

---

## 🧰 Technologies Utilisées

| Catégorie | Technologie |
|:--|:--|
| **Backend** | [AdonisJS 6](https://adonisjs.com/) |
| **Frontend** | [EdgeJS](https://edgejs.dev/) + [Tailwind CSS](https://tailwindcss.com/) |
| **Base de données** | PostgreSQL |
| **Validation** | VineJS |
| **Mails (dev)** | Mailtrap |
| **IA** | API Gemini (Google AI) |
| **Build Tool** | Vite |

---

## ⚙️ Installation (Développeurs)

### 🧩 Prérequis
- Node.js ≥ 20.x  
- NPM, Yarn ou PNPM  
- PostgreSQL  

### 🪄 Étapes d’installation

1️⃣ **Cloner le dépôt**
```bash
git clone https://github.com/kadea-academy-learners/2025-dev-matin-projet-clone-x-with-adonis-dieudonnedipa.git

cd 2025-dev-matin-projet-clone-x-with-adonis-dieudonnedipa

2️⃣ Installer les dépendances

npm install


3️⃣ Configurer l’environnement

cp .env.example .env


Remplissez les variables suivantes dans le fichier .env :

# Configuration de l'application
PORT=3333
HOST=127.0.0.1
APP_KEY=...
NODE_ENV=development

# Base de données PostgreSQL
DB_CONNECTION=pg
DB_HOST=localhost
DB_PORT=5432
DB_USER=...
DB_PASSWORD=...
DB_DATABASE=...

# Serveur SMTP (Mailtrap recommandé)
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USERNAME=...
SMTP_PASSWORD=...

# Clé d'API IA
GEMINI_API_KEY=...

4️⃣ Lancer les migrations et les seeders (optionnel)

node ace migration:fresh --seed


5️⃣ Démarrer le serveur

npm run dev


💡 L’application sera accessible à l’adresse : http://127.0.0.1:3333

🧪 Utilisation

Créez un compte via la page d’inscription (vérifiez votre email avec Mailtrap).

Connectez-vous et commencez à tweeter 💬

Explorez les profils, suivez d’autres utilisateurs, testez les likes, retweets, réponses, etc.

Essayez la fonctionnalité d’amélioration IA pour rendre vos tweets plus percutants !

🔑 Identifiants de Test

Si vous avez exécuté les seeders :

Email	                Mot de passe
testuser1@example.com	password
testuser2@example.com	password


🧮 Commandes Utiles
# Lancer le serveur de développement
npm run dev

# Appliquer les migrations
node ace migration:run

# Réinitialiser et reseeder la base
node ace migration:fresh --seed


📄 Licence

Ce projet est distribué sous la licence MIT.
Vous êtes libre de le modifier et de le redistribuer à des fins éducatives.

👨‍💻 Auteur

Développé par @dieudonnedipa
