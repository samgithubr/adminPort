"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Stack,
  Divider,
  Chip,
  Grid,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const PageWrapper = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #eef2f7 0%, #d9e4f5 100%)",
  padding: theme.spacing(6, 2),
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  borderRadius: 24,
  boxShadow: "0 25px 60px rgba(0,0,0,0.08)",
}));

const PreviewCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 24,
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  minHeight: 320,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
}));

export default function UpdatePlanPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    price: "",
    durationDays: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchPlan = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/plans/${id}`
        );
        const data = await res.json();

        setForm({
          name: data.name || "",
          price: data.price || "",
          durationDays: data.durationDays || "",
          description: data.description || "",
        });
      } catch (err) {
        setError("Failed to load plan");
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch(
        `http://localhost:5000/plans/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            price: Number(form.price),
            durationDays: Number(form.durationDays),
            description: form.description,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to update plan");

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <PageWrapper>
        <Box display="flex" justifyContent="center" mt={20}>
          <CircularProgress size={50} />
        </Box>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container maxWidth="lg">
        <Stack spacing={1} mb={5}>
          <Typography variant="h3" fontWeight={700}>
            Update Plan
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Modify existing subscription plan details.
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {/* LEFT SIDE FORM */}
          <Grid size={{ xs: 12, md: 7 }}>
            <StyledPaper>
              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={600}>
                  Plan Details
                </Typography>
                <Chip label="Edit Mode" color="warning" />
              </Stack>

              <form onSubmit={handleUpdate}>
                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Plan Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Price (₹)"
                        name="price"
                        type="number"
                        value={form.price}
                        onChange={handleChange}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Duration (Days)"
                        name="durationDays"
                        type="number"
                        value={form.durationDays}
                        onChange={handleChange}
                        required
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                  />

                  {error && <Alert severity="error">{error}</Alert>}
                  {success && (
                    <Alert severity="success">
                      Plan updated successfully
                    </Alert>
                  )}

                  <Divider sx={{ my: 2 }} />

                  <Stack direction="row" spacing={2}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={updating}
                      sx={{
                        py: 1.6,
                        px: 4,
                        borderRadius: 3,
                        fontWeight: 600,
                        textTransform: "none",
                        background:
                          "linear-gradient(90deg, #1e3c72, #2a5298)",
                      }}
                    >
                      {updating ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Save Changes"
                      )}
                    </Button>

                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => router.push("/admin/plans")}
                      sx={{ borderRadius: 3, textTransform: "none" }}
                    >
                      Cancel
                    </Button>
                  </Stack>
                </Stack>
              </form>
            </StyledPaper>
          </Grid>

          {/* RIGHT SIDE PREVIEW */}
          <Grid size={{ xs: 12, md: 5 }}>
            <PreviewCard elevation={0}>
              <Box>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  {form.name || "Plan Name"}
                </Typography>

                <Typography variant="h3" fontWeight={700}>
                  ₹{form.price || "0"}
                </Typography>

                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  {form.durationDays || "0"} Days Access
                </Typography>

                <Divider
                  sx={{ my: 3, borderColor: "rgba(255,255,255,0.2)" }}
                />

                <Typography variant="body2">
                  {form.description ||
                    "Plan description preview will appear here."}
                </Typography>
              </Box>

              <Stack direction="row" spacing={0.5} mt={2} flexWrap="wrap">
                <Chip
                  label="Premium Support"
                  sx={{ bgcolor: "white", color: "#1e3c72" }}
                />
                <Chip
                  label="Analytics Access"
                  sx={{ bgcolor: "white", color: "#1e3c72" }}
                />
                <Chip
                  label="Unlimited Members"
                  sx={{ bgcolor: "white", color: "#1e3c72" }}
                />
              </Stack>
            </PreviewCard>
          </Grid>
        </Grid>
      </Container>
    </PageWrapper>
  );
}
