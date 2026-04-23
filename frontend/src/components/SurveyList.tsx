import React, { useState } from 'react';
import { useSurveys } from '../hooks/useSurveys';
import { formatSurveyDate } from '../utils/utils';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import type { Survey } from '../types/survey';
import SurveyQuestions from './SurveyQuestions';

const SurveyList: React.FC = () => {
  const { data, isLoading, error } = useSurveys();
  const surveys: Survey[] = Array.isArray(data) ? data : [];
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error al cargar encuestas</Alert>;

  return (
    <div>
      <Typography variant="h4" gutterBottom>Encuestas</Typography>
      <List>
        {surveys.map((survey) => (
          <ListItem key={survey.id} disablePadding>
            <ListItemButton selected={selectedId === survey.id} onClick={() => setSelectedId(survey.id)}>
              <ListItemText
                primary={survey.title}
                secondary={formatSurveyDate(survey.date)}
                slotProps={{
                  primary: { sx: { fontWeight: selectedId === survey.id ? 'bold' : 'normal' } },
                }}
                //primaryTypographyProps={{ fontWeight: selectedId === survey.id ? 'bold' : 'normal' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      {selectedId && (
        <SurveyQuestions
          questions={surveys.find(s => s.id === selectedId)?.questions || []}
          surveyId={selectedId}
          onComplete={() => alert('Respuestas enviadas al servidor (mock)')}
        />
      )}
    </div>
  );
};

export default SurveyList;
