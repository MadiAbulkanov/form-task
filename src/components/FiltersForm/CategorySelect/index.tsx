// libraries
import React, { type FC, type ReactNode } from 'react';
import {
  Box,
  Chip, FormControl,
  InputLabel, MenuItem, OutlinedInput, Select, type SelectChangeEvent, useTheme,
} from '@mui/material';
// components
import { PRODUCT_CATEGORIES } from 'components/FiltersForm/config';
// helpers
import { getStyles } from 'helpers/styles';
import type { Filters, ProductCategory } from 'helpers/types';

interface CategorySelectProps {
  values: Filters;
  onChange: (event: SelectChangeEvent<ProductCategory[]>, child: ReactNode) => void;
}

const CategorySelect: FC<CategorySelectProps> = ({ values, onChange }) => {
  const theme = useTheme();

  return (
    <FormControl className="filter-form">
      <InputLabel>Категория</InputLabel>
      <Select
        id="category-select"
        input={<OutlinedInput label="Категория" />}
        labelId="category-label"
        multiple
        name="category"
        onChange={onChange}
        renderValue={(selected: ProductCategory[]) => (
          <Box>
            {selected.map((value: ProductCategory) => (
              <Chip key={value} label={value} />
            ))}
          </Box>
        )}
        value={values.category}
      >
        {PRODUCT_CATEGORIES.map((category: ProductCategory) => (
          <MenuItem
            key={category}
            style={getStyles(category, values.category, theme)}
            value={category}
          >
            {category}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CategorySelect;
