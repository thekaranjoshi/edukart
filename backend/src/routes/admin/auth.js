const express = require('express');
const { signin, signout } = require('../../controller/admin/auth');
const { isRequestValidated, validateSigninRequest } = require('../../validators/auth');
const { authLimiter } = require('../../common-middleware');
const router = express.Router();


router.post('/admin/signin', authLimiter, validateSigninRequest, isRequestValidated, signin);
router.post('/admin/signout', signout);


module.exports = router;
