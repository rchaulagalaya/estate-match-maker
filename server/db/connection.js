// db/connection.js
const mongoose = require('mongoose');
const config = require('./config'); // Adjust path as necessary

async function connectToDatabase() {
    if(mongoose.connection.readyState !== 1) {
        await mongoose.connect(config.database.dbServer, { dbName: config.database.dbName });
        console.log(`Connected to Database Server: ${config.database.dbServer} Database Collection: ${config.database.dbName}`);
    }
}

module.exports = { connectToDatabase };
