// libraries
import React, { type FC } from 'react';
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  FormLabel,
} from '@mui/material';
// components
import { PRODUCT_TYPES } from 'components/FiltersForm/config';
// helpers
import type { Filters, ProductType } from 'helpers/types';

interface CheckboxGroupProps {
  values: Filters;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const CheckboxGroup: FC<CheckboxGroupProps> = ({ values, onChange }) => (
  <FormGroup>
    <FormLabel>Тип продукта:</FormLabel>
    {PRODUCT_TYPES.map((type: ProductType) => (
      <FormControlLabel
        key={type}
        control={(
          <Checkbox
            checked={values.types.includes(type)}
            name="types"
            onChange={onChange}
            value={type}
          />
        )}
        label={type}
      />
    ))}
  </FormGroup>
);

export default CheckboxGroup;
