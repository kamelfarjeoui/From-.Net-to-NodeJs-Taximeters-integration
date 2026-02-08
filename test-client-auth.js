const io = require('socket.io-client');

const JWT_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0eXBlIjoic2VydmljZSIsInNlcnZpY2VJZCI6InRlc3Qtc2VydmljZSIsIm5hbWUiOiJUZXN0IFNlcnZpY2UiLCJpYXQiOjE3Njc2MzU5MjksImV4cCI6MTc2NzcyMjMyOX0.1u5KYWSWdwnr_YOlDISaymBfm5Q6AT_bWs-5hkE0eFU';

console.log('🔌 Connexion...');

const socket = io('http://localhost:3000', {
    auth: { token: JWT_TOKEN },
    transports: ['websocket', 'polling']
});

// Handlers de base
socket.on('connect', () => console.log('✅ Connecté'));
socket.on('disconnect', (reason) => console.log(`❌ Déconnecté: ${reason}`));
socket.on('connect_error', (error) => console.error('❌ Erreur:', error.message));

// Init
socket.on('init', (data) => {
    console.log('\n📊 INIT:');
    console.log(`   Services: ${data.services?.join(', ')}`);
    console.log(`   Client: ${data.client_id}`);
    ['device_tracking', 'device', 'trip'].forEach(service => {
        if (data[service]) console.log(`   ${service}: v${data[service].current_version}`);
    });
});

// Handlers Trip
socket.on('trip-added', (data) => logTrip('➕', data));
socket.on('trip-updated', (data) => logTrip('🔄', data));
socket.on('trip-removed', (data) => logTrip('🗑️', data));
socket.on('trip-change', (data) => 
    console.log(`\n🚗 TRIP ${data.event}: ${data.data?.tripId}`));
socket.on('trip-batch-changes', (batch) => 
    console.log(`\n📦 TRIP BATCH: ${batch.count}`));

// Handlers Device
socket.on('device-added', (data) => console.log(`\n➕ DEVICE: ${data.deviceId}`));
socket.on('device-removed', (data) => console.log(`\n🗑️ DEVICE: ${data.deviceId}`));
socket.on('device-change', (data) => 
    console.log(`\n📱 DEVICE ${data.event}: ${data.data?.deviceId}`));

// Handlers DeviceTracking
socket.on('device-tracking-change', (change) => 
    console.log(`\n📍 DEVICE ${change.deviceid}: ${change.latitude},${change.longitude}`));
socket.on('device-tracking-batch', (batch) => 
    console.log(`\n📦 TRACKING BATCH: ${batch.count}`));

// Stats
socket.on('stats', (data) => {
    console.log('\n📈 STATS:');
    ['device_tracking', 'device', 'trip'].forEach(s => {
        const p = data.data?.[s]?.statistics?.total_processed;
        if (p !== undefined) console.log(`   ${s}: ${p}`);
    });
});

// Helper
function logTrip(emoji, data) {
    console.log(`\n${emoji} TRIP ${data.tripId}:`);
    console.log(`   Device: ${data.deviceId}, Véhicule: ${data.car || 'N/A'}`);
    if (data.tripStart) console.log(`   Début: ${new Date(data.tripStart).toLocaleTimeString()}`);
    if (data.formattedAmount) console.log(`   Montant: ${data.formattedAmount}€`);
}

console.log('\n📡 En attente... (Ctrl+C pour quitter)\n');
process.on('SIGINT', () => {
    console.log('\n🛑 Arrêt...');
    socket.disconnect();
    process.exit(0);
});