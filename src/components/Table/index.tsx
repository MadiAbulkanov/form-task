// libraries
import { type FC, useMemo, useState } from 'react';
import {
  Paper, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TableSortLabel,
} from '@mui/material';
import Table from '@mui/material/Table';
// components
import { ROWS_PER_PAGE, TABLE_HEADER_CELLS, TEN_ROWS } from 'components/Table/config';
// helpers
import type { Data, SortState, TableHeaderCell } from 'helpers/types';

interface TableSectionProps {
  data: Data[];
}

const TableSection: FC<TableSectionProps> = ({ data }) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(TEN_ROWS);
  const [sort, setSort] = useState<SortState>({
    field: 'id',
    order: 'asc',
  });

  const sortedData = useMemo(() => [...data].sort((a, b) => {
    const aValue = a[sort.field];
    const bValue = b[sort.field];

    if (aValue < bValue) {
      return (sort.order === 'asc') ? -1 : 1;
    }
    if (aValue > bValue) {
      return (sort.order === 'asc') ? 1 : -1;
    }

    return 0;
  }), [data, sort]);
  const paginatedData: Data[] = sortedData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleSort = (field: keyof Data) => {
    setSort((prev) => ({
      field,
      order: ((prev.field === field) && (prev.order === 'asc')) ? 'desc' : 'asc',
    }));
  };

  const handleChangePage: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void = (_event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    setRowsPerPage(parseInt(event.target.value, TEN_ROWS));
    setPage(0);
  };

  const formatDate = (date: string) => {
    const dateInput = new Date(date);

    return dateInput.toLocaleDateString('ru-RU', { year: 'numeric', month: 'numeric', day: 'numeric' });
  };

  return (
    <Paper>
      <TableContainer className="table-container">
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              {TABLE_HEADER_CELLS.map((item: TableHeaderCell) => (
                <TableCell key={item.key}>
                  {item.isSortable ? (
                    <TableSortLabel
                      active={sort.field === item.key}
                      direction={(sort.field === item.key) ? sort.order : 'asc'}
                      onClick={() => handleSort(item.key)}
                    >
                      {item.label}
                    </TableSortLabel>
                  ) : (
                    item.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.fullName}</TableCell>
                <TableCell>{formatDate(item.date)}</TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.category}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={data.length}
        labelRowsPerPage="Строк на странице:"
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={ROWS_PER_PAGE}
      />
    </Paper>
  );
};

export default TableSection;
