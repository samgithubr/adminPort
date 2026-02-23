"use client";

import {
  Box,
  TextField,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Stack,
  Divider,
  InputAdornment,
  Snackbar,
  Alert,
  CircularProgress,
  Chip,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LockIcon from "@mui/icons-material/Lock";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateGymPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    gymname: "",
    ownername: "",
    gymemail: "",
    owneremail: "",
    gymphone: "",
    ownerphone: "",
    gymadress: "",
    password: "",
    confirmPassword: "",
  });

  const [toast, setToast] = useState({
    open: false,
    message: "",
    type: "success" as "success" | "error",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (form.password !== form.confirmPassword) {
      setToast({
        open: true,
        message: "Passwords do not match",
        type: "error",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/gyms/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setToast({
          open: true,
          message: data.message || "Failed to create gym",
          type: "error",
        });
        return;
      }

      setToast({
        open: true,
        message: "Gym created successfully 🎉",
        type: "success",
      });

      setTimeout(() => router.push("/dashboard"), 1200);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#eef2f7,#e3ebf7)",
        p: 4,
      }}
    >
      <Box maxWidth="1300px" mx="auto">
        {/* Header Section */}
        <Stack spacing={1} mb={4}>
          <Typography variant="h4" fontWeight={700}>
            Add New Gym
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Register a new gym and assign owner credentials.
          </Typography>
        </Stack>

        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <Stack spacing={4}>
              {/* ---------------- Gym Information ---------------- */}
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6" fontWeight={600}>
                  Gym Information
                </Typography>
                <Chip label="Required" color="primary" size="small" />
              </Stack>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Gym Name"
                    name="gymname"
                    value={form.gymname}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <BusinessIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Gym Email"
                    name="gymemail"
                    value={form.gymemail}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Gym Phone"
                    name="gymphone"
                    value={form.gymphone}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Gym Address"
                    name="gymadress"
                    value={form.gymadress}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              <Divider />

              {/* ---------------- Owner Information ---------------- */}
              <Typography variant="h6" fontWeight={600}>
                Owner Information
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Owner Name"
                    name="ownername"
                    value={form.ownername}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Owner Email"
                    name="owneremail"
                    value={form.owneremail}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label="Owner Phone"
                    name="ownerphone"
                    value={form.ownerphone}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              <Divider />

              {/* ---------------- Security ---------------- */}
              <Typography variant="h6" fontWeight={600}>
                Account Security
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    type="password"
                    fullWidth
                    label="Password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    type="password"
                    fullWidth
                    label="Confirm Password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon fontSize="small" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>

              {/* Submit */}
              <Box textAlign="right" mt={2}>
                <Button
                  variant="contained"
                  size="large"
                  disabled={loading}
                  onClick={handleSubmit}
                  sx={{
                    px: 6,
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  {loading ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : (
                    "Create Gym"
                  )}
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={toast.type}
          variant="filled"
          onClose={() => setToast({ ...toast, open: false })}
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
