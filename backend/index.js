require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());


// Middleware personalizado
const customLogger = require('./middlewares/customLogger');
app.use(customLogger);


// Rutas encuestas
const surveyRoutes = require('./routes/survey');
app.use('/api/surveys', surveyRoutes);
// Endpoint para respuestas (POST)
app.use('/api/survey-answers', surveyRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend proxy escuchando en puerto ${PORT}`);
});
