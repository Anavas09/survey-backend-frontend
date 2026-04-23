import React from 'react';
import { FormControl, Select, MenuItem } from '@mui/material';

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

const DropdownInput: React.FC<Props> = ({ value, onChange, options }) => (
  <FormControl fullWidth>
    <Select
      value={value || ''}
      onChange={(e) => onChange(e.target.value as string)}
      displayEmpty
    >
      <MenuItem value="" disabled>Selecciona una opción</MenuItem>
      {options.map((opt) => (
        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
      ))}
    </Select>
  </FormControl>
);

export default DropdownInput;
