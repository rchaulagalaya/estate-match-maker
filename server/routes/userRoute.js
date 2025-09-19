// routes/userRoutes.js

const express = require('express');
const { getUserProfile, updateUserProfile, getUserByEmail } = require('../controllers/userController');

module.exports = (router) => {
    router.get('/user/:userId', getUserProfile);
    router.get('/user/:email', getUserByEmail);
    router.put('/user/:userId', updateUserProfile);
    return router;
};
