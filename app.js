const express = require('express');
const path = require('node:path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

app.use('/', bmiRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

app.use((error, req, res, next) => {
    if (error.status === 400) {
        return res.status(400).json({ error: 'Invalid request body.' });
    }

    console.error(error.message);
    res.status(500).json({ error: 'Internal server error.' });
});

module.exports = app;
