import React from 'react';
import type { SurveyQuestion } from '../types/survey';
import OpenInput from './inputs/OpenInput';
import BooleanInput from './inputs/BooleanInput';
import RatingInput from './inputs/RatingInput';
import SingleChoiceInput from './inputs/SingleChoiceInput';
import MultipleChoiceInput from './inputs/MultipleChoiceInput';

type QuestionInputProps = {
  question: SurveyQuestion;
  value: string | string[] | number | boolean;
  onChange: (value: string | string[] | number | boolean) => void;
};

const QuestionInput: React.FC<QuestionInputProps> = ({ question, value, onChange }) => {
  switch (question.type) {
    case 'open':
      return <OpenInput value={typeof value === 'string' ? value : ''} onChange={onChange} />;
    case 'boolean':
      return <BooleanInput value={typeof value === 'string' ? value : ''} onChange={onChange} name={question.id} />;
    case 'rating':
      return <RatingInput value={typeof value === 'number' ? value : typeof value === 'string' ? value : ''} onChange={onChange} />;
    case 'single-choice':
      return <SingleChoiceInput value={typeof value === 'string' ? value : ''} onChange={onChange} name={question.id} options={question.options ?? []} />;
    case 'multiple-choice':
      return <MultipleChoiceInput value={Array.isArray(value) ? value : []} onChange={onChange} options={question.options ?? []} />;
    default:
      return null;
  }
};

export default QuestionInput;
