import express from 'express';
import passport from 'passport';
import User from '../models/user.js';

const router = express.Router();

//Register Route
router.post('/register', async (req, res) => {
    const { email, password, fullName, department } = req.body;
    try {
        if (!email || !password || !fullName || !department ) {
            return res.status(400).json({ message: "All fields are required" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists, please use a diffrent one" });
        }
        const newUser = new User({username: email, email, fullName, department});
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        res.status(201).json({ message: 'User registered successfully', user: { email, fullName, department } });
    } catch (error) {
        console.error("Error in signup controller", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message, stack: error.stack });
    }
});



// LOGIN ROUTE
router.post('/login', (req, res, next) => {
    // Map email to username for passport-local
    req.body.username = req.body.email;
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({ message: 'Internal Server Error', error: err.message });
        }
        if (!user) {
            return res.status(400).json({ message: info?.message || 'Invalid credentials' });
        }
        req.logIn(user, (err) => {
            if (err) {
                return res.status(500).json({ message: 'Login failed', error: err.message });
            }
            return res.status(200).json({ message: 'Login successful', user: { email: user.email, fullName: user.fullName, department: user.department } });
        });
    })(req, res, next);
});

// LOGOUT ROUTE
router.post('/logout', (req, res) => {
    req.logout(function(err) {
        if (err) {
            return res.status(500).json({ message: 'Logout failed', error: err.message });
        }
        res.status(200).json({ message: 'Logout successful' });
    });
});
export default router;
