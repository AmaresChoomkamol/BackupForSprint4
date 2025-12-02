const express = require('express');
const testController = require('../controllers/testController');
const router = express.Router();

router.put('/time', testController.setTime);
router.delete('/time', testController.resetTime);

module.exports = router;
