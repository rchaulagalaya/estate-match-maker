// const express = require('express');
// const router = express.Router();
// const User = require('../user'); // User model

// // Sign up route
// router.post('/signup', async (req, res) => {
//     const { username, password } = req.body;
//     const newUser = new User({ username, password });
//     await newUser.save();
//     res.status(201).json(newUser);
// });

// module.exports = router;


//  DB ENTITIES  User

const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
