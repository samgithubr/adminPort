"use client";

import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Stack,
  Button,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  MenuItem,
  Grid,
  Chip,
  InputAdornment,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LockResetIcon from "@mui/icons-material/LockReset";

/* ======================================================
   TYPES
====================================================== */

type Role = "SUPER_ADMIN" | "ADMIN" | "STAFF";
type Status = "Active" | "Blocked";

type Admin = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  lastLogin: string;
};

/* ======================================================
   MOCK DATA (replace with API later)
====================================================== */

const mockAdmins: Admin[] = [
  {
    id: 1,
    name: "John Carter",
    email: "john@gymcloud.com",
    role: "SUPER_ADMIN",
    status: "Active",
    lastLogin: "10 Feb 2026",
  },
  {
    id: 2,
    name: "Sara Smith",
    email: "sara@gymcloud.com",
    role: "ADMIN",
    status: "Active",
    lastLogin: "09 Feb 2026",
  },
  {
    id: 3,
    name: "Mike Lee",
    email: "mike@gymcloud.com",
    role: "STAFF",
    status: "Blocked",
    lastLogin: "05 Feb 2026",
  },
];

/* ======================================================
   SMALL COMPONENTS
====================================================== */

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
      }}
    >
      <Typography fontSize={13} color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h6" fontWeight={700}>
        {value}
      </Typography>
    </Paper>
  );
}

function roleColor(role: Role) {
  if (role === "SUPER_ADMIN") return "error";
  if (role === "ADMIN") return "primary";
  return "default";
}

function statusColor(status: Status) {
  return status === "Active" ? "success" : "warning";
}

/* ======================================================
   PAGE
====================================================== */

export default function AdminsPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");

  /* =============================
     Filtering (API-ready logic)
  ============================== */

  const filteredAdmins = useMemo(() => {
    return mockAdmins.filter((a) => {
      const matchSearch =
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.email.toLowerCase().includes(search.toLowerCase());

      const matchRole = role === "All" ? true : a.role === role;

      return matchSearch && matchRole;
    });
  }, [search, role]);

  const stats = {
    total: mockAdmins.length,
    super: mockAdmins.filter((a) => a.role === "SUPER_ADMIN").length,
    admin: mockAdmins.filter((a) => a.role === "ADMIN").length,
    staff: mockAdmins.filter((a) => a.role === "STAFF").length,
  };

  /* ================================================= */

  return (
    <Box p={3}>
      {/* ==================================================
          HEADER
      ================================================== */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Admin & Staff Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage provider users and access permissions
          </Typography>
        </Box>

        <Button variant="contained" startIcon={<AddIcon />}>
          Add Admin
        </Button>
      </Stack>

      {/* ==================================================
          STATS
      ================================================== */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Total Users" value={stats.total} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Super Admins" value={stats.super} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Admins" value={stats.admin} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Staff" value={stats.staff} />
        </Grid>
      </Grid>

      {/* ==================================================
          FILTER BAR
      ================================================== */}
      <Paper
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 3,
          boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
        }}
      >
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: 280 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            size="small"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            sx={{ width: 200 }}
          >
            <MenuItem value="All">All Roles</MenuItem>
            <MenuItem value="SUPER_ADMIN">Super Admin</MenuItem>
            <MenuItem value="ADMIN">Admin</MenuItem>
            <MenuItem value="STAFF">Staff</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {/* ==================================================
          TABLE
      ================================================== */}
      <Paper
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.100" }}>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Last Login</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredAdmins.map((a) => (
              <TableRow key={a.id} hover>
                <TableCell>{a.name}</TableCell>

                <TableCell>{a.email}</TableCell>

                <TableCell>
                  <Chip
                    label={a.role}
                    size="small"
                    color={roleColor(a.role)}
                  />
                </TableCell>

                <TableCell>
                  <Chip
                    label={a.status}
                    size="small"
                    color={statusColor(a.status)}
                  />
                </TableCell>

                <TableCell>{a.lastLogin}</TableCell>

                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button size="small" startIcon={<EditIcon />}>
                      Edit
                    </Button>

                    <Button size="small" startIcon={<LockResetIcon />}>
                      Reset
                    </Button>

                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}

            {filteredAdmins.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No admins found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
