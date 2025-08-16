const express = require('express')
const router = express.Router()

const { chefsignup } = require('../controllers/chef/loginsignup');
const { signupValidation } = require('../middleware/authValidation');

router.post("/signup", chefsignup, signupValidation);

module.exports = router;