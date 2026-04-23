import React from 'react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { type Dayjs } from 'dayjs';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const DateInput: React.FC<Props> = ({ value, onChange }) => (
  <DatePicker
    value={value ? dayjs(value) : null}
    onChange={(date: Dayjs | null) => onChange(date ? date.format('YYYY-MM-DD') : '')}
    slotProps={{ textField: { fullWidth: true, variant: 'outlined' } }}
  />
);

export default DateInput;
