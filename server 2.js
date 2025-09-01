// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const HIGHSCORE_FILE = 'highscore.json';

function getHighscore() {
    if (!fs.existsSync(HIGHSCORE_FILE)) {
        return { name: 'Niemand', score: 0 };
    }
    try {
        const data = fs.readFileSync(HIGHSCORE_FILE, 'utf8');
        return JSON.parse(data);
    } catch {
        return { name: 'Niemand', score: 0 };
    }
}

function saveHighscore(name, score) {
    fs.writeFileSync(HIGHSCORE_FILE, JSON.stringify({ name, score }));
}

app.get('/highscore', (req, res) => {
    res.json(getHighscore());
});

app.post('/highscore', (req, res) => {
    const { name, score } = req.body;
    const current = getHighscore();
    if (typeof score !== 'number' || !name) {
        return res.status(400).json({ error: 'Ungültige Daten' });
    }
    if (score > current.score) {
        saveHighscore(name, score);
        return res.json({ success: true });
    }
    res.json({ success: false });
});

app.listen(PORT, () => console.log(`Highscore-Server läuft auf Port ${PORT}`));
