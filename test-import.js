console.log('Test import DeviceSync...');
try {
    const DeviceSync = require('./src/services/device-sync');
    console.log('✅ DeviceSync importé avec succès');
    console.log('Type:', typeof DeviceSync);
    
    // Test création instance
    const mockIo = { emit: () => {} };
    const instance = new DeviceSync(mockIo);
    console.log('✅ Instance créée');
    console.log('tableName:', instance.tableName);
    
} catch (error) {
    console.error('❌ ERREUR import DeviceSync:', error.message);
    console.error('Stack:', error.stack);
}