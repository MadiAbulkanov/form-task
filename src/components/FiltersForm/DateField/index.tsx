// libraries
import React, { type FC } from 'react';
import { TextField } from '@mui/material';

interface DateFieldProps {
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const DateField: FC<DateFieldProps> = ({ name, value, onChange }) => (
  <TextField
    name={name}
    onChange={onChange}
    type="date"
    value={value}
    variant="outlined"
  />
);

export default DateField;
