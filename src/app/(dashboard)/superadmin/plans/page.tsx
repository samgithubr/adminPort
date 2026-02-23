"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Box,
  Typography,
  Stack,
  Button,
  TextField,
  Paper,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
  InputAdornment,
} from "@mui/material";

import {
  Add,
  Edit,
  Delete,
  Search,
  Payments,
} from "@mui/icons-material";

/* ======================================================
   TYPES
====================================================== */

type Plan = {
  id: string;
  name: string;
  price: number;
  durationDays: number;
  activeGymCount: number;
  isActive: boolean;
};

/* ======================================================
   MOCK DATA (replace later with API)
====================================================== */

// const plansData: Plan[] = [
//   {
//     id: 1,
//     name: "Basic",
//     price: 29,
//     durationDays: 30,
//     activeGymCount: 12,
//     isActive: true,
//   },
//   {
//     id: 2,
//     name: "Pro",
//     price: 79,
//     durationDays: 30,
//     activeGymCount: 8,
//     isActive: true,
//   },
//   {
//     id: 3,
//     name: "Enterprise",
//     price: 499,
//     durationDays: 30,
//     activeGymCount: 2,
//     isActive: false,
//   },
// ];

/* ======================================================
   SMALL STAT CARD
====================================================== */

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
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
      <Typography fontWeight={700} variant="h6">
        {value}
      </Typography>
    </Paper>
  );
}

/* ======================================================
   PAGE
====================================================== */

export default function PlansPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  /* ================= Filters ================= */

  /* ================= Fetch ================= */
  const fetchGyms = async () => {
    setLoading(true);
    const res = await fetch("/api/plans", { credentials: "include" });
    const data = await res.json();
    setPlans(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchGyms();
  }, []);

  console.log("all plans : - ", plans)

  const filteredPlans = useMemo(() => {
    return plans.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [plans,search]);

  /* ================= Stats ================= */

  const totalRevenue = plans.reduce(
    (sum, p) => sum + p.price * p.activeGymCount,
    0
  );

  const activePlans = plans.filter((p) => p.isActive === true).length;

  /* ================= UI ================= */

  console.log("filteredPlans : - ",filteredPlans)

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
            Plans Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create and manage subscription plans for gyms
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => router.push("/superadmin/plans/create")}
        >
          Create Plan
        </Button>
      </Stack>

      {/* ==================================================
          KPI CARDS
      ================================================== */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard label="Total Plans" value={plans.length} />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard label="Active Plans" value={activePlans} />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard
            label="Estimated Monthly Revenue"
            value={`$${totalRevenue}`}
          />
        </Grid>
      </Grid>

      {/* ==================================================
          SEARCH BAR
      ================================================== */}
      <TextField
        fullWidth
        placeholder="Search plans..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />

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
              <TableCell>Price</TableCell>
              <TableCell>Duration Days</TableCell>
              <TableCell>Gyms Using</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredPlans.map((plan) => (
              <TableRow key={plan._id} hover>
                <TableCell>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Payments fontSize="small" />
                    <Typography>{plan.name}</Typography>
                  </Stack>
                </TableCell>

                <TableCell>${plan.price}</TableCell>

                <TableCell>{plan.durationDays}</TableCell>

                <TableCell>{plan.activeGymCount}</TableCell>

                <TableCell>
                  <Chip
                    size="small"
                    label={plan.isActive === true ? "active" : "inactive"}
                    color={
                      plan.isActive === true ? "success" : "default"
                    }
                  />
                </TableCell>

                <TableCell align="right">
                  <IconButton
                    onClick={() =>
                      router.push(`/superadmin/plans/update/${plan._id}`)
                    }
                  >
                    <Edit />
                  </IconButton>

                  <IconButton color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
