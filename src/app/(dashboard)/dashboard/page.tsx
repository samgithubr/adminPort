// "use client";

// import {
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Stack,
//   Box,
//   Button,
//   Paper,
//   Chip,
//   CircularProgress,
//   Divider,
// } from "@mui/material";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// import StoreIcon from "@mui/icons-material/Store";
// import PaidIcon from "@mui/icons-material/Paid";
// import GroupsIcon from "@mui/icons-material/Groups";
// import WarningAmberIcon from "@mui/icons-material/WarningAmber";
// import SupportAgentIcon from "@mui/icons-material/SupportAgent";
// import AddIcon from "@mui/icons-material/Add";
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import { useTheme } from "@mui/material/styles";


// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
// } from "recharts";

// /* ================= TYPES ================= */

// interface Gym {
//   _id: string;
//   name: string;
//   subscriptionActive: boolean;
//   revenue?: number;
//   createdAt?: string;
// }

// interface Ticket {
//   id: string;
//   title: string;
//   status: "open" | "pending" | "closed";
// }

// /* ================= STAT CARD ================= */

// function StatCard({
//   title,
//   value,
//   icon,
//   color = "primary.main",
// }: {
//   title: string;
//   value: string | number;
//   icon: React.ReactNode;
//   color?: string;
// }) {
//   return (
//     <Card
//       sx={{
//         borderRadius: 3,
//         borderLeft: `6px solid ${color}`,
//       }}
//     >
//       <CardContent>
//         <Stack direction="row" justifyContent="space-between">
//           <Box>
//             <Typography fontSize={13} color="text.secondary">
//               {title}
//             </Typography>

//             <Typography variant="h4" fontWeight={700}>
//               {value}
//             </Typography>
//           </Box>

//           <Box color={color}>{icon}</Box>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// }

// /* ================= PAGE ================= */

// export default function DashboardPage() {
//   const router = useRouter();

//   const [loading, setLoading] = useState(true);
//   const [gyms, setGyms] = useState<Gym[]>([]);
//   const [tickets, setTickets] = useState<Ticket[]>([]);
//   const theme = useTheme();

//   /* ================= FETCH ================= */

//   useEffect(() => {
//     const fetchData = async () => {
//       const gymsData = await fetch("/api/gyms/get").then((r) =>
//         r.ok ? r.json() : []
//       );

//       // mock tickets (replace later with API)
//       const ticketData: Ticket[] = [
//         { id: "1", title: "Payment failed for Gold Gym", status: "open" },
//         { id: "2", title: "Login issue", status: "pending" },
//       ];

//       setGyms(gymsData);
//       setTickets(ticketData);
//       setLoading(false);
//     };

//     fetchData();
//   }, []);

//   if (loading)
//     return (
//       <Stack alignItems="center" mt={10}>
//         <CircularProgress />
//       </Stack>
//     );

//   /* ================= CALCULATIONS ================= */

//   const total = gyms.length;
//   const active = gyms.filter((g) => g.subscriptionActive).length;
//   const expired = total - active;

//   const todayRevenue = gyms.reduce((s, g) => s + (g.revenue || 0), 0);

//   const pendingTickets = tickets.filter((t) => t.status !== "closed").length;

//   const systemHealthy = expired === 0 && pendingTickets === 0;

//   /* ================= CHART DATA ================= */

//   const revenueChart = gyms.map((g, i) => ({
//     name: `Gym ${i + 1}`,
//     revenue: g.revenue || 0,
//   }));

//   const growthChart = gyms.map((_, i) => ({
//     name: `M${i + 1}`,
//     count: i + 1,
//   }));

//   /* ================= UI ================= */

//   return (
//     <Stack spacing={4}>
//       {/* ================= HEADER ================= */}

//       <Stack direction="row" justifyContent="space-between">
//         <Box>
//           <Typography variant="h5" fontWeight={700}>
//             SuperAdmin Dashboard
//           </Typography>

//           <Typography color="text.secondary">
//             Monitor platform health & activity
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={2}>
//           <Button
//             variant="outlined"
//             startIcon={<NotificationsIcon />}
//             onClick={() => router.push("/superadmin/notifications")}
//           >
//             Broadcast
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={() => router.push("/superadmin/gyms/create")}
//           >
//             Add Gym
//           </Button>
//         </Stack>
//       </Stack>

//       {/* ================= HEALTH BANNER ================= */}
//       <Paper
//         sx={(theme) => ({
//           p: 2,
//           borderRadius: 3,
//           bgcolor: systemHealthy
//             ? theme.palette.success.main
//             : theme.palette.error.main,
//           color: theme.palette.getContrastText(
//             systemHealthy
//               ? theme.palette.success.main
//               : theme.palette.error.main
//           ),
//         })}
//       >

//         <Typography fontWeight={600}>
//           {systemHealthy
//             ? "✅ All systems healthy"
//             : "⚠️ Action required — check expired plans or tickets"}
//         </Typography>
//       </Paper>

//       {/* ================= KPI CARDS ================= */}

//       <Grid container spacing={3}>
//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Total Gyms" value={total} icon={<StoreIcon />} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Active Subscriptions"
//             value={active}
//             icon={<GroupsIcon />}
//             color="#2e7d32"
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Today Revenue"
//             value={`$${todayRevenue}`}
//             icon={<PaidIcon />}
//             color="#9c27b0"
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Pending Tickets"
//             value={pendingTickets}
//             icon={<SupportAgentIcon />}
//             color="#f57c00"
//           />
//         </Grid>
//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Expired Plans"
//             value={expired}
//             icon={<WarningAmberIcon />}
//             color="#d32f2f"
//           />
//         </Grid>

//       </Grid>

//       {/* ================= CHARTS ================= */}

//       <Grid container spacing={3}>
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, height: 300, borderRadius: 3 }}>
//             <Typography fontWeight={600} mb={2}>
//               Revenue Trend
//             </Typography>

//             <ResponsiveContainer width="100%" height="90%">
//               <LineChart data={revenueChart}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line dataKey="revenue" strokeWidth={3} />
//               </LineChart>
//             </ResponsiveContainer>
//           </Paper>
//         </Grid>

//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, height: 300, borderRadius: 3 }}>
//             <Typography fontWeight={600} mb={2}>
//               Gym Growth
//             </Typography>

//             <ResponsiveContainer width="100%" height="90%">
//               <BarChart data={growthChart}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="count" />
//               </BarChart>
//             </ResponsiveContainer>
//           </Paper>
//         </Grid>
//       </Grid>

//       {/* ================= TABLES ================= */}

//       <Grid container spacing={3}>
//         {/* Recent Gyms */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, borderRadius: 3 }}>
//             <Typography fontWeight={600}>Recent Gyms</Typography>
//             <Divider sx={{ my: 2 }} />

//             <Stack spacing={1}>
//               {gyms.slice(0, 5).map((g) => (
//                 <Stack
//                   key={g._id}
//                   direction="row"
//                   justifyContent="space-between"
//                 >
//                   <Typography>{g.name}</Typography>

//                   <Chip
//                     label={g.subscriptionActive ? "Active" : "Expired"}
//                     color={g.subscriptionActive ? "success" : "error"}
//                     size="small"
//                   />
//                 </Stack>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>

//         {/* Tickets */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, borderRadius: 3 }}>
//             <Typography fontWeight={600}>Latest Tickets</Typography>
//             <Divider sx={{ my: 2 }} />

//             <Stack spacing={1}>
//               {tickets.map((t) => (
//                 <Stack
//                   key={t.id}
//                   direction="row"
//                   justifyContent="space-between"
//                 >
//                   <Typography>{t.title}</Typography>

//                   <Chip label={t.status} size="small" />
//                 </Stack>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Stack>
//   );
// }
// "use client";

// import {
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Stack,
//   Box,
//   Button,
//   Paper,
//   Chip,
//   CircularProgress,
//   Divider,
//   Container,
// } from "@mui/material";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// import StoreIcon from "@mui/icons-material/Store";
// import PaidIcon from "@mui/icons-material/Paid";
// import GroupsIcon from "@mui/icons-material/Groups";
// import WarningAmberIcon from "@mui/icons-material/WarningAmber";
// import SupportAgentIcon from "@mui/icons-material/SupportAgent";
// import AddIcon from "@mui/icons-material/Add";
// import NotificationsIcon from "@mui/icons-material/Notifications";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
// } from "recharts";

// /* ================= TYPES ================= */

// interface Gym {
//   _id: string;
//   name: string;
//   subscriptionActive: boolean;
//   revenue?: number;
// }

// interface DashboardSummary {
//   totalGyms: number;
//   activeGyms: number;
//   expiredGyms: number;
//   totalRevenue: number;
//   recentGyms: Gym[];
//   plans: any[];
// }

// interface Ticket {
//   id: string;
//   title: string;
//   status: "open" | "pending" | "closed";
// }

// /* ================= STAT CARD ================= */

// function StatCard({
//   title,
//   value,
//   icon,
//   color = "primary.main",
// }: {
//   title: string;
//   value: string | number;
//   icon: React.ReactNode;
//   color?: string;
// }) {
//   return (
//     <Card
//       sx={{
//         borderRadius: 3,
//         borderLeft: `6px solid ${color}`,
//       }}
//     >
//       <CardContent>
//         <Stack direction="row" justifyContent="space-between">
//           <Box>
//             <Typography fontSize={13} color="text.secondary">
//               {title}
//             </Typography>

//             <Typography variant="h4" fontWeight={700}>
//               {value}
//             </Typography>
//           </Box>

//           <Box color={color}>{icon}</Box>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// }

// /* ================= PAGE ================= */

// export default function DashboardPage() {
//   const router = useRouter();

//   const [loading, setLoading] = useState(true);
//   const [summary, setSummary] = useState<DashboardSummary | null>(null);

//   /* ================= FETCH ================= */

//   useEffect(() => {
//     const fetchSummary = async () => {
//       const res = await fetch("http://localhost:5000/dashboard/summary");
//       const data = await res.json();
//       setSummary(data);
//       setLoading(false);
//     };

//     fetchSummary();
//   }, []);

//   if (loading || !summary)
//     return (
//       <Stack alignItems="center" mt={10}>
//         <CircularProgress />
//       </Stack>
//     );

//   /* ================= DATA ================= */

//   const gyms = summary.recentGyms;

//   const total = summary.totalGyms;
//   const active = summary.activeGyms;
//   const expired = summary.expiredGyms;
//   const todayRevenue = summary.totalRevenue;

//   // mock tickets (same as your old logic)
//   const tickets: Ticket[] = [
//     { id: "1", title: "Payment failed for Gold Gym", status: "open" },
//     { id: "2", title: "Login issue", status: "pending" },
//   ];

//   const pendingTickets = tickets.filter((t) => t.status !== "closed").length;

//   const systemHealthy = expired === 0 && pendingTickets === 0;

//   /* ================= CHART DATA ================= */

//   const revenueChart = gyms.map((g, i) => ({
//     name: `Gym ${i + 1}`,
//     revenue: g.revenue || 0,
//   }));

//   const growthChart = gyms.map((_, i) => ({
//     name: `M${i + 1}`,
//     count: i + 1,
//   }));

//   /* ================= UI ================= */

//   return (

//       <Stack spacing={4}>
//       {/* HEADER */}
//       <Stack direction="row" justifyContent="space-between">
//         <Box>
//           <Typography variant="h5" fontWeight={700}>
//             SuperAdmin Dashboard
//           </Typography>

//           <Typography color="text.secondary">
//             Monitor platform health & activity
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={2}>
//           <Button
//             variant="outlined"
//             startIcon={<NotificationsIcon />}
//             onClick={() => router.push("/superadmin/notifications")}
//           >
//             Broadcast
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={() => router.push("/superadmin/gyms/create")}
//           >
//             Add Gym
//           </Button>
//         </Stack>
//       </Stack>

//       {/* HEALTH BANNER */}
//       <Paper
//         sx={{
//           p: 2,
//           borderRadius: 3,
//           bgcolor: systemHealthy ? "success.main" : "error.main",
//           color: "white",
//         }}
//       >
//         <Typography fontWeight={600}>
//           {systemHealthy
//             ? "✅ All systems healthy"
//             : "⚠️ Action required — check expired plans or tickets"}
//         </Typography>
//       </Paper>

//       {/* KPI CARDS */}
//       <Grid container spacing={3}>
//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Total Gyms" value={total} icon={<StoreIcon />} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Active Subscriptions"
//             value={active}
//             icon={<GroupsIcon />}
//             color="#2e7d32"
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Today Revenue"
//             value={`$${todayRevenue}`}
//             icon={<PaidIcon />}
//             color="#9c27b0"
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Pending Tickets"
//             value={pendingTickets}
//             icon={<SupportAgentIcon />}
//             color="#f57c00"
//           />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard
//             title="Expired Plans"
//             value={expired}
//             icon={<WarningAmberIcon />}
//             color="#d32f2f"
//           />
//         </Grid>
//       </Grid>

//       {/* CHARTS */}
//       <Grid container spacing={3}>
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, height: 300, borderRadius: 3 }}>
//             <Typography fontWeight={600} mb={2}>
//               Revenue Trend
//             </Typography>

//             <ResponsiveContainer width="100%" height="90%">
//               <LineChart data={revenueChart}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line dataKey="revenue" strokeWidth={3} />
//               </LineChart>
//             </ResponsiveContainer>
//           </Paper>
//         </Grid>

//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, height: 300, borderRadius: 3 }}>
//             <Typography fontWeight={600} mb={2}>
//               Gym Growth
//             </Typography>

//             <ResponsiveContainer width="100%" height="90%">
//               <BarChart data={growthChart}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="count" />
//               </BarChart>
//             </ResponsiveContainer>
//           </Paper>
//         </Grid>
//       </Grid>

//       {/* TABLES (RESTORED) */}
//       <Grid container spacing={3}>
//         {/* Recent Gyms */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, borderRadius: 3 }}>
//             <Typography fontWeight={600}>Recent Gyms</Typography>
//             <Divider sx={{ my: 2 }} />

//             <Stack spacing={1}>
//               {gyms.slice(0, 5).map((g, index) => (
//                 <Stack
//                   key={`${g._id}-${index}`}
//                   direction="row"
//                   justifyContent="space-between"
//                 >
//                   <Typography>{g.name}</Typography>

//                   <Chip
//                     label={g.subscriptionActive ? "Active" : "Expired"}
//                     color={g.subscriptionActive ? "success" : "error"}
//                     size="small"
//                   />
//                 </Stack>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>

//         {/* Latest Tickets */}
//         <Grid size={{ xs: 12, md: 6 }}>
//           <Paper sx={{ p: 3, borderRadius: 3 }}>
//             <Typography fontWeight={600}>Latest Tickets</Typography>
//             <Divider sx={{ my: 2 }} />

//             <Stack spacing={1}>
//               {tickets.map((t) => (
//                 <Stack
//                   key={t.id}
//                   direction="row"
//                   justifyContent="space-between"
//                 >
//                   <Typography>{t.title}</Typography>
//                   <Chip label={t.status} size="small" />
//                 </Stack>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Stack>

//   );
// }

"use client";

import {
  Box,
  Typography,
  Stack,
  Grid,
  Paper,
  Chip,
  Button,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import StoreIcon from "@mui/icons-material/Store";
import PaidIcon from "@mui/icons-material/Paid";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";

interface DashboardSummary {
  totalGyms: number;
  activeGyms: number;
  expiredGyms: number;
  totalRevenue: number;
  recentGyms: any[];
}

interface Ticket {
  _id: string;
  title: string;
  description: string;
  gym: {
    _id: string;
    gymname: string;
  };
  status: "open" | "pending" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, ticketsRes] = await Promise.all([
          fetch("http://localhost:5000/dashboard/summary"),
          fetch("http://localhost:5000/tickets", {credentials:"include"} ),
        ]);

        const summaryJson = await summaryRes.json();
        const ticketsJson = await ticketsRes.json();

        setData(summaryJson);
        setTickets(Array.isArray(ticketsJson) ? ticketsJson : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !data)
    return (
      <Stack alignItems="center" mt={10}>
        <CircularProgress />
      </Stack>
    );

  const sortedTickets = [...tickets].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const latestTickets = sortedTickets.slice(0, 5);

  const highPriorityOpenTickets = tickets.filter(
    (t) => t.priority === "high" && t.status !== "closed"
  );

  const hasCriticalIssues = data.expiredGyms > 0;

  return (
    <Stack spacing={4} sx={{ p: { xs: 2, md: 4 } }}>
      {/* ================= HEADER ================= */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            SuperAdmin Control Center
          </Typography>
          <Typography color="text.secondary">
            Real-time platform monitoring
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<NotificationsIcon />}
            onClick={() => router.push("/superadmin/notifications")}
          >
            Send Broadcast
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => router.push("/superadmin/gyms/create")}
          >
            Add Gym
          </Button>
        </Stack>
      </Stack>

      {/* ================= SYSTEM ALERT ================= */}
      {hasCriticalIssues && (
        <Alert severity="warning">
          {data.expiredGyms} gyms have expired subscriptions.
        </Alert>
      )}

      {/* ================= KPI CARDS ================= */}
      <Grid container spacing={3}>
        {[
          { label: "Total Gyms", value: data.totalGyms, icon: <StoreIcon color="primary" /> },
          { label: "Active Gyms", value: data.activeGyms, icon: <SupportAgentIcon color="success" /> },
          { label: "Expired Gyms", value: data.expiredGyms, icon: <WarningAmberIcon color="error" /> },
          { label: "Total Revenue", value: `₹${data.totalRevenue}`, icon: <PaidIcon color="secondary" /> },
        ].map((item, i) => (
          <Grid key={i} size={{ xs: 12, md: 3 }}>

            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: 3,
                "&:hover": { boxShadow: 6 },
                cursor: "default",
              }}
            >
              <Box>
                <Typography fontSize={13} color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  {item.value}
                </Typography>
              </Box>
              <Box>{item.icon}</Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* ================= RECENT GYMS ================= */}
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          Recent Gym Registrations
        </Typography>
        <Divider sx={{ my: 2 }} />

        <Stack spacing={1}>
          {data.recentGyms.slice(0, 5).map((g, i) => (
            <Stack
              key={i}
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{
                p: 2,
                borderRadius: 2,
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Typography>{g.name}</Typography>
              <Chip
                label={g.subscriptionActive ? "Active" : "Expired"}
                color={g.subscriptionActive ? "success" : "error"}
                size="small"
              />
            </Stack>
          ))}
        </Stack>
      </Paper>

      {/* ================= SUPPORT TICKETS ================= */}
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6" fontWeight={600}>
            Latest Support Tickets
          </Typography>
          <Button
            size="small"
            onClick={() => router.push("/superadmin/tickets")}
          >
            View All
          </Button>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {highPriorityOpenTickets.length > 0 && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {highPriorityOpenTickets.length} High Priority Ticket(s) require immediate action
          </Alert>
        )}

        <Stack spacing={2}>
          {latestTickets.map((ticket) => (
            <Paper
              key={ticket._id}
              sx={{
                p: 2,
                borderRadius: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                bgcolor:
                  ticket.priority === "high"
                    ? "error.light"
                    : "background.default",
                "&:hover": { boxShadow: 4 },
              }}
            >
              <Box>
                <Typography fontWeight={600}>{ticket.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {ticket.gym?.gymname}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1}>
                <Chip
                  label={ticket.priority}
                  size="small"
                  color={
                    ticket.priority === "high"
                      ? "error"
                      : ticket.priority === "medium"
                        ? "warning"
                        : "default"
                  }
                />
                <Chip
                  label={ticket.status}
                  size="small"
                  variant="outlined"
                  color={ticket.status === "closed" ? "success" : "warning"}
                />
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Paper>
    </Stack>
  );
}
