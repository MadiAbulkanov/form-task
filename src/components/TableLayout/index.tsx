// libraries
import { type FC, useEffect, useState } from 'react';
import axios from 'axios';
// components
import FiltersForm from 'components/FiltersForm';
import TableSection from 'components/Table';
// helpers
import type { Data, Filters } from 'helpers/types';

const API_URL = '/data.json';

const TableLayout: FC = () => {
  const [data, setData] = useState<Data[]>([]);
  const [filteredData, setFilteredData] = useState<Data[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_URL);

        setData(response.data.products);
        setFilteredData(response.data.products);
      } catch (error) {
        throw new Error('Ошибка при загрузке данных:', error);
      }
    };

    fetchData();
  }, []);

  const handleFiltersChange = (filters: Filters) => {
    const searchTerm = filters.fullName.toLowerCase();

    const result = data.filter((item: Data) => {
      const isMatchesStatus = (!filters.status) || (item.status === filters.status);
      const isMatchesCategory = (filters.category.length === 0) || (filters.category.includes(item.category));
      const isMatchesTypes = (filters.types.length === 0) || (filters.types.includes(item.type));
      const isMatchesFullName = (!filters.fullName) || (item.fullName.toLowerCase().includes(searchTerm));
      const isMatchesDateRange = (!filters.dateFrom || (item.date >= filters.dateFrom))
        && (!filters.dateTo || (item.date <= filters.dateTo));

      return (
        isMatchesStatus
        && isMatchesCategory
        && isMatchesTypes
        && isMatchesFullName
        && isMatchesDateRange
      );
    });

    setFilteredData(result);
  };

  return (
    <>
      <FiltersForm onFiltersChange={handleFiltersChange} onFiltersReset={handleFiltersChange} />
      <TableSection data={filteredData} />
    </>
  );
};

export default TableLayout;
