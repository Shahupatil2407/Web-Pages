import React from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      title: "Modern Development",
      description:
        "Built with React.js and latest web technologies for optimal performance.",
    },
    {
      title: "Beautiful UI/UX",
      description:
        "Material Design principles for intuitive and engaging user experiences.",
    },
    {
      title: "Fast & Optimized",
      description: "Lightning-fast loading times and smooth navigation flow.",
    },
    {
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security and reliability for your applications.",
    },
    {
      title: "Responsive Design",
      description:
        "Perfectly adapted for all devices - desktop, tablet, and mobile.",
    },
    {
      title: "24/7 Support",
      description:
        "Continuous support and maintenance for all your web projects.",
    },
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
    { number: "5+", label: "Years Experience" },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h1"
                sx={{
                  mb: 3,
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                }}
              >
                Dynamic Web Pages with
                <Box
                  component="span"
                  sx={{ display: "block", color: "#FFD700" }}
                >
                  Modern Design
                </Box>
              </Typography>
              <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
                We create stunning, responsive web applications using React.js
                and Material UI to enhance user experience and navigation flow.
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/portfolio"
                  sx={{
                    backgroundColor: "white",
                    color: "primary.main",
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  View Our Work
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/contact"
                  sx={{
                    borderColor: "white",
                    color: "white",
                    "&:hover": { borderColor: "#FFD700", color: "#FFD700" },
                  }}
                >
                  Get Started
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: 400,
                }}
              >
                <Box
                  sx={{
                    p: 4,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 4,
                    textAlign: "center",
                  }}
                >
                  <Typography variant="h4" gutterBottom>
                    🚀 Web Innovation
                  </Typography>
                  <Typography variant="body1">
                    Building the future of web experiences
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Card
                elevation={2}
                sx={{
                  p: 3,
                  textAlign: "center",
                  borderRadius: 2,
                  "&:hover": {
                    transform: "translateY(-5px)",
                    transition: "transform 0.3s ease",
                  },
                }}
              >
                <Typography variant="h3" color="primary.main" fontWeight="bold">
                  {stat.number}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ backgroundColor: "#f8f9fa", py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography variant="h2" gutterBottom>
              Why Choose Our Solutions?
            </Typography>
            <Typography variant="h6" color="text.secondary">
              We deliver exceptional web experiences with cutting-edge
              technology
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    textAlign: "center",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "translateY(-10px)" },
                  }}
                  elevation={3}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
          color: "white",
          py: 8,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" gutterBottom>
            Ready to Start Your Project?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Let's collaborate to bring your vision to life with modern web
            technologies
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/contact"
            sx={{
              backgroundColor: "white",
              color: "primary.main",
              px: 4,
              py: 1.5,
              "&:hover": { backgroundColor: "#f5f5f5" },
            }}
          >
            Start Your Project
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
