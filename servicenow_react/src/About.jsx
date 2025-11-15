import { Box, Typography, Card, CardContent, Divider } from "@mui/material";

export default function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        padding: 4,
      }}
    >
     
      <Box
        sx={{
          textAlign: "center",
          marginBottom: 6,
        }}
      >
        <Typography variant="h3" fontWeight="bold" color="primary">
          About This Application
        </Typography>

        <Typography
          variant="h6"
          sx={{
            marginTop: 2,
            color: "text.secondary",
            maxWidth: "700px",
            marginX: "auto",
          }}
        >
          A full-stack ServiceNow Incident Management application built with
          React, Vite, Material UI, and a secure Node.js backend using OAuth
          PKCE authentication.
        </Typography>
      </Box>

      {/* ---------- CARD SECTION ---------- */}
      <Card
        sx={{
          maxWidth: 850,
          margin: "0 auto",
          padding: 4,
          borderRadius: 4,
          boxShadow: 5,
          backgroundColor: "white",
        }}
      >
        <CardContent>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Application Overview
          </Typography>

          <Typography variant="body1" sx={{ marginBottom: 3, lineHeight: 1.7 }}>
            This application delivers a custom UI for managing ServiceNow incidents.
            It enables users to securely log in, view records, create new
            incidents, update them, and delete unwanted entries—all through a
            clean, modern interface. The backend follows a secure BFF (Backend
            for Frontend) pattern, ensuring safe integration with ServiceNow
            REST APIs.
          </Typography>

          <Divider sx={{ marginY: 3 }} />

          <Typography variant="h6" fontWeight="bold">
            Key Features
          </Typography>

          <Typography variant="body1" sx={{ marginTop: 2, lineHeight: 1.9 }}>
            • Secure login using OAuth 2.0 PKCE  
            • View, create, update, delete ServiceNow incidents  
            • Modern UI built with Material UI & Vite  
            • Dark/Light theme toggle  
            • Axios integration with backend  
            • Node.js Express backend as secure BFF  
            • Responsive design for all devices  
          </Typography>

          <Divider sx={{ marginY: 3 }} />

          <Typography variant="h6" fontWeight="bold">
            Tech Stack
          </Typography>

          <Typography variant="body1" sx={{ marginTop: 2, lineHeight: 1.9 }}>
            • <b>Frontend:</b> React, Vite, Material UI  
            • <b>Backend:</b> Node.js, Express  
            • <b>Integration:</b> ServiceNow REST APIs, OAuth PKCE  
            • <b>Utilities:</b> Axios, crypto APIs  
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
