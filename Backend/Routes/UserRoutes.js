//User controller insert
const Create = require('../Controller/userController');

// express and router import

const express = require('express');
const router = express.Router();


// rest api

router.post('/a',Create);

module.exports = router;