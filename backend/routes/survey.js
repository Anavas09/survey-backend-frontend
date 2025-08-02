const express = require('express');
const router = express.Router();
const { getSurveys, submitSurveyAnswers } = require('../controllers/surveyController');

router.get('/', getSurveys);
router.post('/answers', submitSurveyAnswers);

module.exports = router;
