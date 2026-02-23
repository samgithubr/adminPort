// // "use client";

// // import { useMemo, useState } from "react";

// // import {
// //   Box,
// //   Typography,
// //   Paper,
// //   Table,
// //   TableRow,
// //   TableCell,
// //   TableHead,
// //   TableBody,
// //   Chip,
// //   Button,
// //   Stack,
// //   TextField,
// //   MenuItem,
// //   InputAdornment,
// //   Grid,
// //   Divider,
// // } from "@mui/material";

// // import SearchIcon from "@mui/icons-material/Search";
// // import ReplyIcon from "@mui/icons-material/Reply";
// // import VisibilityIcon from "@mui/icons-material/Visibility";

// // /* ======================================================
// //    TYPES
// // ====================================================== */

// // type TicketStatus = "Open" | "Closed" | "Pending";

// // type Ticket = {
// //   id: number;
// //   title: string;
// //   gym: string;
// //   status: TicketStatus;
// //   createdAt: string;
// // };

// // /* ======================================================
// //    MOCK DATA (replace with API)
// // ====================================================== */

// // const mockTickets: Ticket[] = [
// //   {
// //     id: 1,
// //     title: "Payment gateway failed",
// //     gym: "FitZone",
// //     status: "Open",
// //     createdAt: "10 Feb 2026",
// //   },
// //   {
// //     id: 2,
// //     title: "Trainer login error",
// //     gym: "Iron Gym",
// //     status: "Closed",
// //     createdAt: "09 Feb 2026",
// //   },
// //   {
// //     id: 3,
// //     title: "Subscription not activated",
// //     gym: "Muscle Lab",
// //     status: "Pending",
// //     createdAt: "08 Feb 2026",
// //   },
// // ];

// // /* ======================================================
// //    SMALL COMPONENTS
// // ====================================================== */

// // function StatCard({
// //   label,
// //   value,
// // }: {
// //   label: string;
// //   value: number;
// // }) {
// //   return (
// //     <Paper
// //       sx={{
// //         p: 2.5,
// //         borderRadius: 3,
// //         boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
// //       }}
// //     >
// //       <Typography fontSize={13} color="text.secondary">
// //         {label}
// //       </Typography>

// //       <Typography variant="h6" fontWeight={700}>
// //         {value}
// //       </Typography>
// //     </Paper>
// //   );
// // }

// // function getChipColor(status: TicketStatus) {
// //   switch (status) {
// //     case "Open":
// //       return "warning";
// //     case "Closed":
// //       return "success";
// //     case "Pending":
// //       return "info";
// //   }
// // }

// // /* ======================================================
// //    PAGE
// // ====================================================== */

// // export default function TicketsPage() {
// //   const [search, setSearch] = useState("");
// //   const [status, setStatus] = useState("All");

// //   /* =============================
// //      Filtering logic (API-ready)
// //   ============================== */

// //   const filteredTickets = useMemo(() => {
// //     return mockTickets.filter((t) => {
// //       const matchesSearch =
// //         t.title.toLowerCase().includes(search.toLowerCase()) ||
// //         t.gym.toLowerCase().includes(search.toLowerCase());

// //       const matchesStatus =
// //         status === "All" ? true : t.status === status;

// //       return matchesSearch && matchesStatus;
// //     });
// //   }, [search, status]);

// //   const stats = useMemo(() => {
// //     return {
// //       total: mockTickets.length,
// //       open: mockTickets.filter((t) => t.status === "Open").length,
// //       pending: mockTickets.filter((t) => t.status === "Pending").length,
// //       closed: mockTickets.filter((t) => t.status === "Closed").length,
// //     };
// //   }, []);

// //   /* ================================================= */

// //   return (
// //     <Box p={3}>
// //       {/* ==================================================
// //           HEADER
// //       ================================================== */}
// //       <Stack
// //         direction="row"
// //         justifyContent="space-between"
// //         alignItems="center"
// //         mb={4}
// //       >
// //         <Box>
// //           <Typography variant="h5" fontWeight={700}>
// //             Support Tickets
// //           </Typography>
// //           <Typography variant="body2" color="text.secondary">
// //             Manage issues raised by gyms
// //           </Typography>
// //         </Box>
// //       </Stack>

// //       {/* ==================================================
// //           STATS CARDS
// //       ================================================== */}
// //       <Grid container spacing={3} mb={4}>
// //         <Grid size={{ xs: 12, md: 3 }}>
// //           <StatCard label="Total Tickets" value={stats.total} />
// //         </Grid>

// //         <Grid size={{ xs: 12, md: 3 }}>
// //           <StatCard label="Open" value={stats.open} />
// //         </Grid>

// //         <Grid size={{ xs: 12, md: 3 }}>
// //           <StatCard label="Pending" value={stats.pending} />
// //         </Grid>

// //         <Grid size={{ xs: 12, md: 3 }}>
// //           <StatCard label="Closed" value={stats.closed} />
// //         </Grid>
// //       </Grid>

// //       {/* ==================================================
// //           FILTER BAR
// //       ================================================== */}
// //       <Paper
// //         sx={{
// //           p: 2,
// //           mb: 3,
// //           borderRadius: 3,
// //           boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
// //         }}
// //       >
// //         <Stack direction="row" spacing={2}>
// //           <TextField
// //             size="small"
// //             placeholder="Search tickets or gyms..."
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             sx={{ width: 280 }}
// //             InputProps={{
// //               startAdornment: (
// //                 <InputAdornment position="start">
// //                   <SearchIcon fontSize="small" />
// //                 </InputAdornment>
// //               ),
// //             }}
// //           />

// //           <TextField
// //             select
// //             size="small"
// //             value={status}
// //             onChange={(e) => setStatus(e.target.value)}
// //             sx={{ width: 180 }}
// //           >
// //             <MenuItem value="All">All Status</MenuItem>
// //             <MenuItem value="Open">Open</MenuItem>
// //             <MenuItem value="Pending">Pending</MenuItem>
// //             <MenuItem value="Closed">Closed</MenuItem>
// //           </TextField>
// //         </Stack>
// //       </Paper>

// //       {/* ==================================================
// //           TABLE
// //       ================================================== */}
// //       <Paper
// //         sx={{
// //           borderRadius: 3,
// //           overflow: "hidden",
// //           boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
// //         }}
// //       >
// //         <Table>
// //           <TableHead>
// //             <TableRow sx={{ bgcolor: "grey.100" }}>
// //               <TableCell>ID</TableCell>
// //               <TableCell>Gym</TableCell>
// //               <TableCell>Issue</TableCell>
// //               <TableCell>Date</TableCell>
// //               <TableCell>Status</TableCell>
// //               <TableCell align="right">Actions</TableCell>
// //             </TableRow>
// //           </TableHead>

// //           <TableBody>
// //             {filteredTickets.map((t) => (
// //               <TableRow key={t.id} hover>
// //                 <TableCell>#{t.id}</TableCell>

// //                 <TableCell>{t.gym}</TableCell>

// //                 <TableCell>{t.title}</TableCell>

// //                 <TableCell>{t.createdAt}</TableCell>

// //                 <TableCell>
// //                   <Chip
// //                     label={t.status}
// //                     size="small"
// //                     color={getChipColor(t.status)}
// //                   />
// //                 </TableCell>

// //                 <TableCell align="right">
// //                   <Stack direction="row" spacing={1} justifyContent="flex-end">
// //                     <Button
// //                       size="small"
// //                       startIcon={<VisibilityIcon />}
// //                       variant="outlined"
// //                     >
// //                       View
// //                     </Button>

// //                     <Button
// //                       size="small"
// //                       startIcon={<ReplyIcon />}
// //                       variant="contained"
// //                     >
// //                       Reply
// //                     </Button>
// //                   </Stack>
// //                 </TableCell>
// //               </TableRow>
// //             ))}

// //             {filteredTickets.length === 0 && (
// //               <TableRow>
// //                 <TableCell colSpan={6} align="center">
// //                   No tickets found
// //                 </TableCell>
// //               </TableRow>
// //             )}
// //           </TableBody>
// //         </Table>
// //       </Paper>
// //     </Box>
// //   );
// // }

// "use client";

// import { useMemo, useState, useEffect } from "react";

// import {
//   Box,
//   Typography,
//   Paper,
//   Table,
//   TableRow,
//   TableCell,
//   TableHead,
//   TableBody,
//   Chip,
//   Button,
//   Stack,
//   TextField,
//   MenuItem,
//   InputAdornment,
//   Grid,
//   CircularProgress,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";

// import SearchIcon from "@mui/icons-material/Search";
// import ReplyIcon from "@mui/icons-material/Reply";
// import VisibilityIcon from "@mui/icons-material/Visibility";

// /* ======================================================
//    TYPES
// ====================================================== */

// type TicketStatus = "open" | "in_progress" | "closed";
// type TicketPriority = "low" | "medium" | "high";

// type Ticket = {
//   _id: string;
//   title: string;
//   description: string;
//   gym: { gymname: string };
//   status: TicketStatus;
//   priority: TicketPriority;
//   assignedTo?: string;
//   adminNote?: string;
//   createdAt: string;
// };

// /* ======================================================
//    SMALL COMPONENTS
// ====================================================== */

// function StatCard({ label, value }: { label: string; value: number }) {
//   return (
//     <Paper sx={{ p: 2.5, borderRadius: 3, boxShadow: "0 4px 18px rgba(0,0,0,0.05)" }}>
//       <Typography fontSize={13} color="text.secondary">{label}</Typography>
//       <Typography variant="h6" fontWeight={700}>{value}</Typography>
//     </Paper>
//   );
// }

// function statusColor(s: TicketStatus) {
//   if (s === "open") return "warning";
//   if (s === "closed") return "success";
//   return "info";
// }

// function priorityColor(p: TicketPriority) {
//   if (p === "high") return "error";
//   if (p === "medium") return "warning";
//   return "default";
// }

// /* ======================================================
//    PAGE
// ====================================================== */

// export default function TicketsPage() {
//   const [tickets, setTickets] = useState<Ticket[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All");

//   const [selected, setSelected] = useState<Ticket | null>(null);
//   const [note, setNote] = useState("");
//   const [assign, setAssign] = useState("");
//   const [priority, setPriority] = useState<TicketPriority>("low");


//   /* ================= FETCH ================= */

//   const fetchTickets = async () => {
//     const res = await fetch("http://localhost:5000/tickets", {
//       credentials: "include",
//     });

//     const data = await res.json();
//     setTickets(data);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchTickets();

//     // ✅ auto refresh every 15s
//     const timer = setInterval(fetchTickets, 15000);
//     return () => clearInterval(timer);
//   }, []);

//   /* ================= UPDATE ================= */

//   const updateTicket = async (id: string, payload: any) => {
//     await fetch(`http://localhost:5000/tickets/${id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify(payload),
//     });

//     fetchTickets();
//     setSelected(null);
//   };

//   /* ================= FILTER ================= */

//   const filteredTickets = useMemo(() => {
//     return tickets.filter((t) => {
//       const s =
//         t.title.toLowerCase().includes(search.toLowerCase()) ||
//         t.gym?.gymname?.toLowerCase().includes(search.toLowerCase());

//       const st = status === "All" ? true : t.status === status;

//       return s && st;
//     });
//   }, [tickets, search, status]);

//   /* ================= STATS ================= */

//   const stats = useMemo(() => {
//     return {
//       total: tickets.length,
//       open: tickets.filter((t) => t.status === "open").length,
//       pending: tickets.filter((t) => t.status === "in_progress").length,
//       closed: tickets.filter((t) => t.status === "closed").length,
//     };
//   }, [tickets]);

//   /* ================================================= */

//   if (loading)
//     return (
//       <Stack alignItems="center" mt={8}>
//         <CircularProgress />
//       </Stack>
//     );

//   return (
//     <Box p={3}>
//       {/* HEADER */}
//       <Typography variant="h5" fontWeight={700} mb={4}>
//         Support Tickets
//       </Typography>

//       {/* STATS */}
//       <Grid container spacing={3} mb={4}>
//         <Grid size={{ xs: 12, md: 3 }}><StatCard label="Total" value={stats.total} /></Grid>
//         <Grid size={{ xs: 12, md: 3 }}><StatCard label="Open" value={stats.open} /></Grid>
//         <Grid size={{ xs: 12, md: 3 }}><StatCard label="Pending" value={stats.pending} /></Grid>
//         <Grid size={{ xs: 12, md: 3 }}><StatCard label="Closed" value={stats.closed} /></Grid>
//       </Grid>

//       {/* FILTER BAR */}
//       <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
//         <Stack direction="row" spacing={2}>
//           <TextField
//             size="small"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start"><SearchIcon /></InputAdornment>
//               ),
//             }}
//           />

//           <TextField
//             select
//             size="small"
//             value={status}
//             onChange={(e) => setStatus(e.target.value)}
//           >
//             <MenuItem value="All">All</MenuItem>
//             <MenuItem value="open">Open</MenuItem>
//             <MenuItem value="in_progress">Pending</MenuItem>
//             <MenuItem value="closed">Closed</MenuItem>
//           </TextField>
//         </Stack>
//       </Paper>

//       {/* TABLE */}
//       <Paper sx={{ borderRadius: 3 }}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>#</TableCell>
//               <TableCell>Gym</TableCell>
//               <TableCell>Issue</TableCell>
//               <TableCell>Priority</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Date</TableCell>
//               <TableCell align="right">Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredTickets.map((t, i) => (
//               <TableRow key={t._id}>
//                 <TableCell>{i + 1}</TableCell>
//                 <TableCell>{t.gym?.gymname}</TableCell>
//                 <TableCell>{t.title}</TableCell>

//                 {/* ✅ Priority badge */}
//                 <TableCell>
//                   <Chip label={t.priority} color={priorityColor(t.priority)} size="small" />
//                 </TableCell>

//                 <TableCell>
//                   <Chip label={t.status} color={statusColor(t.status)} size="small" />
//                 </TableCell>

//                 <TableCell>
//                   {new Date(t.createdAt).toLocaleDateString()}
//                 </TableCell>

//                 <TableCell align="right">
//                   <Button
//                     startIcon={<VisibilityIcon />}
//                     size="small"
//                     onClick={() => {
//                       setSelected(t);
//                       setNote(t.adminNote || "");
//                       setAssign(t.assignedTo || "");
//                       setPriority(t.priority);
//                     }}

//                   >
//                     View
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </Paper>

//       {/* ======================================================
//          VIEW MODAL
//       ====================================================== */}

//       <Dialog open={!!selected} onClose={() => setSelected(null)} fullWidth>
//         {selected && (
//           <>
//             <DialogTitle>{selected.title}</DialogTitle>

//             <DialogContent>
//               <Stack spacing={2} mt={1}>
//                 <Typography>{selected.description}</Typography>

//                 <TextField
//                   label="Assign To"
//                   value={assign}
//                   onChange={(e) => setAssign(e.target.value)}
//                   fullWidth
//                 />

//                 <TextField
//                   label="Admin Notes"
//                   multiline
//                   rows={3}
//                   value={note}
//                   onChange={(e) => setNote(e.target.value)}
//                   fullWidth
//                 />

//                 <TextField
//                   select
//                   label="Priority"
//                   value={priority}
//                   onChange={(e) => setPriority(e.target.value as TicketPriority)}
//                 >
//                   <MenuItem value="low">Low</MenuItem>
//                   <MenuItem value="medium">Medium</MenuItem>
//                   <MenuItem value="high">High</MenuItem>
//                 </TextField>
//               </Stack>
//             </DialogContent>

//             <DialogActions>
//               <Button onClick={() => setSelected(null)}>Cancel</Button>

//               {/* Save → in progress */}
//               <Button
//                 variant="outlined"
//                 onClick={() =>
//                   updateTicket(selected._id, {
//                     status: "in_progress",
//                     priority,
//                     adminNote: note,
//                     assignedTo: assign,
//                   })
//                 }
//               >
//                 Save
//               </Button>

//               {/* Resolve → closed */}
//               <Button
//                 variant="contained"
//                 onClick={() =>
//                   updateTicket(selected._id, {
//                     status: "closed",
//                     priority,
//                     adminNote: note,
//                     assignedTo: assign,
//                   })
//                 }
//               >
//                 Resolve
//               </Button>
//             </DialogActions>

//           </>
//         )}
//       </Dialog>
//     </Box>
//   );
// }


"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  Chip,
  Button,
  Stack,
  TextField,
  MenuItem,
  InputAdornment,
  Grid,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Avatar,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";

/* ======================================================
   TYPES
====================================================== */

type TicketStatus = "open" | "in_progress" | "closed";
type TicketPriority = "low" | "medium" | "high";

type Ticket = {
  _id: string;
  title: string;
  description: string;
  gym: { gymname: string };
  status: TicketStatus;
  priority: TicketPriority;
  assignedTo?: string;
  adminNote?: string;
  createdAt: string;
};

/* ======================================================
   HELPERS
====================================================== */

function statusColor(s: TicketStatus) {
  if (s === "open") return "warning";
  if (s === "closed") return "success";
  return "info";
}

function priorityColor(p: TicketPriority) {
  if (p === "high") return "error";
  if (p === "medium") return "warning";
  return "default";
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        transition: "0.2s",
        "&:hover": { transform: "translateY(-3px)" },
      }}
    >
      <Typography fontSize={13} color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h5" fontWeight={700} mt={1}>
        {value}
      </Typography>
    </Paper>
  );
}

/* ======================================================
   PAGE
====================================================== */

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [selected, setSelected] = useState<Ticket | null>(null);
  const [note, setNote] = useState("");
  const [assign, setAssign] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("low");

  /* ================= FETCH ================= */

  const fetchTickets = async () => {
    const res = await fetch("http://localhost:5000/tickets", {
      credentials: "include",
    });
    const data = await res.json();
    setTickets(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTickets();
    const timer = setInterval(fetchTickets, 15000);
    return () => clearInterval(timer);
  }, []);

  /* ================= UPDATE ================= */

  const updateTicket = async (id: string, payload: any) => {
    await fetch(`http://localhost:5000/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    fetchTickets();
    setSelected(null);
  };

  /* ================= FILTER ================= */

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.gym?.gymname?.toLowerCase().includes(search.toLowerCase());

      const matchStatus = status === "All" ? true : t.status === status;

      return matchSearch && matchStatus;
    });
  }, [tickets, search, status]);

  /* ================= STATS ================= */

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter((t) => t.status === "open").length,
      progress: tickets.filter((t) => t.status === "in_progress").length,
      closed: tickets.filter((t) => t.status === "closed").length,
    };
  }, [tickets]);

  if (loading)
    return (
      <Stack alignItems="center" mt={10}>
        <CircularProgress />
      </Stack>
    );

  return (
    <Box p={4}>
      {/* ================= HEADER ================= */}
      <Stack mb={4}>
        <Typography variant="h4" fontWeight={700}>
          Support Tickets
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage and resolve issues raised by gyms
        </Typography>
      </Stack>

      {/* ================= STATS ================= */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Total Tickets" value={stats.total} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Open" value={stats.open} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="In Progress" value={stats.progress} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard label="Closed" value={stats.closed} />
        </Grid>
      </Grid>

      {/* ================= FILTER BAR ================= */}
      <Paper
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Search by issue or gym..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            size="small"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            sx={{ width: 200 }}
          >
            <MenuItem value="All">All Status</MenuItem>
            <MenuItem value="open">Open</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="closed">Closed</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {/* ================= TABLE ================= */}
      <Paper
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.100" }}>
              <TableCell>Ticket</TableCell>
              <TableCell>Gym</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredTickets.map((t) => (
              <TableRow key={t._id} hover>
                <TableCell>
                  <Stack>
                    <Typography fontWeight={600}>{t.title}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      #{t._id.slice(-6)}
                    </Typography>
                  </Stack>
                </TableCell>

                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Avatar sx={{ width: 28, height: 28 }}>
                      {t.gym?.gymname?.charAt(0)}
                    </Avatar>
                    <Typography>{t.gym?.gymname}</Typography>
                  </Stack>
                </TableCell>

                <TableCell>
                  <Chip
                    label={t.priority.toUpperCase()}
                    size="small"
                    color={priorityColor(t.priority)}
                  />
                </TableCell>

                <TableCell>
                  <Chip
                    label={t.status.replace("_", " ").toUpperCase()}
                    size="small"
                    color={statusColor(t.status)}
                  />
                </TableCell>

                <TableCell>
                  {new Date(t.createdAt).toLocaleDateString()}
                </TableCell>

                <TableCell align="right">
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<VisibilityIcon />}
                    onClick={() => {
                      setSelected(t);
                      setNote(t.adminNote || "");
                      setAssign(t.assignedTo || "");
                      setPriority(t.priority);
                    }}
                  >
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {filteredTickets.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No tickets found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* ================= MODAL ================= */}
      <Dialog open={!!selected} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        {selected && (
          <>
            <DialogTitle fontWeight={700}>
              {selected.title}
            </DialogTitle>

            <DialogContent>
              <Typography mb={2} color="text.secondary">
                {selected.description}
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2}>
                <TextField
                  label="Assign To"
                  value={assign}
                  onChange={(e) => setAssign(e.target.value)}
                  fullWidth
                />

                <TextField
                  label="Admin Notes"
                  multiline
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  fullWidth
                />

                <TextField
                  select
                  label="Priority"
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as TicketPriority)
                  }
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </TextField>
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setSelected(null)}>Cancel</Button>

              <Button
                variant="outlined"
                onClick={() =>
                  updateTicket(selected._id, {
                    status: "in_progress",
                    priority,
                    adminNote: note,
                    assignedTo: assign,
                  })
                }
              >
                Save
              </Button>

              <Button
                variant="contained"
                onClick={() =>
                  updateTicket(selected._id, {
                    status: "closed",
                    priority,
                    adminNote: note,
                    assignedTo: assign,
                  })
                }
              >
                Resolve
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
