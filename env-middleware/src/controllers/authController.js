const User = require('../models/userModel');
const { hashPassword, verifyPassword } = require('../crypto/hash');

exports.loginForm = (req, res) => {
    res.render('pages/auth/login');
};

exports.login = async (req, res) => {
    const user = await User.findUserbyEmail(req.body.email);
    if (!user) return res.render('pages/auth/login');

    if(!verifyPassword(req.body.password, user.passwordHash)) {
        return res.render('pages/auth/login');
    }

    req.session.user = { id: user._id, role: user.role };

    res.redirect('/visits/new');
}

exports.logout = (req, res) => {
    req.session.destroy(() => { res.redirect('/auth/login'); });
}

exports.registerForm = (req, res) => {
    res.render('pages/auth/register');
};

exports.register = async (req, res) => {
    const existing = await User.findUserbyEmail(req.body.email);
    if (existing) return res.redirect('/auth/register');

    await User.createUser({
        email: req.body.email,
        passwordHash: hashPassword(req.body.password),
        role: req.body.role  || 'reception'
    });

    res.redirect('/auth/login');
}