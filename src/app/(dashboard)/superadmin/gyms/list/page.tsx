"use client";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DataTable from "../../../components/DataTable";

export default function GymsListPage() {
  const router = useRouter();

  const [gyms, setGyms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any>(null);

  /* ================= Fetch ================= */
  const fetchGyms = async () => {
    setLoading(true);
    const res = await fetch("/api/gyms/get", { credentials: "include" });
    const data = await res.json();
    setGyms(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchGyms();
  }, []);

  /* ================= Delete ================= */
  const handleDelete = async (gym: any) => {
    if (!confirm("Delete this gym?")) return;

    await fetch(`/api/gyms/${gym._id}`, {
      method: "DELETE",
    });

    fetchGyms();
  };

  /* ================= Columns ================= */
  const columns = [
    { key: "gymname", label: "Gym" },
    { key: "ownername", label: "Owner" },
    { key: "gymemail", label: "Email" },
    { key: "gymphone", label: "Phone" },
    { key: "status", label: "Status" },
  ];

  const filtered = gyms.filter((g) =>
    g.gymname.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= UI ================= */
  return (
    <Stack spacing={3}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="h5" fontWeight={700}>
          Gyms
        </Typography>

        <Button
          variant="contained"
          onClick={() => router.push("/superadmin/gyms/create")}
        >
          + Add Gym
        </Button>
      </Stack>

      <Card sx={{ borderRadius: 4, boxShadow: "0 6px 25px rgba(0,0,0,0.06)" }}>
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={3}>
            <TextField
              size="small"
              placeholder="Search gym..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading ? (
              <CircularProgress />
            ) : (
              <DataTable
                rows={filtered}
                columns={columns}
                onView={(row) => setSelected(row)}
                onEdit={(row) =>
                  router.push(`/superadmin/gyms/update/${row.gymId}`)
                }
                onDelete={handleDelete}
              />
            )}
          </Stack>
        </CardContent>
      </Card>

      {/* ===== View Modal ===== */}
      <Dialog open={!!selected} onClose={() => setSelected(null)} fullWidth>
        <DialogTitle>Gym Details</DialogTitle>
        <DialogContent dividers>
          {selected && (
            <Stack spacing={1}>
              <Typography><b>Name:</b> {selected.gymname}</Typography>
              <Typography><b>Owner:</b> {selected.ownername}</Typography>
              <Typography><b>Email:</b> {selected.gymemail}</Typography>
              <Typography><b>Phone:</b> {selected.gymphone}</Typography>
              <Typography><b>Address:</b> {selected.gymadress}</Typography>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
