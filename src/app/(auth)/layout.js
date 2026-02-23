"use client";
import { Box, Container, Paper } from "@mui/material";


export default function AuthLayout({ children }) {
  return (
    <Box>
      <Container maxWidth="sm">
        <Paper>
          {children}
        </Paper>
      </Container>
    </Box>
  );
}