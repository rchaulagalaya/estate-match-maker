const fs = require('fs');
const path = require('path');
const express = require('express');

module.exports = (app) => {
    const router = express.Router();

    // const routesPath = path.join(__dirname);
    // console.log(`printing routes from path ${routesPath}`)

    fs.readdirSync(__dirname).forEach((file) => {
        if(file !== 'index.js' && file.endsWith('.js')) {
            // const router = express.Router();
            // const route = require(path.join(routesPath, file));

            const route = require(path.join(__dirname, file));
            app.use('/api', route(router)); // Register each route
            app.use('/api', route(router));
        }
    });
};
