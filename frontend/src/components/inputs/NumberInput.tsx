import React from 'react';
import TextField from '@mui/material/TextField';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const NumberInput: React.FC<Props> = ({ value, onChange, min, max }) => (
  <TextField
    type="number"
    value={value === 0 ? '' : value}
    onChange={(e) => onChange(Number(e.target.value))}
    inputProps={{ min, max }}
    fullWidth
    variant="outlined"
  />
);

export default NumberInput;
