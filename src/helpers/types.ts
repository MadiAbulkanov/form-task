export type ProductType = 'Тип A' | 'Тип B';

export type ProductStatus = 'Активен' | 'Неактивен';

export type ProductCategory = 'Электроника' | 'Мебель';

export interface Data {
  id: number,
  fullName: string,
  date: string,
  status: ProductStatus,
  category: ProductCategory,
  description: string,
  type: ProductType,
}

export interface Filters {
  status: ProductStatus | '',
  category: ProductCategory[],
  types: ProductType[],
  fullName: string,
  dateFrom: string,
  dateTo: string,
}

export interface TableHeaderCell {
  key: keyof Data;
  label: string;
  isSortable?: boolean;
}

export interface SortState {
  field: keyof Data;
  order: 'asc' | 'desc';
}
