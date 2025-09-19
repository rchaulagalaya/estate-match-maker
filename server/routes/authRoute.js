const express = require('express');
const { signupHandler, loginHandler } = require('../controllers/authController'); // Adjust path if necessary

module.exports = (router) => {
    router.post('/signup', signupHandler);
    router.post('/login', loginHandler);
    return router;
};
