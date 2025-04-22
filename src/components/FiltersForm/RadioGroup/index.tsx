// libraries
import React, { type FC } from 'react';
import {
  FormControl,
  FormControlLabel,
  FormLabel, Radio, RadioGroup,
} from '@mui/material';
// components
import { PRODUCT_STATUSES } from 'components/FiltersForm/config';
// helpers
import type { Filters, ProductStatus } from 'helpers/types';

interface StatusRadioGroupProps {
  values: Filters;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const StatusRadioGroup: FC<StatusRadioGroupProps> = ({ values, onChange }) => (
  <FormControl>
    <FormLabel>Cтатус:</FormLabel>
    <RadioGroup
      name="status"
      onChange={onChange}
      row
      value={values.status}
    >
      {PRODUCT_STATUSES.map((item: ProductStatus) => (
        <FormControlLabel key={item} control={<Radio />} label={item} value={item} />
      ))}
    </RadioGroup>
  </FormControl>
);

export default StatusRadioGroup;
