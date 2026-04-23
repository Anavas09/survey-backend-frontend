import React from 'react';
import { Box, Slider, Typography } from '@mui/material';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const SliderInput: React.FC<Props> = ({ value, onChange, min = 1, max = 10 }) => (
  <Box sx={{ px: 2 }}>
    <Slider
      value={value || min}
      min={min}
      max={max}
      step={1}
      marks
      valueLabelDisplay="auto"
      onChange={(_, v) => onChange(v as number)}
    />
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Typography variant="caption">{min}</Typography>
      <Typography variant="caption">{max}</Typography>
    </Box>
  </Box>
);

export default SliderInput;
