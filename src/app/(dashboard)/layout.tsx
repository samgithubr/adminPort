// // "use client";

// // import { ReactNode, useState } from "react";
// // import {
// //     Box,
// //     Drawer,
// //     List,
// //     ListItemButton,
// //     ListItemText,
// //     AppBar,
// //     Toolbar,
// //     Typography,
// //     IconButton,
// //     Avatar,
// //     Divider,
// // } from "@mui/material";
// // import MenuIcon from "@mui/icons-material/Menu";
// // import LogoutIcon from "@mui/icons-material/Logout";
// // import { useRouter } from "next/navigation";

// // const drawerWidth = 240;

// // export default function DashboardLayout({
// //     children,
// // }: {
// //     children: ReactNode;
// // }) {
// //     const [open, setOpen] = useState(false);
// //     const router = useRouter();

// //     const menuItems = [
// //         { label: "Dashboard", path: "/dashboard" },
// //         { label: "Members", path: "/members" },
// //         { label: "Reports", path: "/reports" },
// //     ];

// //     /* ================= Sidebar UI ================= */
// //     const drawerContent = (
// //         <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
// //             <Typography variant="h6" sx={{ p: 3, fontWeight: 700 }}>
// //                 🚀 MyApp
// //             </Typography>

// //             <Divider />

// //             <List sx={{ flex: 1 }}>
// //                 {menuItems.map((item) => (
// //                     <ListItemButton key={item.path} onClick={() => router.push(item.path)}>
// //                         <ListItemText primary={item.label} />
// //                     </ListItemButton>
// //                 ))}
// //             </List>

// //             <Divider />

// //             <List>
// //                 <ListItemButton onClick={() => router.push("/login")}>
// //                     <LogoutIcon sx={{ mr: 1 }} />
// //                     <ListItemText primary="Logout" />
// //                 </ListItemButton>
// //             </List>
// //         </Box>
// //     );

// //     /* ================= Layout ================= */
// //     return (
// //         <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f6f7fb" }}>
// //             {/* ===== Desktop Sidebar (pushes content) ===== */}
// //             <Drawer
// //                 variant="permanent"
// //                 open
// //                 sx={{
// //                     display: { xs: "none", md: "block" },
// //                     width: drawerWidth,
// //                     flexShrink: 0,
// //                     "& .MuiDrawer-paper": {
// //                         width: drawerWidth,
// //                         boxSizing: "border-box",
// //                         borderRight: "1px solid #eee",
// //                     },
// //                 }}
// //             >
// //                 {drawerContent}
// //             </Drawer>

// //             {/* ===== Mobile Sidebar (overlay) ===== */}
// //             <Drawer
// //                 variant="temporary"
// //                 open={open}
// //                 onClose={() => setOpen(false)}
// //                 sx={{
// //                     display: { xs: "block", md: "none" },
// //                     "& .MuiDrawer-paper": { width: drawerWidth },
// //                 }}
// //             >
// //                 {drawerContent}
// //             </Drawer>

// //             {/* ===== Main Content ===== */}
// //             <Box
// //                 component="main"
// //                 sx={{
// //                     flexGrow: 1,
// //                     display: "flex",
// //                     flexDirection: "column",

// //                 }}
// //             >
// //                 {/* ===== Topbar ===== */}
// //                 <AppBar
// //                     position="sticky"
// //                     elevation={0}
// //                     sx={{
// //                         bgcolor: "white",
// //                         color: "black",
// //                         borderBottom: "1px solid #eee",
// //                     }}
// //                 >
// //                     <Toolbar>
// //                         <IconButton
// //                             sx={{ display: { md: "none" } }}
// //                             onClick={() => setOpen(true)}
// //                         >
// //                             <MenuIcon />
// //                         </IconButton>

// //                         <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>
// //                             Dashboard
// //                         </Typography>

// //                         <Avatar sx={{ width: 36, height: 36 }}>U</Avatar>
// //                     </Toolbar>
// //                 </AppBar>

// //                 {/* ===== Page Content ===== */}
// //                 <Box sx={{ p: 4, flex: 1 }}>{children}</Box>
// //             </Box>
// //         </Box>
// //     );
// // }


// "use client";

// import { ReactNode, useState } from "react";
// import {
//   Box,
//   Drawer,
//   List,
//   ListItemButton,
//   ListItemText,
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Avatar,
//   Divider,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import LogoutIcon from "@mui/icons-material/Logout";
// import { useRouter, usePathname } from "next/navigation";
// import { AuthProvider } from "../context/AuthContext";
// import { useAuth } from "../context/AuthContext";
// import { Stack } from "@mui/material";

// const drawerWidth = 240;

// export default function DashboardLayout({ children }: { children: ReactNode }) {
//   const [open, setOpen] = useState(false);
//   const router = useRouter();
//   const pathname = usePathname();
//   const { user, loading, logout } = useAuth();


//   const menuItems = [
//     { label: "Dashboard", path: "/dashboard" },
//     { label: "Add Gym", path: "/superadmin/gyms/create" },
//     { label: "Members", path: "/dashboard/members" },
//     { label: "Reports", path: "/dashboard/reports" },
//   ];

//   const drawerContent = (
//     <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
//       <Typography variant="h6" sx={{ p: 3, fontWeight: 700 }}>
//         🏋️‍♀️ SamCoreOps
//       </Typography>

//       <Divider />

//       <List sx={{ flex: 1 }}>
//         {menuItems.map((item) => (
//           <ListItemButton
//             key={item.path}
//             selected={pathname === item.path} // highlight active
//             onClick={() => router.push(item.path)}
//           >
//             <ListItemText primary={item.label} />
//           </ListItemButton>
//         ))}
//       </List>

//       <Divider />

//       <List>
//         <ListItemButton onClick={() => router.push("/login")}>
//           <LogoutIcon sx={{ mr: 1 }} />
//           <ListItemText primary="Logout" />
//         </ListItemButton>
//       </List>
//     </Box>
//   );

//   return (

//     <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f6f7fb" }}>
//       {/* Desktop Sidebar */}
//       <Drawer
//         variant="permanent"
//         open
//         sx={{
//           display: { xs: "none", md: "block" },
//           width: drawerWidth,
//           flexShrink: 0,
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             borderRight: "1px solid #eee",
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       {/* Mobile Sidebar */}
//       <Drawer
//         variant="temporary"
//         open={open}
//         onClose={() => setOpen(false)}
//         sx={{
//           display: { xs: "block", md: "none" },
//           "& .MuiDrawer-paper": { width: drawerWidth },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       {/* Main Content */}
//       <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
//         <AppBar
//           position="sticky"
//           elevation={0}
//           sx={{ bgcolor: "white", color: "black", borderBottom: "1px solid #eee" }}
//         >
//           <Toolbar>
//             <IconButton sx={{ display: { md: "none" } }} onClick={() => setOpen(true)}>
//               <MenuIcon />
//             </IconButton>

//             <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>
//               Dashboard
//             </Typography>

//             <Stack direction="row" alignItems="center" spacing={1.5}>
//               <Typography fontSize={14} fontWeight={600}>
//                 {user?.name}
//               </Typography>

//               <Avatar sx={{ width: 36, height: 36 }}>
//                 {user?.name?.charAt(0).toUpperCase()}
//               </Avatar>
//             </Stack>

//           </Toolbar>
//         </AppBar>

//         <Box sx={{ p: 4, flex: 1 }}>{children}</Box>
//       </Box>
//     </Box>

//   );
// }


"use client";

import { ReactNode, useMemo, useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Stack,
  TextField,
  Badge,
  CssBaseline,
  Breadcrumbs,
} from "@mui/material";

import {
  Menu,
  ChevronLeft,
  Dashboard,
  FitnessCenter,
  Payment,
  BarChart,
  SupportAgent,
  People,
  Notifications,
  Settings,
  DarkMode,
  LightMode,
  Logout,
} from "@mui/icons-material";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import SubscriptionsIcon from "@mui/icons-material/Subscriptions";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

const drawerWidth = 260;
const miniWidth = 80;

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);

  const theme = useMemo(
    () => createTheme({ palette: { mode: dark ? "dark" : "light" } }),
    [dark]
  );

  /* ===== Role Based Menus ===== */

  const menu = [
    { label: "Dashboard", icon: <Dashboard />, path: "/dashboard" },
    { label: "Gyms", icon: <FitnessCenter />, path: "/superadmin/gyms/list" },
    { label: "Plans", icon: <Payment />, path: "/superadmin/plans" },
    { label: "Subscription", icon: <ReceiptLongIcon/>, path: "/superadmin/subscription" },
    { label: "Reports", icon: <BarChart />, path: "/superadmin/reports" },
    { label: "Tickets", icon: <SupportAgent />, path: "/superadmin/tickets" },
    { label: "Admins", icon: <People />, path: "/superadmin/admins" },
    { label: "Notifications", icon: <Notifications />, path: "/superadmin/notifications" },
    { label: "Settings", icon: <Settings />, path: "/superadmin/settings" },
  ];

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Stack direction="row" justifyContent="space-between" p={2}>
        {!collapsed && <Typography fontWeight={700}>SamCoreOps</Typography>}
        <IconButton onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <Menu /> : <ChevronLeft />}
        </IconButton>
      </Stack>

      <List>
        {menu.map((m) => (
          <ListItemButton
            key={m.path}
            selected={pathname.startsWith(m.path)}
            onClick={() => router.push(m.path)}
            sx={{ justifyContent: collapsed ? "center" : "flex-start" }}
          >
            {m.icon}
            {!collapsed && <ListItemText sx={{ ml: 1 }} primary={m.label} />}
          </ListItemButton>
        ))}
      </List>

      <Box flexGrow={1} />

      <ListItemButton
        onClick={() => {
          logout();
          router.push("/login");
        }}
      >
        <Logout />
        {!collapsed && <ListItemText sx={{ ml: 1 }} primary="Logout" />}
      </ListItemButton>
    </Box>
  );

  const crumbs = pathname.split("/").filter(Boolean);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box sx={{ display: "flex" }}>
        <Drawer
          variant="permanent"
          sx={{
            width: collapsed ? miniWidth : drawerWidth,
            "& .MuiDrawer-paper": {
              width: collapsed ? miniWidth : drawerWidth,
              transition: "0.3s",
            },
          }}
        >
          {drawer}
        </Drawer>

        <Box flexGrow={1}>
          <AppBar position="sticky" color="inherit" elevation={0}>
            <Toolbar>
              <Breadcrumbs sx={{ flexGrow: 1 }}>
                {crumbs.map((c, i) => (
                  <Typography key={i}>{c}</Typography>
                ))}
              </Breadcrumbs>

              <TextField size="small" placeholder="Search..." sx={{ mr: 2 }} />

              <IconButton>
                <Badge badgeContent={3} color="error">
                  <Notifications />
                </Badge>
              </IconButton>

              <IconButton onClick={() => setDark(!dark)}>
                {dark ? <LightMode /> : <DarkMode />}
              </IconButton>

              <Avatar sx={{ ml: 2 }}>{user?.name?.[0]}</Avatar>
            </Toolbar>
          </AppBar>

          <Box p={4}>{children}</Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
