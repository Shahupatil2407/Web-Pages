import React from "react";
import { Box, Container, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.dark",
        color: "white",
        py: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" align="center">
          © 2025 WebCraft. Built with React.js & Material UI.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
