import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Radio from '@mui/material/Radio';
import Paper from '@mui/material/Paper';

interface Props {
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
  rows: string[];
  cols: string[];
}

const MatrixInput: React.FC<Props> = ({ value, onChange, rows, cols }) => {
  const handleChange = (row: string, col: string) => {
    onChange({ ...value, [row]: col });
  };

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell />
            {cols.map((col) => (
              <TableCell key={col} align="center" sx={{ fontWeight: 600 }}>
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row}>
              <TableCell sx={{ fontWeight: 500 }}>{row}</TableCell>
              {cols.map((col) => (
                <TableCell key={col} align="center">
                  <Radio
                    size="small"
                    checked={value[row] === col}
                    onChange={() => handleChange(row, col)}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default MatrixInput;
