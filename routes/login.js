const express = require('express');
const router = express.Router();
const {login, logout, register, userLogin, registerUser} = require("../controllers/login");

router.route('/login').get(login).post(userLogin);
router.route('/logout').get(logout);
router.route('/register').get(register).post(registerUser);

module.exports = router;