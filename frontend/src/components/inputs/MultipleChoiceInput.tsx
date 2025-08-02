import React from 'react';
import { FormControl, FormControlLabel, Checkbox, Box } from '@mui/material';

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  options: string[];
}

const MultipleChoiceInput: React.FC<Props> = ({ value, onChange, options }) => (
  <FormControl component="fieldset">
    <Box>
      {options.map((opt) => (
        <FormControlLabel
          key={opt}
          control={
            <Checkbox
              checked={value.includes(opt)}
              onChange={(e) => {
                if (e.target.checked) {
                  onChange([...value, opt]);
                } else {
                  onChange(value.filter((v) => v !== opt));
                }
              }}
            />
          }
          label={opt}
        />
      ))}
    </Box>
  </FormControl>
);

export default MultipleChoiceInput;
