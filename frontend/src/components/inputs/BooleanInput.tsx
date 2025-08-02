import React from 'react';
import { FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material';

interface Props {
  value: string;
  onChange: (value: string) => void;
  name: string;
}

const BooleanInput: React.FC<Props> = ({ value, onChange, name }) => (
  <FormControl component="fieldset">
    <RadioGroup
      row
      name={name}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
    >
      <FormControlLabel value="Sí" control={<Radio />} label="Sí" />
      <FormControlLabel value="No" control={<Radio />} label="No" />
    </RadioGroup>
  </FormControl>
);

export default BooleanInput;
