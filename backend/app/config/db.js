import mongoose from 'mongoose';

const REQUIRED_MONGO_VARS = [
    'MONGO_INITDB_ROOT_USERNAME',
    'MONGO_INITDB_ROOT_PASSWORD',
    'MONGO_PORT',
    'MONGO_DATABASE'
];

function buildMongoUri() {
    if (process.env.MONGO_URI) {
        return process.env.MONGO_URI;
    }

    const missingMongoVars = REQUIRED_MONGO_VARS.filter((name) => !process.env[name]);
    if (missingMongoVars.length > 0) {
        throw new Error(`Saknade miljövariabler för MongoDB: ${missingMongoVars.join(', ')}`);
    }

    const { MONGO_INITDB_ROOT_USERNAME, MONGO_INITDB_ROOT_PASSWORD, MONGO_PORT, MONGO_DATABASE } = process.env;
    const MONGO_HOST = process.env.MONGO_HOST || 'mongo';
    return `mongodb://${MONGO_INITDB_ROOT_USERNAME}:${MONGO_INITDB_ROOT_PASSWORD}@${MONGO_HOST}:${MONGO_PORT}/${MONGO_DATABASE}?authSource=admin`;
}

export default async function connectDB() {
    const uri = buildMongoUri();
    const maxRetries = 5;
    let attempt = 0;

    while (attempt < maxRetries) {
        try {
            await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 5000,
                connectTimeoutMS: 5000,
            });
            console.log('✓ Ansluten till MongoDB');
            return;
        } catch (error) {
            attempt++;
            if (attempt < maxRetries) {
                console.log(`Försök ${attempt}/${maxRetries} misslyckades, försöker om 2 sekunder...`);
                await new Promise(resolve => setTimeout(resolve, 2000));
            } else {
                console.error(`❌ Kunde inte ansluta till MongoDB efter ${maxRetries} försök`);
                throw error;
            }
        }
    }
}