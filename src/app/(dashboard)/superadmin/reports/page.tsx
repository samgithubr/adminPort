// "use client";

// import {
//   Box,
//   Typography,
//   Paper,
//   Grid,
//   Stack,
//   MenuItem,
//   TextField,
//   Button,
//   Divider,
// } from "@mui/material";

// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   Legend,
// } from "recharts";

// import DownloadIcon from "@mui/icons-material/Download";
// import { useMemo, useState } from "react";

// /* ======================================================
//    TYPES
// ====================================================== */

// type Revenue = { month: string; revenue: number };
// type Growth = { month: string; gyms: number };
// type Sub = { name: string; value: number };

// /* ======================================================
//    MOCK DATA (Replace with API later)
// ====================================================== */

// const revenueData: Revenue[] = [
//   { month: "Jan", revenue: 2000 },
//   { month: "Feb", revenue: 3500 },
//   { month: "Mar", revenue: 5000 },
//   { month: "Apr", revenue: 4200 },
//   { month: "May", revenue: 6100 },
//   { month: "Jun", revenue: 7200 },
// ];

// const growthData: Growth[] = [
//   { month: "Jan", gyms: 5 },
//   { month: "Feb", gyms: 8 },
//   { month: "Mar", gyms: 11 },
//   { month: "Apr", gyms: 14 },
//   { month: "May", gyms: 18 },
//   { month: "Jun", gyms: 23 },
// ];

// const subscriptionData: Sub[] = [
//   { name: "Active", value: 78 },
//   { name: "Expired", value: 22 },
// ];

// const COLORS = ["#1976d2", "#e53935"];

// /* ======================================================
//    REUSABLE COMPONENTS
// ====================================================== */

// function SectionCard({
//   title,
//   children,
//   height = 360,
// }: {
//   title: string;
//   children: React.ReactNode;
//   height?: number;
// }) {
//   return (
//     <Paper
//       sx={{
//         p: 3,
//         borderRadius: 3,
//         height,
//         display: "flex",
//         flexDirection: "column",
//         boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//       }}
//     >
//       <Typography fontWeight={600} mb={2}>
//         {title}
//       </Typography>

//       <Box flex={1}>{children}</Box>
//     </Paper>
//   );
// }

// function StatCard({
//   title,
//   value,
// }: {
//   title: string;
//   value: string | number;
// }) {
//   return (
//     <Paper
//       sx={{
//         p: 3,
//         borderRadius: 3,
//         boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
//       }}
//     >
//       <Typography fontSize={13} color="text.secondary">
//         {title}
//       </Typography>

//       <Typography variant="h5" fontWeight={700} mt={1}>
//         {value}
//       </Typography>
//     </Paper>
//   );
// }

// /* ======================================================
//    PAGE
// ====================================================== */

// export default function ReportsPage() {
//   const [range, setRange] = useState("6m");

//   /* ===== Derived metrics (API ready) ===== */
//   const totalRevenue = useMemo(
//     () => revenueData.reduce((a, b) => a + b.revenue, 0),
//     []
//   );

//   const activeGyms = growthData[growthData.length - 1]?.gyms || 0;

//   /* =================================================== */

//   return (
//     <Box p={3}>
//       {/* ==================================================
//           HEADER
//       ================================================== */}
//       <Stack
//         direction="row"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={4}
//       >
//         <Box>
//           <Typography variant="h5" fontWeight={700}>
//             Analytics & Reports
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Revenue, subscriptions and growth insights
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={2}>
//           <TextField
//             select
//             size="small"
//             value={range}
//             onChange={(e) => setRange(e.target.value)}
//           >
//             <MenuItem value="1m">Last 30 days</MenuItem>
//             <MenuItem value="3m">Last 3 months</MenuItem>
//             <MenuItem value="6m">Last 6 months</MenuItem>
//             <MenuItem value="12m">Last 12 months</MenuItem>
//           </TextField>

//           <Button variant="contained" startIcon={<DownloadIcon />}>
//             Export Report
//           </Button>
//         </Stack>
//       </Stack>

//       <Divider sx={{ mb: 4 }} />

//       {/* ==================================================
//           KPI SECTION
//       ================================================== */}
//       <Grid container spacing={3} mb={4}>
//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Total Revenue" value={`₹${totalRevenue}`} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Active Gyms" value={activeGyms} />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Subscriptions" value="78" />
//         </Grid>

//         <Grid size={{ xs: 12, md: 3 }}>
//           <StatCard title="Growth Rate" value="+18%" />
//         </Grid>
//       </Grid>

//       {/* ==================================================
//           CHARTS SECTION
//       ================================================== */}
//       <Grid container spacing={3}>
//         {/* Revenue Trend */}
//         <Grid size={{ xs: 12, lg: 8 }}>
//           <SectionCard title="Revenue Trend">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={revenueData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="revenue"
//                   stroke="#1976d2"
//                   strokeWidth={3}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </SectionCard>
//         </Grid>

//         {/* Subscription Pie */}
//         <Grid size={{ xs: 12, lg: 4 }}>
//           <SectionCard title="Subscription Status">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie data={subscriptionData} dataKey="value" outerRadius={100}>
//                   {subscriptionData.map((_, i) => (
//                     <Cell key={i} fill={COLORS[i]} />
//                   ))}
//                 </Pie>
//                 <Legend />
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </SectionCard>
//         </Grid>

//         {/* Gym Growth */}
//         <Grid size={{ xs: 12 }}>
//           <SectionCard title="Gym Growth">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={growthData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="gyms" />
//               </BarChart>
//             </ResponsiveContainer>
//           </SectionCard>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// }

// "use client";

// import {
//   Box,
//   Typography,
//   Paper,
//   Stack,
//   MenuItem,
//   TextField,
//   Button,
//   Divider,
//   Skeleton,
//   Alert,
//   Container,
//   Grid,
// } from "@mui/material";


// import { useTheme } from "@mui/material/styles";

// import {
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   Legend,
// } from "recharts";

// import DownloadIcon from "@mui/icons-material/Download";
// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
// import { saveAs } from "file-saver";

// /* ================= TYPES ================= */

// type Revenue = { month: string; revenue: number };
// type Growth = { month: string; gyms: number };
// type Sub = { name: string; value: number };

// type DashboardResponse = {
//   summary: {
//     totalRevenue: number;
//     activeGyms: number;
//     expiredGyms: number;
//     growthRate: number;
//   };
//   revenueTrend: Revenue[];
//   gymGrowth: Growth[];
//   subscriptionStatus: Sub[];
// };

// /* ================= HELPERS ================= */

// const formatCurrency = (amount: number) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(amount);

// const fetchDashboard = async (range: string) => {
//   const res = await axios.get(
//     `http://localhost:5000/reports/dashboard?range=${range}`
//   );
//   return res.data;
// };

// /* ================= COMPONENT ================= */

// export default function ReportsPage() {
//   const theme = useTheme();
//   const isDark = theme.palette.mode === "dark";
//   const [range, setRange] = useState("6m");

//   const { data, isLoading, isError } = useQuery<DashboardResponse>({
//     queryKey: ["dashboard", range],
//     queryFn: () => fetchDashboard(range),
//   });

//   const exportCSV = () => {
//     if (!data) return;

//     const rows = [
//       ["Total Revenue", data.summary.totalRevenue],
//       ["Active Gyms", data.summary.activeGyms],
//       ["Expired Gyms", data.summary.expiredGyms],
//       ["Growth Rate", data.summary.growthRate],
//       [],
//       ["Month", "Revenue"],
//       ...data.revenueTrend.map((r) => [r.month, r.revenue]),
//     ];

//     const csv = rows.map((row) => row.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     saveAs(blob, "dashboard-report.csv");
//   };

//   /* ================= STATES ================= */

//   if (isLoading) {
//     return (
//       <Container maxWidth="xl">
//         <Skeleton width={300} height={40} />
//         <Grid container spacing={3}>
//           {[1, 2, 3, 4].map((i) => (
//             <Grid key={i} size={{ xs: 12, md: 3 }}>
//               <Skeleton variant="rectangular" height={120} />
//             </Grid>
//           ))}
//         </Grid>
//       </Container>
//     );
//   }

//   if (isError) {
//     return (
//       <Container maxWidth="md">
//         <Alert severity="error">
//           Failed to load dashboard data.
//         </Alert>
//       </Container>
//     );
//   }

//   if (!data || data.revenueTrend.length === 0) {
//     return (
//       <Container maxWidth="md">
//         <Alert severity="info">
//           No analytics data available.
//         </Alert>
//       </Container>
//     );
//   }

//   /* ================= UI ================= */

// return (

//     <Stack spacing={4}>
//       {/* HEADER */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             Analytics & Reports
//           </Typography>
//           <Typography variant="body2" color="text.secondary">
//             Monitor revenue, growth and subscription insights
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={2}>
//           <TextField
//             select
//             size="small"
//             value={range}
//             onChange={(e) => setRange(e.target.value)}
//           >
//             <MenuItem value="1m">Last 30 days</MenuItem>
//             <MenuItem value="3m">Last 3 months</MenuItem>
//             <MenuItem value="6m">Last 6 months</MenuItem>
//             <MenuItem value="12m">Last 12 months</MenuItem>
//           </TextField>

//           <Button
//             variant="contained"
//             startIcon={<DownloadIcon />}
//             onClick={exportCSV}
//           >
//             Export CSV
//           </Button>
//         </Stack>
//       </Stack>

//       <Divider />

//       {/* KPI CARDS */}
//       <Grid container spacing={3}>
//         {[
//           {
//             label: "Total Revenue",
//             value: formatCurrency(data.summary.totalRevenue),
//           },
//           { label: "Active Gyms", value: data.summary.activeGyms },
//           { label: "Expired Gyms", value: data.summary.expiredGyms },
//           {
//             label: "Growth Rate",
//             value: `${data.summary.growthRate}%`,
//           },
//         ].map((item, i) => (
//           <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
//             <Paper elevation={2}>
//               <Box p={3}>
//                 <Stack spacing={1}>
//                   <Typography variant="body2" color="text.secondary">
//                     {item.label}
//                   </Typography>
//                   <Typography variant="h5" fontWeight={700}>
//                     {item.value}
//                   </Typography>
//                 </Stack>
//               </Box>
//             </Paper>
//           </Grid>
//         ))}
//       </Grid>

//       {/* CHARTS SECTION */}
//       <Grid container spacing={3}>
//         {/* Revenue Chart */}
//         <Grid size={{ xs: 12, lg: 8 }}>
//           <Paper elevation={2}>
//             <Box p={3} height={400}>
//               <Stack spacing={2} height="100%">
//                 <Typography fontWeight={600}>
//                   Revenue Trend
//                 </Typography>

//                 <Box flex={1}>
//                   <ResponsiveContainer width="100%" height="100%">
//                     <LineChart data={data.revenueTrend}>
//                       <CartesianGrid strokeDasharray="3 3" />
//                       <XAxis dataKey="month" />
//                       <YAxis />
//                       <Tooltip formatter={(v) => formatCurrency(Number(v))} />
//                       <Line
//                         type="monotone"
//                         dataKey="revenue"
//                         stroke="#6366f1"
//                         strokeWidth={3}
//                         dot={false}
//                       />
//                     </LineChart>
//                   </ResponsiveContainer>
//                 </Box>
//               </Stack>
//             </Box>
//           </Paper>
//         </Grid>

//         {/* Subscription Pie */}
//         <Grid size={{ xs: 12, lg: 4 }}>
//           <Paper elevation={2}>
//             <Box p={3} height={400}>
//               <Stack spacing={2} height="100%">
//                 <Typography fontWeight={600}>
//                   Subscription Status
//                 </Typography>

//                 <Box flex={1}>
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Pie
//                         data={data.subscriptionStatus}
//                         dataKey="value"
//                         innerRadius={60}
//                         outerRadius={100}
//                       >
//                         {data.subscriptionStatus.map((_, i) => (
//                           <Cell
//                             key={i}
//                             fill={[
//                               "#6366f1",
//                               "#ef4444",
//                               "#22c55e",
//                               "#f59e0b",
//                             ][i]}
//                           />
//                         ))}
//                       </Pie>
//                       <Tooltip />
//                       <Legend />
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </Box>
//               </Stack>
//             </Box>
//           </Paper>
//         </Grid>

//         {/* Growth Bar Chart */}
//         <Grid size={{ xs: 12 }}>
//           <Paper elevation={2}>
//             <Box p={3} height={400}>
//               <Stack spacing={2} height="100%">
//                 <Typography fontWeight={600}>
//                   Gym Growth
//                 </Typography>

//                 <Box flex={1}>
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={data.gymGrowth}>
//                       <CartesianGrid strokeDasharray="3 3" />
//                       <XAxis dataKey="month" />
//                       <YAxis />
//                       <Tooltip />
//                       <Bar
//                         dataKey="gyms"
//                         radius={[8, 8, 0, 0]}
//                         fill="#22c55e"
//                       />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </Box>
//               </Stack>
//             </Box>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Stack>

// );

// }



"use client";

import {
  Box,
  Typography,
  Paper,
  Stack,
  Grid,
  Divider,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  Sector,
} from "recharts";

import DownloadIcon from "@mui/icons-material/Download";

/* ================= FETCH ================= */

const fetchDashboard = async (range: string) => {
  const res = await axios.get(
    `http://localhost:5000/reports/dashboard?range=${range}`
  );
  return res.data;
};

export default function ReportsPage() {
  const [range, setRange] = useState("6m");

  const { data } = useQuery({
    queryKey: ["dashboard-report", range],
    queryFn: () => fetchDashboard(range),
  });

  if (!data) return null;

  return (
    <Stack spacing={4}>
      {/* HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Analytics & Business Reports
          </Typography>
          <Typography color="text.secondary">
            Revenue insights & subscription performance
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <TextField
            select
            size="small"
            value={range}
            onChange={(e) => setRange(e.target.value)}
          >
            <MenuItem value="1m">30 Days</MenuItem>
            <MenuItem value="3m">3 Months</MenuItem>
            <MenuItem value="6m">6 Months</MenuItem>
            <MenuItem value="12m">12 Months</MenuItem>
          </TextField>

          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
          >
            Export Report
          </Button>
        </Stack>
      </Stack>

      <Divider />

      {/* STRATEGIC KPI */}
      <Grid container spacing={3}>
        {[
          {
            label: "Total Revenue",
            value: `₹${data.summary.totalRevenue}`,
          },
          {
            label: "Growth Rate",
            value: `${data.summary.growthRate}%`,
          },
          {
            label: "Active Gyms",
            value: data.summary.activeGyms,
          },
          {
            label: "Expired Gyms",
            value: data.summary.expiredGyms,
          },
        ].map((item, i) => (
          <Grid key={i} size={{ xs: 12, md: 3 }}>
            <Paper sx={{ p: 3 }}>
              <Typography fontSize={13} color="text.secondary">
                {item.label}
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {item.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* REVENUE TREND */}
      <Paper sx={{ p: 3 }}>
        <Typography fontWeight={600}>
          Revenue Trend
        </Typography>

        <Box height={350}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Paper>

      {/* GROWTH & SUBSCRIPTION */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography fontWeight={600}>
              Gym Growth
            </Typography>

            <Box height={300}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.gymGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="gyms" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography fontWeight={600}>
              Subscription Distribution
            </Typography>

            <Box height={300}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.subscriptionStatus}
                    dataKey="value"
                    outerRadius={100}
                    shape={(props: any) => {
                      const COLORS = ["#6366f1", "#ef4444", "#22c55e"];
                      const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, index } = props;

                      return (
                        <Sector
                          cx={cx}
                          cy={cy}
                          innerRadius={innerRadius}
                          outerRadius={outerRadius}
                          startAngle={startAngle}
                          endAngle={endAngle}
                          fill={COLORS[index % COLORS.length]}
                        />
                      );
                    }}
                  />

                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
