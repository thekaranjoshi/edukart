const { check, validationResult } = require('express-validator');

// every field must be a single string: arrays or objects are rejected
const stringField = (name, label) =>
    check(name)
    .custom((value) => typeof value === 'string' && value.trim().length > 0)
    .withMessage(`${label} is required`)
    .bail()
    .isLength({ max: 100 })
    .withMessage(`${label} is too long`);

const emailField = () =>
    check('email')
    .custom((value) => typeof value === 'string')
    .withMessage('Valid Email is required')
    .bail()
    .isEmail()
    .withMessage('Valid Email is required');

// bcrypt only reads the first 72 bytes of a password
const passwordField = () =>
    check('password')
    .custom((value) => typeof value === 'string' && value.length >= 6 && Buffer.byteLength(value) <= 72)
    .withMessage('Password must be 6 to 72 characters long');

exports.validateSignupRequest = [
    stringField('firstName', 'firstName'),
    stringField('lastName', 'lastName'),
    emailField(),
    passwordField()
];

exports.validateSigninRequest = [
    emailField(),
    passwordField()
];

exports.isRequestValidated = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const message = errors.array()[0].msg;
        return res.status(400).json({ error: message, message });
    }
    next();
};
