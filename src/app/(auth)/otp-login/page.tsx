// "use client";

// import { useState, ChangeEvent, FormEvent } from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   Stack,
//   CircularProgress,
// } from "@mui/material";

// import { useRouter } from "next/navigation";
// import { sendOtp, verifyOtp } from "@/lib/api/otplog";
// import NextLink from "next/link";
// import Link from "next/link";
// export default function OtpLoginPage() {
//   const router = useRouter();

//   const [phone, setPhone] = useState("");
//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [step, setStep] = useState<"phone" | "otp">("phone");
//   const [error, setError] = useState("");

//   /* ===== Handlers ===== */
//   const handlePhoneSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setError("");

//     try {
//       setLoading(true);
//       await sendOtp({ phone });
//       setStep("otp");
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleOtpSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setError("");

//     try {
//       setLoading(true);
//       const data = await verifyOtp({ phone, otp });

//       console.log("OTP verified:", data);
//       // store token if any
//       router.push("/dashboard");
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box maxWidth={400} mx="auto" mt={2}>
//       <Stack spacing={3}>
//         <Typography variant="h4" fontWeight={700} textAlign="center">
//           Login with OTP
//         </Typography>

//         {step === "phone" && (
//           <Box component="form" onSubmit={handlePhoneSubmit}>
//             <Stack spacing={2}>
//               <TextField
//                 label="Phone Number"
//                 name="phone"
//                 fullWidth
//                 required
//                 value={phone}
//                 onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                   setPhone(e.target.value)
//                 }
//               />
//               <Button
//                 type="submit"
//                 variant="contained"
//                 disabled={loading}
//               >
//                 {loading ? <CircularProgress size={22} /> : "Send OTP"}
//               </Button>
//             </Stack>
//           </Box>
//         )}

//         {step === "otp" && (
//           <Box component="form" onSubmit={handleOtpSubmit}>
//             <Stack spacing={2}>
//               <TextField
//                 label="Enter OTP"
//                 name="otp"
//                 fullWidth
//                 required
//                 value={otp}
//                 onChange={(e: ChangeEvent<HTMLInputElement>) =>
//                   setOtp(e.target.value)
//                 }
//                 error={!!error}
//                 helperText={error}
//               />
//               <Button type="submit" variant="contained" disabled={loading}>
//                 {loading ? <CircularProgress size={22} /> : "Verify OTP"}
//               </Button>
//             </Stack>
//           </Box>
//         )}

//           <Typography textAlign="center">
//            Login with Credentials{" "}
//           <Link   href="/login">
//             Login
//           </Link>
//         </Typography>
//       </Stack>
//     </Box>
//   );
// }


"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Stack,
    CircularProgress,
    Paper,
    Divider,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { sendOtp, verifyOtp } from "@/lib/api/otplog";
import NextLink from "next/link";

export default function OtpLoginPage() {
    const router = useRouter();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState<"phone" | "otp">("phone");
    const [error, setError] = useState("");

    const handlePhoneSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            setLoading(true);
            await sendOtp({ phone });
            setStep("otp");
        } catch (err: any) {
            setError(err.message || "Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    const handleOtpSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            setLoading(true);
            const data = await verifyOtp({ phone, otp });
            console.log("OTP verified:", data);
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message || "OTP verification failed");
        } finally {
            setLoading(false);
        }
    };

    return (

        <Paper
            elevation={3}
            sx={{
                width: "100%",
                maxWidth: 400,
                p: 5,
                borderRadius: 2,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                backdropFilter: "blur(10px)", // blur background for readability
                backgroundColor: "rgba(255, 255, 255, 0.41)", // slight translucent overlay
            }}
        >
            {/* Header */}
            <Typography variant="h5" fontWeight={600} mb={1} textAlign="center">
                Login with OTP
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3} textAlign="center">
                Enter your phone number to receive a one-time password
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* Phone Step */}
            {step === "phone" && (
                <Box component="form" onSubmit={handlePhoneSubmit}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Phone Number"
                            value={phone}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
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
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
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
                            {loading ? <CircularProgress size={22} color="inherit" /> : "Send OTP"}
                        </Button>
                    </Stack>
                </Box>
            )}

            {/* OTP Step */}
            {step === "otp" && (
                <Box component="form" onSubmit={handleOtpSubmit}>
                    <Stack spacing={2.5}>
                        <TextField
                            label="Enter OTP"
                            value={otp}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => setOtp(e.target.value)}
                            fullWidth
                            required
                            variant="outlined"
                            size="small"
                            error={!!error}
                            helperText={error}
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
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
                            {loading ? <CircularProgress size={22} color="inherit" /> : "Verify OTP"}
                        </Button>
                    </Stack>
                </Box>
            )}

            <Stack direction="row" justifyContent="center" mt={3} spacing={2}>
                <NextLink href="/login"  >
                    <Button variant="text" size="small" sx={{
                            color:"black", fontSize:"15px"
                        }} >
                        Login with Credentials
                    </Button>
                </NextLink>
            </Stack>
        </Paper>

    );
}
