const crypto = require('crypto');

function getSalt() {
    if (!process.env.CRYPTO_SALT) {
        throw new Error('CRYPTO_SALT is missing');
    }
    return process.env.CRYPTO_SALT;
}

function hashPassword(text) {
    const salt = getSalt();
    return crypto.scryptSync(text, salt, 64).toString('hex');
}

function verifyPassword(text, hashed) {
    const salt = getSalt();
    const hashedBuffer = Buffer.from(hashed, 'hex');
    const derivedKey = crypto.scryptSync(text, salt, 64);
    return crypto.timingSafeEqual(hashedBuffer, derivedKey);
}

module.exports = { hashPassword, verifyPassword };