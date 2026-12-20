const path = require('node:path');
const fs = require('node:fs/promises');
const { calculateBMI } = require('../models/bmiModel');

async function showForm(req, res, next) {
    try {
        const html = await fs.readFile(
            path.join(__dirname, '../views/index.html'),
            'utf8'
        );
        res.status(200).type('html').send(html);
    } catch (error) {
        next(error);
    }
}

function postBMI(req, res, next) {
    try {
        const { weight, height } = req.body || {};
        const result = calculateBMI(weight, height);
        res.status(200).json(result);
    } catch (error) {
        if (error instanceof RangeError) {
            return res.status(400).json({ error: error.message });
        }
        next(error);
    }
}

module.exports = { showForm, postBMI };
