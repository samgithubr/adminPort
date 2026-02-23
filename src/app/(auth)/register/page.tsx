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
    Divider,
} from "@mui/material";
import NextLink from "next/link";
import { registerMember } from "@/lib/api/member";

type RegisterForm = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
};

export default function RegisterPage() {
    const [form, setForm] = useState<RegisterForm>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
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
        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        try {
            setLoading(true);
            await registerMember(form);
            alert("Registration successful!");
        } catch {
            setError("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (

        <Box
            sx={{
                width: "100%",
                maxWidth: 480,
                //   backgroundColor: "#fff",
                borderRadius: 2,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                p: 5,
                backdropFilter: "blur(10px)", // blur background for readability
                backgroundColor: "rgba(255, 255, 255, 0.41)", // slight translucent overlay
            }}
        >
            {/* Header */}
            <Typography variant="h5" fontWeight={600} mb={1} sx={{
                            color:"black" 
                        }}>
                Create Your Account
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
                Please fill in the form to register a new account
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2.5}>
                    <TextField
                        label="Full Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        size="small"
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                "&.Mui-focused fieldset": {
                                    borderColor: "yellow", // outline color when focused
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "yellow", // label color when focused
                            },
                        }}
                    />
                    <TextField
                        label="Email Address"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        size="small"
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                "&.Mui-focused fieldset": {
                                    borderColor: "yellow", // outline color when focused
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "yellow", // label color when focused
                            },
                        }}
                    />
                    <TextField
                        label="Phone Number"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        size="small"
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                "&.Mui-focused fieldset": {
                                    borderColor: "yellow", // outline color when focused
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "yellow", // label color when focused
                            },
                        }}
                    />
                    <TextField
                        label="Password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        size="small"
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                "&.Mui-focused fieldset": {
                                    borderColor: "yellow", // outline color when focused
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "yellow", // label color when focused
                            },
                        }}
                    />
                    <TextField
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        size="small"
                        error={!!error}
                        helperText={error}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                "&.Mui-focused fieldset": {
                                    borderColor: "yellow", // outline color when focused
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                                color: "yellow", // label color when focused
                            },
                        }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading}
                        sx={{
                            borderRadius: 1.5,
                            py: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            bgcolor: "#1976d2",
                            "&:hover": { bgcolor: "#1565c0" },
                        }}
                    >
                        {loading ? <CircularProgress size={22} color="inherit" /> : "Register"}
                    </Button>

                    <Typography variant="body2" textAlign="center" sx={{
                            color:"black", fontSize:"15px"
                        }}>
                        Already have an account?{" "}
                        <Link component={NextLink} href="/login" sx={{
                            color:"black", fontSize:"15px"
                        }}>
                            Login
                        </Link>
                    </Typography>
                </Stack>
            </Box>
        </Box>

    );
}
