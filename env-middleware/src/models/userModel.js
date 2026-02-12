const { getDB } = require('../data/db');

function findUserbyEmail(email) {
    const db = getDB();
    return db.collection('users').findOne({ email: email });
}

function createUser(user) {
    const db = getDB();
    return db.collection('users').insertOne(user);
}

module.exports = { findUserbyEmail, createUser };