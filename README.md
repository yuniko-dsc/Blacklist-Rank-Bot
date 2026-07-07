# Blacklist-Rank-Bot

Bot Discord (discord.js v14) permettant de **blacklist-rank** des membres : un membre blacklist-rank se voit retirer tous ses rôles instantanément, et tout rôle qui lui serait réattribué par la suite lui est immédiatement retiré à nouveau. Utile pour neutraliser un membre (perte de tous ses privilèges) sans avoir à le bannir ou l'exclure du serveur.

## ✨ Fonctionnalités

- **Blacklist-rank** d'un membre : retire tous ses rôles et empêche qu'on lui en réattribue.
- **Unblacklist-rank** : retire un membre de la liste et lui redonne la possibilité d'avoir des rôles.
- **Fiche d'information** sur un membre blacklist-rank (modérateur, date, raison).
- **Liste paginée** (boutons ◀ ▶) de tous les membres blacklist-rank d'un serveur.
- Commandes disponibles en **préfixe** (`!commande`) et en **slash commands** (`/commande`).
- Système de **permissions** par commande (Administrateur, propriétaire du bot, propriétaire du serveur).
- Persistance des données via `client.db` + `client.saveDB()`.

## 🧩 Commandes

| Commande | Alias | Description | Accès |
|---|---|---|---|
| `blacklist-rank <membre> [raison]` | `bl-rank` | Ajoute un membre à la blacklist-rank et lui retire ses rôles | Owner du bot, permission Administrateur |
| `unblacklist-rank <membre>` | `unbl-rank` | Retire un membre de la blacklist-rank | Owner du bot, permission Administrateur |
| `blacklist-info <membre>` | `bl-info` | Affiche les informations d'un membre blacklist-rank | Owner du bot, permission Administrateur |
| `blacklistrank-list` | `bl-list` | Affiche la liste paginée des membres blacklist-rank | Owner du bot, permission Administrateur |
| `help` | - | Affiche la liste des commandes disponibles | Tout le monde |
| `ping` | - | Affiche la latence du bot | Tout le monde |

Toutes les commandes sont également disponibles en slash command (`/`).

## ⚙️ Fonctionnement technique

- **`messageCreate`** : lit le préfixe défini dans `client.config.prefix`, résout la commande (nom ou alias) et vérifie les permissions avant exécution.
- **`interactionCreate`** : gère l'exécution des slash commands avec les mêmes vérifications de permissions (`botOwnerOnly`, `guildOwnerOnly`, `permissions`).
- **`guildMemberUpdate`** : si un membre blacklist-rank se voit attribuer un rôle, ce rôle lui est retiré immédiatement.
- **`clientReady`** : enregistre automatiquement les slash commands auprès de l'API Discord au démarrage du bot (si `client.config.slashs` est activé).

## 📦 Prérequis

- Node.js 18+
- Un bot Discord créé sur le [Discord Developer Portal](https://discord.com/developers/applications)
- Les intents suivants activés : `Guilds`, `GuildMembers`, `GuildMessages`, `MessageContent`

## 🔧 Installation

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/yuniko-dsc/Blacklist-Rank-Bot.git
   cd Blacklist-Rank-Bot
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Configurer le bot dans `config.json` (à créer à la racine si absent) :
   ```json
   {
     "token": "TON_TOKEN_DISCORD",
     "prefix": "!",
     "owners": ["ID_DU_PROPRIETAIRE_DU_BOT"],
     "slashs": true
   }
   ```
4. Lancer le bot :
   ```bash
   node index.js
   ```

## 📁 Structure du projet

```
Blacklist-Rank-Bot/
├── commands/
│   ├── blacklist-rank.js
│   ├── unblacklist-rank.js
│   ├── blacklist-info.js
│   ├── blacklistrank-list.js
│   ├── help.js
│   └── ping.js
├── events/
│   ├── ready.js
│   ├── messageCreate.js
│   ├── interactionCreate.js
│   └── guildMemberUpdate.js
├── config.json
└── index.js
```

## ⚠️ Notes

- Les commandes sensibles (`blacklist-rank`, `unblacklist-rank`, `blacklist-info`, `blacklistrank-list`) sont réservées au **propriétaire du bot** (`botOwnerOnly: true`) en plus de la permission Administrateur.
- Les données sont stockées en mémoire via `client.db[guildId][memberId]` et sauvegardées via `client.saveDB()` (à adapter selon le système de persistance choisi : JSON, base de données, etc.).

## 📝 Licence

Ce projet est distribué librement, à adapter selon les besoins du propriétaire du dépôt.