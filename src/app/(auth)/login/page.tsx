"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Link,
  CircularProgress,
  Paper,
} from "@mui/material";
import NextLink from "next/link";
import { loginAdmin } from "@/lib/api/auth";
import { useRouter } from "next/navigation";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      await loginAdmin(form);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* ---------- Full Page Layout ---------- */
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #f6f8fb 0%, #eef1f6 100%)",
        p: 2,
      }}
    >
      {/* ---------- Card ---------- */}
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 5,
          borderRadius: 3,
          boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        }}
      >
        {/* Header */}
        <Stack spacing={1} mb={4}>
          <Typography variant="h5" fontWeight={700}>
            Welcome back 👋
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Sign in to continue to your dashboard
          </Typography>
        </Stack>

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <TextField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              size="small"
              fullWidth
              required
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              size="small"
              fullWidth
              required
              error={!!error}
              helperText={error}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              fullWidth
              sx={{
                height: 44,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Sign in"
              )}
            </Button>

           
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
