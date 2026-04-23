import React from 'react';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs, { type Dayjs } from 'dayjs';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TimeInput: React.FC<Props> = ({ value, onChange }) => (
  <TimePicker
    value={value ? dayjs(value, 'HH:mm') : null}
    onChange={(time: Dayjs | null) => onChange(time ? time.format('HH:mm') : '')}
    slotProps={{ textField: { fullWidth: true, variant: 'outlined' } }}
  />
);

export default TimeInput;
