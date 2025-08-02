import React from 'react';
import { TextField } from '@mui/material';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const OpenInput: React.FC<Props> = ({ value, onChange }) => (
  <TextField
    fullWidth
    variant="outlined"
    value={value || ''}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Respuesta abierta"
  />
);

export default OpenInput;
