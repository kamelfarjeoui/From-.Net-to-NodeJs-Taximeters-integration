// Client simple pour tester Socket.IO
const io = require('socket.io-client');

console.log('🔌 Connexion au serveur Socket.IO...');

const socket = io('http://localhost:3000', {
    transports: ['websocket', 'polling']
});

socket.on('connect', () => {
    console.log('✅ Connecté au serveur');
    console.log(`   Socket ID: ${socket.id}`);
});

socket.on('disconnect', (reason) => {
    console.log(`❌ Déconnecté: ${reason}`);
});

socket.on('connect_error', (error) => {
    console.error('❌ Erreur de connexion:', error.message);
});

// Événement initial
socket.on('init', (data) => {
    console.log('\n📊 État initial:');
    console.log(`   Service: ${data.service}`);
    console.log(`   Version courante: ${data.current_version}`);
    console.log(`   Version minimale: ${data.min_valid_version}`);
    console.log(`   Message: ${data.welcome_message}`);
});

// Changement individuel
socket.on('device-tracking-change', (change) => {
    console.log('\n🔄 CHANGEMENT DÉTECTÉ:');
    console.log(`   Device ID: ${change.deviceid}`);
    console.log(`   Latitude: ${change.latitude}`);
    console.log(`   Longitude: ${change.longitude}`);
    console.log(`   Speed: ${change.speed} km/h`);
    console.log(`   Rotation Angle: ${change.rotation_angle}°`);
    console.log(`   Taximeter Status: ${change.tmeter_status} (${change.tmeter_status === 1 ? 'Actif' : 'Inactif'})`);
    console.log(`   Door: ${change.door} (${change.door === 1 ? 'Ouverte' : 'Fermée'})`);
    console.log(`   Record Time: ${new Date(change.record_time).toLocaleString()}`);
});

// Batch de changements
socket.on('device-tracking-batch', (batch) => {
    console.log(`\n📦 BATCH REÇU: ${batch.count} changement(s)`);
    if (batch.changes && batch.changes.length > 0) {
        batch.changes.forEach((change, index) => {
            console.log(`\n   Changement #${index + 1}:`);
            console.log(`      Device ID: ${change.deviceid}`);
            console.log(`      Latitude: ${change.latitude}`);
            console.log(`      Longitude: ${change.longitude}`);
            console.log(`      Speed: ${change.speed} km/h`);
            console.log(`      Rotation Angle: ${change.rotation_angle}°`);
            console.log(`      Taximeter Status: ${change.tmeter_status ? 'Actif' : 'Inactif'}`);
            console.log(`      Door: ${change.door ? 'Ouverte' : 'Fermée'}`);
            console.log(`      Record Time: ${new Date(change.record_time).toLocaleString()}`);
        });
    }
    console.log(`   Dernière version: ${batch.last_version}`);
    console.log(`   Timestamp: ${new Date(batch.timestamp).toLocaleString()}`);
});

// Statistiques
socket.on('stats', (data) => {
    console.log('\n📈 Statistiques:');
    console.log(`   Total traité: ${data.data.statistics.total_processed}`);
    console.log(`   Inserts: ${data.data.statistics.inserts}`);
    console.log(`   Updates: ${data.data.statistics.updates}`);
    console.log(`   Deletes: ${data.data.statistics.deletes}`);
    console.log(`   Erreurs: ${data.data.statistics.errors}`);
});

// Version
socket.on('version', (data) => {
    console.log('\n🔢 Version:');
    console.log(`   Courante: ${data.current}`);
    console.log(`   Minimale valide: ${data.min_valid}`);
});

// Pong
socket.on('pong', (data) => {
    console.log(`🏓 Pong reçu à ${new Date(data.timestamp).toLocaleString()}`);
});

// Erreurs
socket.on('error', (error) => {
    console.error('❌ Erreur:', error);
});

console.log('\n📡 En attente de changements...');
console.log('   Modifiez des données dans SQL Server pour voir les changements');
console.log('   Appuyez sur Ctrl+C pour quitter\n');

// Gestion de l'arrêt
process.on('SIGINT', () => {
    console.log('\n🛑 Arrêt du client...');
    socket.disconnect();
    process.exit(0);
});

