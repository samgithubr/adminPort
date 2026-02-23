"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  Grid,
  Switch,
  FormControlLabel,
  Divider,
  InputAdornment,
  IconButton,
} from "@mui/material";

import { Visibility, VisibilityOff, Save } from "@mui/icons-material";

/* ======================================================
   SMALL SECTION CARD
====================================================== */

function SectionCard({
  title,
  subtitle,
  children,
}: any) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
      }}
    >
      <Stack spacing={2}>
        <Box>
          <Typography fontWeight={700}>{title}</Typography>
          <Typography fontSize={13} color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <Divider />

        {children}
      </Stack>
    </Paper>
  );
}

/* ======================================================
   PAGE
====================================================== */

export default function SettingsPage() {
  const [showKey, setShowKey] = useState(false);

  const [settings, setSettings] = useState({
    platformName: "SamCoreOps",
    supportEmail: "support@samcoreops.com",
    paymentKey: "sk_test_8hshd9shd9",
    maintenanceMode: false,
    emailNotifications: true,
    autoBilling: true,
  });

  const handleChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    console.log(settings);
    // 🔥 later -> API call
  };

  return (
    <Box p={3}>
      {/* ================= HEADER ================= */}
      <Stack mb={4}>
        <Typography variant="h5" fontWeight={700}>
          System Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Configure platform preferences, billing & security options
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        {/* ======================================================
            GENERAL SETTINGS
        ====================================================== */}
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard
            title="General"
            subtitle="Basic platform configuration"
          >
            <TextField
              label="Platform Name"
              fullWidth
              value={settings.platformName}
              onChange={(e) =>
                handleChange("platformName", e.target.value)
              }
            />

            <TextField
              label="Support Email"
              fullWidth
              value={settings.supportEmail}
              onChange={(e) =>
                handleChange("supportEmail", e.target.value)
              }
            />

            <FormControlLabel
              control={
                <Switch
                  checked={settings.maintenanceMode}
                  onChange={(e) =>
                    handleChange("maintenanceMode", e.target.checked)
                  }
                />
              }
              label="Maintenance Mode"
            />
          </SectionCard>
        </Grid>

        {/* ======================================================
            BILLING
        ====================================================== */}
        <Grid size={{ xs: 12, md: 6 }}>
          <SectionCard
            title="Billing & Payments"
            subtitle="Payment gateway configuration"
          >
            <TextField
              label="Payment Gateway Secret Key"
              fullWidth
              type={showKey ? "text" : "password"}
              value={settings.paymentKey}
              onChange={(e) =>
                handleChange("paymentKey", e.target.value)
              }
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowKey(!showKey)}>
                      {showKey ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <FormControlLabel
              control={
                <Switch
                  checked={settings.autoBilling}
                  onChange={(e) =>
                    handleChange("autoBilling", e.target.checked)
                  }
                />
              }
              label="Enable Auto Billing"
            />
          </SectionCard>
        </Grid>

        {/* ======================================================
            NOTIFICATIONS
        ====================================================== */}
        <Grid size={{ xs: 12 }}>
          <SectionCard
            title="Notifications"
            subtitle="Control system alerts & emails"
          >
            <FormControlLabel
              control={
                <Switch
                  checked={settings.emailNotifications}
                  onChange={(e) =>
                    handleChange("emailNotifications", e.target.checked)
                  }
                />
              }
              label="Email Notifications"
            />
          </SectionCard>
        </Grid>
      </Grid>

      {/* ================= ACTION BUTTONS ================= */}
      <Stack
        direction="row"
        justifyContent="flex-end"
        spacing={2}
        mt={4}
      >
        <Button variant="outlined">Cancel</Button>

        <Button
          variant="contained"
          startIcon={<Save />}
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </Stack>
    </Box>
  );
}
