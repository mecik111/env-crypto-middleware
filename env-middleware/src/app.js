require('dotenv').config();
const express = require('express');
const layouts = require('express-ejs-layouts');
const path = require('path');
const session = require('express-session');
const { connectDB } = require('./data/db');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use((req, res, next) => {
    res.locals.session = req.session || null;
    next();
});

app.get('/', (req, res) => {
    res.redirect('/visits/new');
});
app.use('/auth', require('./routes/authRoutes'));
app.use('/visits', require('./routes/visitRoutes'));

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on http://localhost:${process.env.PORT}`);
    });
}).catch(err => {
    console.error('Failed to connect to the database', err);
    process.exit(1);
});

module.exports = app;