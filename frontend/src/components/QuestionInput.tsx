import React from 'react';
import type { SurveyQuestion } from '../types/survey';
import type { AnswerValue } from '../stores/surveyAnswers';
import OpenInput from './inputs/OpenInput';
import BooleanInput from './inputs/BooleanInput';
import RatingInput from './inputs/RatingInput';
import SingleChoiceInput from './inputs/SingleChoiceInput';
import MultipleChoiceInput from './inputs/MultipleChoiceInput';
import DateInput from './inputs/DateInput';
import SliderInput from './inputs/SliderInput';
import LinearScaleInput from './inputs/LinearScaleInput';
import DropdownInput from './inputs/DropdownInput';
import NumberInput from './inputs/NumberInput';
import TimeInput from './inputs/TimeInput';
import RankingInput from './inputs/RankingInput';
import MatrixInput from './inputs/MatrixInput';

type QuestionInputProps = {
  question: SurveyQuestion;
  value: AnswerValue;
  onChange: (value: AnswerValue) => void;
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
    case 'date':
      return <DateInput value={typeof value === 'string' ? value : ''} onChange={onChange} />;
    case 'slider':
      return <SliderInput value={typeof value === 'number' ? value : question.min ?? 1} onChange={onChange} min={question.min} max={question.max} />;
    case 'linear-scale':
      return <LinearScaleInput value={typeof value === 'number' ? value : -1} onChange={onChange} min={question.min} max={question.max} />;
    case 'dropdown':
      return <DropdownInput value={typeof value === 'string' ? value : ''} onChange={onChange} options={question.options ?? []} />;
    case 'number':
      return <NumberInput value={typeof value === 'number' ? value : 0} onChange={onChange} min={question.min} max={question.max} />;
    case 'time':
      return <TimeInput value={typeof value === 'string' ? value : ''} onChange={onChange} />;
    case 'ranking':
      return <RankingInput value={Array.isArray(value) ? value : []} onChange={onChange} options={question.options ?? []} />;
    case 'matrix':
      return <MatrixInput value={typeof value === 'object' && !Array.isArray(value) && value !== null ? (value as Record<string, string>) : {}} onChange={onChange} rows={question.rows ?? []} cols={question.cols ?? []} />;
    default:
      return null;
  }
};

export default QuestionInput;
