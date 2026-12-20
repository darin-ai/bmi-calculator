const express = require('express');
const { showForm, postBMI } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', showForm);
router.post('/calculate-bmi', postBMI);

module.exports = router;
