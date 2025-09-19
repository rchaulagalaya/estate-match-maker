// db/config.js
const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    database: {
        dbServer: process.env.MONGO_URI || 'mongodb://localhost:27017/estate-matcher',
        dbName: process.env.ESTATE_DATABASE_NAME || 'estate-matcher',
        userCollection: process.env.USERS_COLLECTION || 'users'
    },
    serviceEndpoints: {
        notificationServiceUrl: process.env.TEST_URL1 || '',
        creditHiveServiceUrl: process.env.TEST_URL2 || ''
    },
};
