// libraries
import { type FC } from 'react';
import { TextField } from '@mui/material';
// components
import CategorySelect from 'components/FiltersForm/CategorySelect';
import CheckboxGroup from 'components/FiltersForm/CheckboxGroup';
import DateField from 'components/FiltersForm/DateField';
import StatusRadioGroup from 'components/FiltersForm/RadioGroup';
// helpers
import type { Filters } from 'helpers/types';

// libraries
import { Form, Formik, type FormikProps } from 'formik';

interface FiltersFormProps {
  onFiltersChange: (filters: Filters) => void;
  onFiltersReset: (filters: Filters) => void;
}

const FiltersForm: FC<FiltersFormProps> = ({ onFiltersChange, onFiltersReset }) => {
  const initialValues: Filters = {
    status: '',
    category: [],
    types: [],
    fullName: '',
    dateFrom: '',
    dateTo: '',
  };

  return (
    <Formik initialValues={initialValues} onSubmit={onFiltersChange}>
      {({ values, handleChange, resetForm }: FormikProps<Filters>) => (
        <Form className="filters-form">
          <CheckboxGroup onChange={handleChange} values={values} />
          <StatusRadioGroup onChange={handleChange} values={values} />
          <CategorySelect onChange={handleChange} values={values} />
          <TextField label="Название" name="fullName" onChange={handleChange} value={values.fullName} variant="outlined" />
          <DateField name="dateFrom" onChange={handleChange} value={values.dateFrom} />
          <DateField name="dateTo" onChange={handleChange} value={values.dateTo} />
          <div className="buttons-wrap">
            <button
              className=" button reset-button"
              onClick={() => {
                resetForm();
                onFiltersReset(initialValues);
              }}
            >
              Сбросить
            </button>
            <button className="button submit-button" type="submit">Применить</button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FiltersForm;
