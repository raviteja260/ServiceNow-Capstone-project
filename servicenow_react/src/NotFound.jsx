import { Box, Typography } from "@mui/material";

export default function NotFound() {
    return(
        <div>
            <Box 
  sx={{ 
    height: "80vh", 
    display: "flex", 
    justifyContent: "center", 
    alignItems: "center" 
  }}
>
  <Typography 
    variant="h5"
    sx={{ 
      fontWeight: 600,
      color: "text.secondary"
    }}
  >
    Page Not Found (404)
  </Typography>
</Box>

        </div>
    )
}