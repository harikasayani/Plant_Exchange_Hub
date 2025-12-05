// server/routes/authRoutes.js (This is the file you need to check)

const express = require('express');
const router = express.Router();
const User = require('../models/User'); // <--- 1. Import the User Model you provided
const jwt = require('jsonwebtoken'); // Assuming you use JWT

// Utility function to generate JWT (defined in your previous code)
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @route   POST /api/users/register
// @desc    Register a new user (2. This is the registration logic)
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    
    try {
        // 3. Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        
        // 4. Create the user (This is where your User model's 'pre-save' hook runs)
        const user = await User.create({ username, email, password });
        
        // 5. Respond to the client (Frontend)
        if (user) {
            res.status(201).json({ 
                _id: user._id, 
                username: user.username, 
                email: user.email,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        // This catches MongoDB or hashing errors
        console.error("Registration Error:", error);
        res.status(500).json({ 
            message: 'Server error during registration.', 
            error: error.message 
        });
    }
});

// ... (Your login route would follow here)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // 1. Find the user by email, explicitly requesting the password field
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
        // 2. Passwords match, return user data and token
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        // 3. User not found or passwords don't match
        res.status(401); // 401 Unauthorized
        throw new Error('Invalid email or password');
    }
});

module.exports = router;

// module.exports = router;