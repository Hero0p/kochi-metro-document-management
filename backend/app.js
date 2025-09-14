
import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import userRoutes from './routes/user.js';
import passport from 'passport';
import session from 'express-session';
import LocalStrategy from 'passport-local';
import User from './models/user.js';


const app = express();
const port = process.env.PORT || 5000;

async function main(){
        await mongoose.connect('mongodb://localhost:27017/kochi');
}
main().then(() => {
    console.log("Database connected");
}).catch((err) => {
    console.log(err);
})



const sessionOptions = {
    secret : "somethingsecret" ,
    resave : false ,
    saveUninitialized : true ,
    cookie : {
        expires : true,
        maxAge: Date.now() + 7 * 24 * 60 * 60 * 1000 ,
        httpOnly : true
    }
}

app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to the Smart Document Intelligence API');
});



app.use('/api/users', userRoutes);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})