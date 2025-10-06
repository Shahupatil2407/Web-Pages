import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Chip,
} from "@mui/material";
import {
  Web,
  PhoneIphone,
  Speed,
  Security,
  Support,
  Analytics,
  CheckCircle,
  ArrowForward,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: <Web />,
      title: "Web Application Development",
      description:
        "Custom web applications built with React.js and modern technologies for optimal performance and user experience.",
      features: [
        "React.js Development",
        "Material UI Implementation",
        "Responsive Design",
        "Cross-browser Compatibility",
        "SEO Optimization",
      ],
      price: "Starting at $2,500",
    },
    {
      icon: <PhoneIphone />,
      title: "Responsive Design",
      description:
        "Mobile-first approach ensuring your website looks and works perfectly on all devices and screen sizes.",
      features: [
        "Mobile-first Design",
        "Tablet Optimization",
        "Desktop Enhancement",
        "Touch-friendly Interface",
        "Performance Optimization",
      ],
      price: "Starting at $1,200",
    },
    {
      icon: <Speed />,
      title: "Performance Optimization",
      description:
        "Speed optimization services to ensure lightning-fast loading times and smooth navigation flow.",
      features: [
        "Code Splitting",
        "Lazy Loading",
        "Bundle Optimization",
        "Cache Strategies",
        "Performance Monitoring",
      ],
      price: "Starting at $800",
    },
    {
      icon: <Security />,
      title: "Security Implementation",
      description:
        "Enterprise-grade security measures to protect your web applications and user data.",
      features: [
        "Authentication Systems",
        "Data Encryption",
        "Security Audits",
        "HTTPS Implementation",
        "Regular Updates",
      ],
      price: "Starting at $1,000",
    },
    {
      icon: <Support />,
      title: "Maintenance & Support",
      description:
        "24/7 technical support and regular maintenance to keep your website running smoothly.",
      features: [
        "24/7 Technical Support",
        "Regular Updates",
        "Bug Fixes",
        "Performance Monitoring",
        "Backup Services",
      ],
      price: "Starting at $300/month",
    },
    {
      icon: <Analytics />,
      title: "Analytics & Insights",
      description:
        "Comprehensive analytics implementation to track user behavior and optimize performance.",
      features: [
        "Google Analytics Setup",
        "User Behavior Tracking",
        "Performance Metrics",
        "Custom Dashboards",
        "Monthly Reports",
      ],
      price: "Starting at $500",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description:
        "We analyze your requirements and create a detailed project roadmap.",
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description:
        "UI/UX design phase with Material UI components and user flow optimization.",
    },
    {
      step: "03",
      title: "Development",
      description:
        "React.js development with modern best practices and clean code architecture.",
    },
    {
      step: "04",
      title: "Testing & Launch",
      description:
        "Comprehensive testing followed by deployment and go-live support.",
    },
  ];

  return (
    <Box className="fade-in">
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          py: { xs: 6, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom>
            Our Services
          </Typography>
          <Typography variant="h5" align="center" sx={{ opacity: 0.9 }}>
            Comprehensive web development solutions for modern businesses
          </Typography>
        </Container>
      </Box>

      {/* Services Grid */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                  },
                }}
                elevation={3}
              >
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Box
                      sx={{
                        bgcolor: "primary.main",
                        color: "white",
                        p: 1,
                        borderRadius: 2,
                        mr: 2,
                      }}
                    >
                      {service.icon}
                    </Box>
                    <Typography variant="h6" component="h3">
                      {service.title}
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3 }}
                  >
                    {service.description}
                  </Typography>

                  <List dense>
                    {service.features.map((feature, idx) => (
                      <ListItem key={idx} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 30 }}>
                          <CheckCircle color="primary" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText
                          primary={feature}
                          primaryTypographyProps={{ fontSize: "0.9rem" }}
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Box sx={{ mt: "auto", pt: 3 }}>
                    <Chip
                      label={service.price}
                      color="primary"
                      variant="outlined"
                      sx={{ mb: 2 }}
                    />
                    <Button
                      variant="contained"
                      fullWidth
                      endIcon={<ArrowForward />}
                      component={Link}
                      to="/contact"
                    >
                      Get Started
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Process Section */}
      <Box sx={{ backgroundColor: "#f8f9fa", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom>
            Our Development Process
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6 }}
          >
            A streamlined approach to deliver exceptional results
          </Typography>

          <Grid container spacing={4}>
            {process.map((step, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Paper
                  sx={{
                    p: 3,
                    textAlign: "center",
                    height: "100%",
                    position: "relative",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      transition: "transform 0.3s ease",
                    },
                  }}
                  elevation={2}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                    }}
                  >
                    {step.step}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {step.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Technologies Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Technologies We Use
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 6 }}
        >
          Modern tools and frameworks for superior results
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: "center",
            mb: 6,
          }}
        >
          {[
            "React.js",
            "Material UI",
            "JavaScript ES6+",
            "TypeScript",
            "CSS3/SASS",
            "HTML5",
            "Vite",
            "Webpack",
            "Node.js",
            "Git",
            "Docker",
            "AWS",
          ].map((tech) => (
            <Chip
              key={tech}
              label={tech}
              variant="outlined"
              sx={{
                fontSize: "1rem",
                py: 2,
                px: 1,
                "&:hover": { backgroundColor: "primary.light", color: "white" },
              }}
            />
          ))}
        </Box>
      </Container>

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
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Let's discuss your project and create something amazing together
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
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
              Contact Us
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/portfolio"
              sx={{
                borderColor: "white",
                color: "white",
                px: 4,
                py: 1.5,
                "&:hover": { borderColor: "#FFD700", color: "#FFD700" },
              }}
            >
              View Portfolio
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Services;
