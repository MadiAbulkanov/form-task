// helpers
import type { TableHeaderCell } from 'helpers/types';

export const TABLE_HEADER_CELLS: TableHeaderCell[] = [
  { key: 'id', label: 'ID', isSortable: true },
  { key: 'fullName', label: 'Название', isSortable: true },
  { key: 'date', label: 'Дата', isSortable: true },
  { key: 'status', label: 'Статус' },
  { key: 'description', label: 'Описание' },
  { key: 'type', label: 'Тип продукта' },
  { key: 'category', label: 'Категория' },
];

export const TEN_ROWS = 10;

const TWENTY_FIVE_ROWS = 25;
const FIFTY_ROWS = 50;

export const ROWS_PER_PAGE = [
  TEN_ROWS,
  TWENTY_FIVE_ROWS,
  FIFTY_ROWS,
];
