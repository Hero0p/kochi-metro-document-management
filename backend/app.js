const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/user.js');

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


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/users', userRoutes);




app.get('/', (req, res) => {
    res.send('Welcome to the Smart Document Intelligence API');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})