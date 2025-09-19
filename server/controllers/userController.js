// controllers/userHandler.js

const User = require('../models/users'); // Adjust the path as necessary

// Get User Profile Handler
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if(!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch(error) {
        res.status(500).json({ error: error.message });
    }
};
// Get User Profile Handler
const getUserByEmail = async (req, res) => {
    console.log(`Get user by email : Started.`)
    try {
        const user = await User.findOne({ email: req.params.email });
        if(!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
        console.log(`Get user by email : Completed.`)
    } catch(error) {
        console.log(`Get user by email : Failed. Error : ${error}`)
        res.status(500).json({ error: error.message });
    }
};

// Update User Profile Handler
const updateUserProfile = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.userId,
            req.body,
            { new: true }
        );
        if(!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(updatedUser);
    } catch(error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getUserProfile, updateUserProfile, getUserByEmail };
