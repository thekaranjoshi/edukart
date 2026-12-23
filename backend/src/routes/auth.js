const express = require('express');
const { signup, signin } = require('../controller/auth');
const { validateSignupRequest, isRequestValidated, validateSigninRequest } = require('../validators/auth');
const { authLimiter } = require('../common-middleware');
const router = express.Router();


router.post('/signup', authLimiter, validateSignupRequest, isRequestValidated, signup);
router.post('/signin', authLimiter, validateSigninRequest, isRequestValidated, signin);

module.exports = router;
