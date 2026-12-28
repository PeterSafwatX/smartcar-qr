const express = require('express');
const { listUsers } = require('../controllers/users.controller');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', authenticate, listUsers);

module.exports = router;
