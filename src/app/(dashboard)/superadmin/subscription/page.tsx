"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Divider,
  Chip,
} from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";

export default function SubscriptionsPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [gyms, setGyms] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);

  const [selectedGym, setSelectedGym] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [successOpen, setSuccessOpen] = useState(false);

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchGyms(), fetchPlans()]);
      setPageLoading(false);
    };
    loadData();
  }, []);

  const fetchGyms = async () => {
    const res = await fetch("/api/gyms/get", { credentials: "include" });
    const data = await res.json();
    setGyms(data);
  };

  const fetchPlans = async () => {
    const res = await fetch("/api/plans", { credentials: "include" });
    const data = await res.json();
    setPlans(data);
  };

  /* ================= ASSIGN ================= */

  const handleGrantSubscription = async () => {
    if (!selectedGym || !selectedPlan) return;

    setLoading(true);

    // 1️⃣ Create Razorpay Order
    const orderRes = await fetch("http://localhost:5000/subscriptions/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        gymId: selectedGym,
        planId: selectedPlan,
      }),
    });

    const orderData = await orderRes.json();

    if (!orderRes.ok) {
      alert(orderData.message);
      setLoading(false);
      return;
    }

    // 2️⃣ Open Razorpay Checkout
    const options = {
      key: orderData.key,
      amount: orderData.amount * 100,
      currency: "INR",
      order_id: orderData.orderId,
      name: "Gym Subscription",
      description: "Subscription Payment",
      handler: function () {
        // DO NOTHING HERE
        // Webhook will activate subscription
        setSuccessOpen(true);
        setSelectedGym("");
        setSelectedPlan("");
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();

    setLoading(false);
  };

  
  if (pageLoading) {
    return (
      <Box height="70vh" display="flex" justifyContent="center" alignItems="center">
        <CircularProgress size={50} />
      </Box>
    );
  }

  return (
    <Box p={{ xs: 2, md: 4 }}>

      {/* HEADER */}
      <Box mb={4}>
        <Typography variant="h4" fontWeight={700}>
          Subscription Management
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Assign subscription plans to registered gyms and manage access levels.
        </Typography>
      </Box>

      {/* CARD */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          maxWidth: 700,
          borderRadius: 4,
          border: "1px solid",
          borderColor: "divider",
          background: isDark
            ? alpha(theme.palette.background.paper, 0.6)
            : theme.palette.background.paper,
          backdropFilter: "blur(10px)",
          boxShadow: isDark
            ? `0 10px 30px ${alpha("#000", 0.5)}`
            : `0 10px 30px ${alpha("#000", 0.08)}`,
        }}
      >
        <Stack spacing={4}>

          <Typography variant="h6" fontWeight={600}>
            Grant New Subscription
          </Typography>

          <Divider />

          {/* Select Gym */}
          <FormControl fullWidth>
            <InputLabel>Select Gym</InputLabel>
            <Select
              value={selectedGym}
              onChange={(e) => setSelectedGym(e.target.value)}
              label="Select Gym"
            >
              {gyms.length === 0 && (
                <MenuItem disabled>No gyms available</MenuItem>
              )}

              {gyms.map((gym) => (
                <MenuItem key={gym._id} value={gym.gymId}>
                  <Box display="flex" justifyContent="space-between" width="100%">
                    {gym.gymname}
                    <Chip
                      size="small"
                      label={gym.status}
                      color={gym.status === "active" ? "success" : "warning"}
                      variant={isDark ? "outlined" : "filled"}
                    />
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Select Plan */}
          <FormControl fullWidth>
            <InputLabel>Select Plan</InputLabel>
            <Select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              label="Select Plan"
            >
              {plans.length === 0 && (
                <MenuItem disabled>No plans available</MenuItem>
              )}

              {plans.map((plan) => (
                <MenuItem key={plan._id} value={plan._id}>
                  <Box display="flex" justifyContent="space-between" width="100%">
                    {plan.name}
                    <Typography fontWeight={600}>
                      ${plan.price}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* BUTTON */}
          <Button
            variant="contained"
            size="large"
            disabled={!selectedGym || !selectedPlan || loading}
            onClick={handleGrantSubscription}
            sx={{
              height: 50,
              borderRadius: 3,
              fontWeight: 600,
              textTransform: "none",
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
              "&:hover": {
                background: `linear-gradient(90deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
              },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Grant Subscription"}
          </Button>
        </Stack>
      </Paper>

      {/* SUCCESS SNACKBAR */}
      <Snackbar
        open={successOpen}
        autoHideDuration={3000}
        onClose={() => setSuccessOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled">
          Subscription granted successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}
