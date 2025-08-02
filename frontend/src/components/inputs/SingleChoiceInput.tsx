import React from 'react';
import { FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material';

interface Props {
  value: string;
  onChange: (value: string) => void;
  name: string;
  options: string[];
}

const SingleChoiceInput: React.FC<Props> = ({ value, onChange, name, options }) => (
  <FormControl component="fieldset">
    <RadioGroup
      name={name}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
      ))}
    </RadioGroup>
  </FormControl>
);

export default SingleChoiceInput;
