"use client";

import {
  Box,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type GymForm = {
  gymname: string;
  ownername: string;
  gymemail: string;
  owneremail: string;
  gymphone: string;
  ownerphone: string;
  gymadress: string;
};

export default function UpdateGymPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<GymForm>({
    gymname: "",
    ownername: "",
    gymemail: "",
    owneremail: "",
    gymphone: "",
    ownerphone: "",
    gymadress: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // ========================
  // Fetch Gym Data
  // ========================
  useEffect(() => {
    const loadGym = async () => {
      try {
        const res = await fetch(`/api/gyms/${id}`);
        const data = await res.json();
        setForm(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadGym();
  }, [id]);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setSuccess(false);

      const res = await fetch(`/api/gyms/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Update failed");

      setSuccess(true);

      setTimeout(() => {
        router.push("/superadmin/gyms/list");
      }, 1200);
    } catch (err) {
      alert("Failed to update gym");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth={1100} mx="auto">
      {/* Header Section */}
      <Stack spacing={1} mb={3}>
        <Typography variant="h4" fontWeight={700}>
          Update Gym
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Modify gym and owner information
        </Typography>
      </Stack>

      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 6px 30px rgba(0,0,0,0.05)",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={4}>
            {success && (
              <Alert severity="success">
                Gym updated successfully 🎉
              </Alert>
            )}

            <Box>
              <Typography variant="h6" fontWeight={600}>
                Gym Details
              </Typography>
              <Divider sx={{ mt: 1 }} />
            </Box>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Gym Name"
                  name="gymname"
                  value={form.gymname}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Owner Name"
                  name="ownername"
                  value={form.ownername}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Gym Email"
                  name="gymemail"
                  value={form.gymemail}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Owner Email"
                  name="owneremail"
                  value={form.owneremail}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Gym Phone"
                  name="gymphone"
                  value={form.gymphone}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Owner Phone"
                  name="ownerphone"
                  value={form.ownerphone}
                  onChange={handleChange}
                  size="small"
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Gym Address"
                  name="gymadress"
                  value={form.gymadress}
                  onChange={handleChange}
                  size="small"
                  multiline
                  rows={3}
                />
              </Grid>
            </Grid>

            <Box display="flex" justifyContent="flex-end" gap={2}>
              <Button
                variant="outlined"
                onClick={() => router.push("/superadmin/gyms/list")}
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={submitting}
                sx={{ px: 4, fontWeight: 600 }}
              >
                {submitting ? (
                  <CircularProgress size={22} color="inherit" />
                ) : (
                  "Update Gym"
                )}
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
