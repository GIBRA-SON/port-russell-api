const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/auth', require('./routes/auth'));   // ✅ corrigé
app.use('/users', require('./routes/users'));
app.use('/catways', require('./routes/catway'));
app.use('/reservations', require('./routes/reservations'));

app.get('/', (req, res) => {
  res.send('API OK');
});

module.exports = app;