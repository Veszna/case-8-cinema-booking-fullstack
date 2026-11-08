// MongoDB init script - körs automatiskt vid första start
// Skapar databasen och en bootstrap collection

db = db.getSiblingDB(process.env.MONGO_INITDB_DATABASE || 'appdb');
db.createCollection('_bootstrap');
print(`✓ Database '${db.getName()}' skapad med collection '_bootstrap'`);