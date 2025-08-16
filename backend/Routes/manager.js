const express = require('express')
const router = express.Router();

const { managersignup } = require('../controllers/manager/loginsignup');
const { signupValidation } = require('../middleware/authValidation');

router.post("/signup", signupValidation, managersignup);

module.exports = router;