const express = require('express');
const helmet = require('helmet');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

app.use(helmet());
app.use(express.json());

app.use('/api', apiRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

module.exports = app;
