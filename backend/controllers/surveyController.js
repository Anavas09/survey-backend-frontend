const axios = require('axios');

exports.getSurveys = async (req, res) => {
  try {
    const response = await axios.get(process.env.REAL_API_URL + '/surveys');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error consultando el backend real' });
  }
};

exports.submitSurveyAnswers = async (req, res) => {
  const { surveyId, answers } = req.body;
  if (!surveyId || !answers) {
    return res.status(400).json({ error: 'Datos incompletos' });
  }
  // Aquí podrías guardar en base de datos o reenviar a otro servicio
  // Simulación de guardado
  res.json({ success: true });
};
