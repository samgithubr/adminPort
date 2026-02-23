// "use client";

// import { useState } from "react";

// import {
//   Box,
//   Typography,
//   Paper,
//   Stack,
//   TextField,
//   Button,
//   Grid,
//   MenuItem,
//   Chip,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   InputAdornment,
//   CircularProgress,
// } from "@mui/material";

// import SendIcon from "@mui/icons-material/Send";
// import CampaignIcon from "@mui/icons-material/Campaign";
// import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

// /* ======================================================
//    TYPES
// ====================================================== */

// type Channel = "Push" | "Email" | "Both";

// type NotificationHistory = {
//   id: number;
//   title: string;
//   channel: Channel;
//   target: string;
//   sentAt: string;
//   status: "Sent" | "Failed";
// };

// /* ======================================================
//    MOCK DATA (replace with API later)
// ====================================================== */

// const historyData: NotificationHistory[] = [
//   {
//     id: 1,
//     title: "System Maintenance Tonight",
//     channel: "Both",
//     target: "All Gyms",
//     sentAt: "10 Feb 2026",
//     status: "Sent",
//   },
//   {
//     id: 2,
//     title: "Subscription Expiring Reminder",
//     channel: "Push",
//     target: "Active Gyms",
//     sentAt: "08 Feb 2026",
//     status: "Sent",
//   },
// ];

// /* ======================================================
//    SMALL COMPONENT
// ====================================================== */

// function StatCard({ label, value }: { label: string; value: number }) {
//   return (
//     <Paper
//       sx={{
//         p: 2.5,
//         borderRadius: 3,
//         boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//       }}
//     >
//       <Typography fontSize={13} color="text.secondary">
//         {label}
//       </Typography>
//       <Typography variant="h6" fontWeight={700}>
//         {value}
//       </Typography>
//     </Paper>
//   );
// }

// /* ======================================================
//    PAGE
// ====================================================== */

// export default function NotificationsPage() {
//   const [loading, setLoading] = useState(false);

//   const [form, setForm] = useState({
//     title: "",
//     message: "",
//     target: "All Gyms",
//     channel: "Push" as Channel,
//   });

//   const handleChange = (key: string, value: string) =>
//     setForm((prev) => ({ ...prev, [key]: value }));

//   const handleSend = async () => {
//     setLoading(true);

//     // later → API call
//     await new Promise((r) => setTimeout(r, 1200));

//     setLoading(false);
//     alert("Notification sent 🚀");
//   };

//   /* ================================================= */

//   return (
//     <Box p={3}>
//       {/* ==================================================
//           HEADER
//       ================================================== */}
//       <Stack mb={4}>
//         <Typography variant="h5" fontWeight={700}>
//           Notification Center
//         </Typography>
//         <Typography variant="body2" color="text.secondary">
//           Send broadcast messages to gyms via Push or Email
//         </Typography>
//       </Stack>

//       {/* ==================================================
//           STATS
//       ================================================== */}
//       <Grid container spacing={3} mb={4}>
//         <Grid size={{ xs: 12, md: 4 }}>
//           <StatCard label="Sent Today" value={12} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 4 }}>
//           <StatCard label="Delivered" value={10} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 4 }}>
//           <StatCard label="Failed" value={2} />
//         </Grid>
//       </Grid>

//       {/* ==================================================
//           MAIN LAYOUT
//       ================================================== */}
//       <Grid container spacing={3}>
//         {/* ================= FORM ================= */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper
//             sx={{
//               p: 3,
//               borderRadius: 3,
//               boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//             }}
//           >
//             <Stack spacing={3}>
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <CampaignIcon />
//                 <Typography fontWeight={600}>
//                   Create Notification
//                 </Typography>
//               </Stack>

//               <TextField
//                 label="Title"
//                 value={form.title}
//                 onChange={(e) => handleChange("title", e.target.value)}
//                 fullWidth
//               />

//               <TextField
//                 label="Message"
//                 multiline
//                 rows={4}
//                 value={form.message}
//                 onChange={(e) => handleChange("message", e.target.value)}
//                 fullWidth
//               />

//               <TextField
//                 select
//                 label="Target Audience"
//                 value={form.target}
//                 onChange={(e) => handleChange("target", e.target.value)}
//               >
//                 <MenuItem value="All Gyms">All Gyms</MenuItem>
//                 <MenuItem value="Active Gyms">Active Gyms</MenuItem>
//                 <MenuItem value="Inactive Gyms">Inactive Gyms</MenuItem>
//               </TextField>

//               <TextField
//                 select
//                 label="Channel"
//                 value={form.channel}
//                 onChange={(e) => handleChange("channel", e.target.value)}
//               >
//                 <MenuItem value="Push">Push Notification</MenuItem>
//                 <MenuItem value="Email">Email</MenuItem>
//                 <MenuItem value="Both">Push + Email</MenuItem>
//               </TextField>

//               <Button
//                 variant="contained"
//                 startIcon={
//                   loading ? <CircularProgress size={18} /> : <SendIcon />
//                 }
//                 onClick={handleSend}
//                 disabled={loading}
//               >
//                 {loading ? "Sending..." : "Send Notification"}
//               </Button>
//             </Stack>
//           </Paper>
//         </Grid>

//         {/* ================= PREVIEW ================= */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper
//             sx={{
//               p: 3,
//               borderRadius: 3,
//               boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//               height: "100%",
//             }}
//           >
//             <Stack spacing={2}>
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <NotificationsActiveIcon />
//                 <Typography fontWeight={600}>
//                   Live Preview
//                 </Typography>
//               </Stack>

//               <Paper
//                 sx={{
//                   p: 2,
//                   bgcolor: "grey.100",
//                   borderRadius: 2,
//                 }}
//               >
//                 <Typography fontWeight={600}>
//                   {form.title || "Notification Title"}
//                 </Typography>

//                 <Typography variant="body2" mt={1}>
//                   {form.message || "Message preview will appear here..."}
//                 </Typography>

//                 <Stack direction="row" spacing={1} mt={2}>
//                   <Chip size="small" label={form.channel} />
//                   <Chip size="small" label={form.target} />
//                 </Stack>
//               </Paper>
//             </Stack>
//           </Paper>
//         </Grid>

//         {/* ================= HISTORY ================= */}
//         <Grid size={12}>
//           <Paper
//             sx={{
//               borderRadius: 3,
//               overflow: "hidden",
//               boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//             }}
//           >
//             <Typography fontWeight={600} p={2}>
//               Notification History
//             </Typography>

//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: "grey.100" }}>
//                   <TableCell>Title</TableCell>
//                   <TableCell>Channel</TableCell>
//                   <TableCell>Target</TableCell>
//                   <TableCell>Sent At</TableCell>
//                   <TableCell>Status</TableCell>
//                 </TableRow>
//               </TableHead>

//               <TableBody>
//                 {historyData.map((h) => (
//                   <TableRow key={h.id} hover>
//                     <TableCell>{h.title}</TableCell>
//                     <TableCell>{h.channel}</TableCell>
//                     <TableCell>{h.target}</TableCell>
//                     <TableCell>{h.sentAt}</TableCell>
//                     <TableCell>
//                       <Chip
//                         label={h.status}
//                         size="small"
//                         color={
//                           h.status === "Sent" ? "success" : "error"
//                         }
//                       />
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }


"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  Grid,
  MenuItem,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
} from "@mui/material";

import SendIcon from "@mui/icons-material/Send";
import CampaignIcon from "@mui/icons-material/Campaign";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

type Channel = "Push" | "Email" | "Both";

type NotificationHistory = {
  _id: string;
  title: string;
  channel: Channel;
  target: string;
  sentAt?: string;
  status: "Sent" | "Failed";
};

type Stats = {
  sentToday: number;
  delivered: number;
  failed: number;
};

const BASE_URL = "http://localhost:5000";

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Paper sx={{ p: 2.5, borderRadius: 3 }}>
      <Typography fontSize={13} color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h6" fontWeight={700}>
        {value}
      </Typography>
    </Paper>
  );
}

export default function NotificationsPage() {
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<NotificationHistory[]>([]);
  const [stats, setStats] = useState<Stats>({
    sentToday: 0,
    delivered: 0,
    failed: 0,
  });

  const [form, setForm] = useState({
    title: "",
    message: "",
    target: "All Gyms",
    channel: "Push" as Channel,
  });

  const handleChange = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  /* ================= LOAD DATA ================= */

  const loadHistory = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/notifications/history?limit=20`
      );
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  const loadStats = async () => {
    try {
      const res = await fetch(`${BASE_URL}/notifications/stats`);
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats", err);
    }
  };

  useEffect(() => {
    loadHistory();
    loadStats();
  }, []);

  /* ================= SEND NOTIFICATION ================= */

  const handleSend = async () => {
    if (!form.title || !form.message) {
      alert("Title and Message are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/notifications/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Send failed");

      await res.json();

      alert("Notification sent 🚀");

      // reload data after sending
      loadHistory();
      loadStats();

      setForm({
        title: "",
        message: "",
        target: "All Gyms",
        channel: "Push",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send notification ❌");
    }

    setLoading(false);
  };

  /* ================= UI ================= */

  return (
    <Box p={3}>
      <Stack mb={4}>
        <Typography variant="h5" fontWeight={700}>
          Notification Center
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Send broadcast messages to gyms via Push or Email
        </Typography>
      </Stack>

      {/* ================= STATS ================= */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard label="Sent Today" value={stats.sentToday} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard label="Delivered" value={stats.delivered} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <StatCard label="Failed" value={stats.failed} />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* ================= FORM ================= */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Stack spacing={3}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <CampaignIcon />
                <Typography fontWeight={600}>
                  Create Notification
                </Typography>
              </Stack>

              <TextField
                label="Title"
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                fullWidth
              />

              <TextField
                label="Message"
                multiline
                rows={4}
                value={form.message}
                onChange={(e) => handleChange("message", e.target.value)}
                fullWidth
              />

              <TextField
                select
                label="Target Audience"
                value={form.target}
                onChange={(e) => handleChange("target", e.target.value)}
              >
                <MenuItem value="All Gyms">All Gyms</MenuItem>
                <MenuItem value="Active Gyms">Active Gyms</MenuItem>
                <MenuItem value="Inactive Gyms">Inactive Gyms</MenuItem>
              </TextField>

              <TextField
                select
                label="Channel"
                value={form.channel}
                onChange={(e) =>
                  handleChange("channel", e.target.value as Channel)
                }
              >
                <MenuItem value="Push">Push Notification</MenuItem>
                <MenuItem value="Email">Email</MenuItem>
                <MenuItem value="Both">Push + Email</MenuItem>
              </TextField>

              <Button
                variant="contained"
                startIcon={
                  loading ? <CircularProgress size={18} /> : <SendIcon />
                }
                onClick={handleSend}
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Notification"}
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* ================= PREVIEW ================= */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
              height: "100%",
            }}
          >
 

            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <NotificationsActiveIcon />
                <Typography fontWeight={600}>
                  Live Preview
                </Typography>
              </Stack>

              <Paper
                sx={{
                  p: 2,
                  bgcolor: "grey.100",
                  borderRadius: 2,
                }}
              >
                <Typography fontWeight={600}>
                  {form.title || "Notification Title"}
                </Typography>

                <Typography variant="body2" mt={1}>
                  {form.message || "Message preview will appear here..."}
                </Typography>

                <Stack direction="row" spacing={1} mt={2}>
                  <Chip size="small" label={form.channel} />
                  <Chip size="small" label={form.target} />
                </Stack>
              </Paper>
            </Stack>
          </Paper>
        </Grid>

        {/* ================= HISTORY ================= */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Typography fontWeight={600} p={2}>
              Notification History
            </Typography>

            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "grey.100" }}>
                  <TableCell>Title</TableCell>
                  <TableCell>Channel</TableCell>
                  <TableCell>Target</TableCell>
                  <TableCell>Sent At</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {history.map((h) => (
                  <TableRow key={h._id} hover>
                    <TableCell>{h.title}</TableCell>
                    <TableCell>{h.channel}</TableCell>
                    <TableCell>{h.target}</TableCell>
                    <TableCell>
                      {h.sentAt
                        ? new Date(h.sentAt).toLocaleString()
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={h.status}
                        size="small"
                        color={
                          h.status === "Sent" ? "success" : "error"
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
