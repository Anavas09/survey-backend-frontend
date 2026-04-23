import React from 'react';
import { Box, Button, Typography } from '@mui/material';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const LinearScaleInput: React.FC<Props> = ({ value, onChange, min = 0, max = 10 }) => {
  const steps = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
        {steps.map((n) => (
          <Button
            key={n}
            variant={value === n ? 'contained' : 'outlined'}
            size="small"
            onClick={() => onChange(n)}
            sx={{ minWidth: 40 }}
          >
            {n}
          </Button>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
        <Typography variant="caption">{min} = Nada probable</Typography>
        <Typography variant="caption">{max} = Muy probable</Typography>
      </Box>
    </Box>
  );
};

export default LinearScaleInput;
