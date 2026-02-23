"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Paper,
} from "@mui/material";

export interface Column<T> {
    key: keyof T | string;
    label: string;
    render?: (row: T) => React.ReactNode;
}

interface Props<T> {
    columns: Column<T>[];
    rows: T[];
}

export default function ReusableTable<T>({
    columns,
    rows,
}: Props<T>) {
    return (
        <Paper sx={{ borderRadius: 3 }}>
            <Table>
                <TableHead>
                    <TableRow>
                        {columns.map((col) => (
                            <TableCell key={col.label}>{col.label}</TableCell>
                        ))}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {rows.map((row: any, i) => (
                        <TableRow key={i}>
                            {columns.map((col) => (
                                <TableCell key={col.label}>
                                    {col.render
                                        ? col.render(row)
                                        : row[col.key as keyof T]}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Paper>
    );
}
