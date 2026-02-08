# Service de Surveillance SQL Server avec Socket.IO

Service Node.js qui surveille les changements dans la table `DeviceTracking` de SQL Server en utilisant Change Tracking et émet les changements en temps réel via Socket.IO.

## 🎯 Fonctionnalités

- ✅ Surveillance en temps réel des changements dans SQL Server (Change Tracking)
- ✅ Affichage des changements dans la console
- ✅ Émission des changements via Socket.IO
- ✅ Polling automatique toutes les secondes

## 📋 Prérequis

- Node.js 20.18.1 ou supérieur
- SQL Server avec Change Tracking activé
- Base de données `DigitaxDeviceTrack`
- Table `DeviceTracking` avec Change Tracking activé

## 🚀 Installation

1. Installer les dépendances :
```bash
npm install
```

2. Configurer les variables d'environnement (`.env`) :
```env
DB_SERVER=localhost\SQLEXPRESS
DB_PORT=1433
DB_USER=sa
DB_PASSWORD=votre_mot_de_passe
DB_NAME=DigitaxDeviceTrack
PORT=3000
HOST=0.0.0.0
```

3. **IMPORTANT : Activer Change Tracking sur SQL Server**
   
   Le script `scripts/enable-change-tracking.sql` est **NÉCESSAIRE** car Change Tracking doit être activé sur SQL Server pour que le service fonctionne.
   
   **Pourquoi ce script est nécessaire ?**
   - Change Tracking est une fonctionnalité SQL Server qui permet de suivre les modifications
   - Il doit être activé au niveau de la base de données ET de la table
   - Sans Change Tracking, le service ne peut pas détecter les changements
   
   **Comment l'utiliser :**
   - Ouvrir SQL Server Management Studio (SSMS)
   - Exécuter le script `scripts/enable-change-tracking.sql`
   - Vérifier que Change Tracking est activé

## 🏃 Démarrage

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le service démarre sur `http://localhost:3000` avec Socket.IO.

## 📡 Utilisation Socket.IO

### Connexion côté client

```javascript
const io = require('socket.io-client');
const socket = io('http://localhost:3000');

// Écouter les changements individuels
socket.on('device-tracking-change', (change) => {
    console.log('Changement:', change);
});

// Écouter les batches de changements
socket.on('device-tracking-batch', (batch) => {
    console.log(`${batch.count} changements reçus`);
});
```

## 📊 Format des données émises

### Événement `device-tracking-change`

```json
{
  "deviceid": 12,
  "latitude": 36.8065,
  "longitude": 10.1815,
  "speed": 61,
  "rotation_angle": 90,
  "tmeter_status": 1,
  "door": 0,
  "record_time": "2025-12-25T04:05:08.000Z"
}
```

## 🔧 Configuration

### Variables d'environnement

- `DB_SERVER` : Serveur SQL Server (ex: `localhost\SQLEXPRESS`)
- `DB_PORT` : Port SQL Server (défaut: `1433`)
- `DB_USER` : Utilisateur SQL Server
- `DB_PASSWORD` : Mot de passe SQL Server
- `DB_NAME` : Nom de la base de données (défaut: `DigitaxDeviceTrack`)
- `PORT` : Port HTTP/Socket.IO (défaut: `3000`)
- `HOST` : Host d'écoute (défaut: `0.0.0.0`)

## 📝 Notes importantes

- **Change Tracking doit être activé** sur la base ET sur la table (utilisez `scripts/enable-change-tracking.sql`)
- La version de synchronisation est gérée en mémoire uniquement (pas de fichier de version)
- Les changements sont affichés dans la console ET émis via Socket.IO
- Polling toutes les secondes

## 🗂️ Structure du projet

```
.
├── src/
│   ├── config/
│   │   └── dbSql.js              # Configuration SQL Server
│   ├── services/
│   │   └── device-tracking-sync.js  # Service principal
│   ├── utils/
│   │   └── logger.js             # Logger
│   └── index.js                  # Point d'entrée avec Socket.IO
├── scripts/
│   ├── enable-change-tracking.sql    # Script SQL (NÉCESSAIRE)
│   └── README.md                 # Documentation SQL
└── package.json
```

## 🐛 Dépannage

### Change Tracking non activé

Exécuter le script `scripts/enable-change-tracking.sql` dans SSMS.

### Les changements ne s'affichent pas

1. Vérifier que Change Tracking est activé : `SELECT * FROM sys.change_tracking_tables WHERE object_id = OBJECT_ID('DeviceTracking')`
2. Vérifier que le service est démarré
3. Vérifier les logs dans la console
