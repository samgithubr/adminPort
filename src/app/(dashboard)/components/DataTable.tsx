"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
  Chip,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useState } from "react";

type Column = {
  key: string;
  label: string;
};

type Props = {
  rows: any[];
  columns: Column[];
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  onView?: (row: any) => void;
};

export default function DataTable({
  rows,
  columns,
  onEdit,
  onDelete,
  onView,
}: Props) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const statusChip = (status: string) => {
    const color =
      status === "active" ? "success" : status === "inactive" ? "error" : "warning";

    return <Chip size="small" label={status} color={color as any} />;
  };

  return (
    <Box>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key}>
                <Typography fontWeight={600}>{col.label}</Typography>
              </TableCell>
            ))}
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {paginatedRows.map((row) => (
            <TableRow key={row._id} hover>
              {columns.map((col) => (
                <TableCell key={col.key}>
                  {col.key === "status"
                    ? statusChip(row[col.key])
                    : row[col.key]}
                </TableCell>
              ))}

              <TableCell align="right">
                <Stack direction="row" spacing={1} justifyContent="flex-end">
                  <IconButton onClick={() => onView?.(row)}>
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                  <IconButton onClick={() => onEdit?.(row)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => onDelete?.(row)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(_, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value));
          setPage(0);
        }}
      />
    </Box>
  );
}
