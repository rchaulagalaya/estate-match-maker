const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/users'); // Adjust the path as necessary

// Sign-Up Route
// Sign-Up Handler
const signupHandler = async (req, res) => {
    console.log(`Sign-Up Request : Received.`);
    const { username, email, password } = req.body;

    try {
        // Check if the user already exists
        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password and create new user
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: 'User created successfully' });
        console.log(`Sign-Up Request : Completed.`);
    } catch(error) {
        console.log(`Login Request : Received.`);
        res.status(500).json({ error: error.message });
    }
};


// Login Handler
const loginHandler = async (req, res) => {
    console.log(`Login Request : Started.`);
    const { email, password } = req.body;

    try {
        // Check if the user exists
        const user = await User.findOne({ email });
        if(!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate a token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
        console.log(`Login Request : Completed.`);
    } catch(error) {
        console.log(`Login Request : Failed.`);
        res.status(500).json({ error: error.message });
    }
};



/*
router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if(existingUser) return res.status(400).json({ message: `User already exists.` });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: 'User created successfully' });
    } catch(error) {
        console.log(`Sign-Up Request : Failed.`);
        res.status(500).json({ error: error.message });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({ message: 'User not found' });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
        console.log(`Login Request : Completed.`);
    } catch(error) {
        console.log(`Login Request : Failed.`);
        res.status(500).json({ error: error.message });
    }
});
*/


module.exports = { signupHandler, loginHandler };
