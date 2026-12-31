
const { getUser } = require('../service/auth');

function checkAuth(req, res, next) {
    const uid = req.cookies.uid;

    if (!uid) {
        return res.redirect('/user/login');
    }

    const user = getUser(uid);

    if (!user) {
        return res.redirect('/user/login');
    }

    req.user = user;

    next();
}


function optionalAuth(req, res, next) {
    const uid = req.cookies.uid;

    req.user = uid ? getUser(uid) : null;

    next();
}

module.exports = { checkAuth, optionalAuth };