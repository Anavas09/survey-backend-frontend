import React from 'react';
import { FormControl, Select, MenuItem } from '@mui/material';

interface Props {
  value: string | number;
  onChange: (value: string | number) => void;
}

const RatingInput: React.FC<Props> = ({ value, onChange }) => (
  <FormControl fullWidth>
    <Select
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      displayEmpty
    >
      <MenuItem value="" disabled>Selecciona una opción</MenuItem>
      {[1,2,3,4,5].map((n) => (
        <MenuItem key={n} value={n}>{n} ⭐</MenuItem>
      ))}
    </Select>
  </FormControl>
);

export default RatingInput;
