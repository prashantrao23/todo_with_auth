const express = require('express');
const connect_DB = require('./config/db');
const cookieParser = require('cookie-parser');

const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Set EJS as the view engine
app.set('view engine', 'ejs');

connect_DB();

// const userRouter = require('./routes/user');
const ProductRouter = require('./routes/product');
const LoginRouter = require('./routes/login');


// app.use('/api/user', userRouter);
app.use('/product', ProductRouter);
app.use('/user', LoginRouter);


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});