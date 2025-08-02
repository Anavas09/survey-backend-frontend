import React, { useState } from 'react';
import type { SurveyQuestion } from '../types/survey';
import { useSurveyAnswers } from '../stores/surveyAnswers';
import axios from 'axios';
import { Box, Typography, Button, CircularProgress, FormLabel } from '@mui/material';

import QuestionInput from './QuestionInput';

interface Props {
  questions: SurveyQuestion[];
  surveyId: string;
  onComplete: () => void;
}

const SurveyQuestions: React.FC<Props> = ({ questions, surveyId, onComplete }) => {
  const [page, setPage] = useState(0);
  const answers = useSurveyAnswers((state) => state.answers[surveyId]?.answers || {});
  const setAnswer = useSurveyAnswers((state) => state.setAnswer);
  const markCompleted = useSurveyAnswers((state) => state.markCompleted);
  const [sending, setSending] = useState(false);

  const current = questions[page];
  const isLast = page === questions.length - 1;

  const handleChange = (value: string | string[] | number | boolean) => {
    setAnswer(surveyId, current.id, value);
  };

  const isAnswered = answers[current.id] !== undefined && answers[current.id] !== '';

  // Validar todas las obligatorias respondidas
  const allRequiredAnswered = questions
    .filter((q) => q.required)
    .every((q) => answers[q.id] !== undefined && answers[q.id] !== '');

  const handleNext = async () => {
    if (!isAnswered) return;
    if (isLast) {
      if (allRequiredAnswered) {
        setSending(true);
        try {
          await axios.post('/api/survey-answers', {
            surveyId,
            answers,
          });
          markCompleted(surveyId);
          onComplete();
        } catch {
          alert('Error enviando respuestas');
        } finally {
          setSending(false);
        }
      } else {
        alert('Responde todas las preguntas obligatorias');
      }
    } else {
      setPage((p) => p + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  return (
    <Box mt={2} mb={2}>
      <Typography variant="h6">Pregunta {page + 1} de {questions.length}</Typography>
      <Box mb={2}>
        <FormLabel component="legend">
          <strong>{current.text}{current.required ? ' *' : ''}</strong>
        </FormLabel>
        <Box mt={1}>
          <QuestionInput question={current} value={answers[current.id]} onChange={handleChange} />
        </Box>
      </Box>
      <Box display="flex" gap={2}>
        <Button variant="outlined" onClick={handlePrev} disabled={page === 0 || sending}>Atrás</Button>
        <Button variant="contained" color="primary" onClick={handleNext} disabled={!isAnswered || sending}>
          {isLast ? (sending ? <CircularProgress size={20} /> : 'Finalizar') : 'Siguiente'}
        </Button>
      </Box>
    </Box>
  );
};

export default SurveyQuestions;
