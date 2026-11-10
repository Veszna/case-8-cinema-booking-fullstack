import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, '..', '..', '.env');

dotenv.config({ path: envPath });

// Sätt MONGO_HOST automatiskt baserat på miljö
if (!process.env.MONGO_HOST) {
    // I Docker: använd servicenamn 'mongo' 
    // Lokalt: använd 'localhost'
    // Docker startas från docker-compose, så vi kan detektera det via .env eller defaulta till localhost för lokal dev
    const isDocker = process.env.DOCKER_ENV === 'true' || process.env.NODE_ENV === 'production';
    process.env.MONGO_HOST = isDocker ? 'mongo' : 'localhost';
}