const User = require('../models/user');
const { v4: uuidv4 } = require('uuid')
const { setUser, removeUser } = require('../service/auth')

async function login(req, res) {
    res.render('login.ejs', { error: null });
}

async function userLogin(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
        res.render('login', { error: "Invalid user" });
    }
    else {
        const sessionId = uuidv4();
        setUser(sessionId, user)
        res.cookie('uid', sessionId);
        res.redirect('/product');
    }
}

async function register(req, res) {
    res.render('register');
}

async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;

        await User.create({
            name,
            email,
            password
        });

        res.redirect('/user/login');

    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating user");
    }
}

async function logout(req, res) {
    const uid = req.cookies.uid;

    if (uid) {
        removeUser(uid);
    }

    res.clearCookie('uid');

    return res.redirect('/user/login');
}

module.exports = { login, logout, register, userLogin, registerUser };