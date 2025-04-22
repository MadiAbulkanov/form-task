// libraries
import type { Theme } from '@mui/material';

export function getStyles(value: string, name: string[], themeVal: Theme) {
  return {
    fontWeight: name.includes(value)
      ? themeVal.typography.fontWeightMedium
      : themeVal.typography.fontWeightRegular,
  };
}
