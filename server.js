const express = require('express');
const app = express();

app.use(express.json());

app.get('/api/status', (req, res) => {
    res.json({
        status: 'active',
        thermal: 'running',
        smoke: 'safe'
    });
});

app.listen(3000, () => {
    console.log('RentSecure API Running');
});