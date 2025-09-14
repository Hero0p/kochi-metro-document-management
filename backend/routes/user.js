const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const passport = require('passport');
const User = require('../models/user.js');


const app = express();
const port = process.env.PORT || 5000;

const router = express.Router();

router.post('/register', async (req, res) => {
    const { email, password, fullName, department } = req.body;

    // Here you would typically handle user registration logic, such as saving the user to a database
    // For now, we'll just return a success message

    // let {username , email , password} = req.body;
    const newUser = new User({email , fullName , department});
    const registeredUser = await User.register(newUser , password);
    console.log(registeredUser);
    res.redirect("/listings");
    res.status(201).json({ message: 'User registered successfully', user: { email, fullName, department } });
});

module.exports = router;
