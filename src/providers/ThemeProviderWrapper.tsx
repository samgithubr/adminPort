"use client";

import { ReactNode } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

const theme = createTheme({
  palette: {
    background: {
      default: "#f6f7fb",
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default function ThemeProviderWrapper({
  children,
}: {
  children: ReactNode;
}) {

const [queryClient] = useState(() => new QueryClient());

  return (
    <AppRouterCacheProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </QueryClientProvider>

    </AppRouterCacheProvider>
  );
}
