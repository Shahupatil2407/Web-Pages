import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tabs,
  Tab,
} from "@mui/material";
import {
  Close,
  Launch,
  GitHub,
  Web,
  PhoneIphone,
  Dashboard,
} from "@mui/icons-material";

const Portfolio = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      category: "Web App",
      description:
        "Modern e-commerce dashboard built with React.js and Material UI featuring real-time analytics, inventory management, and responsive design.",
      image: "🛒",
      technologies: ["React.js", "Material UI", "Chart.js", "Node.js"],
      features: [
        "Real-time sales analytics",
        "Inventory management system",
        "Customer relationship tools",
        "Responsive design for all devices",
        "Dark/Light theme toggle",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "web",
    },
    {
      id: 2,
      title: "Task Management App",
      category: "Mobile App",
      description:
        "Collaborative task management application with drag-and-drop functionality, team collaboration features, and real-time updates.",
      image: "📋",
      technologies: ["React.js", "Material UI", "DnD Kit", "Firebase"],
      features: [
        "Drag and drop task organization",
        "Team collaboration tools",
        "Real-time synchronization",
        "File attachment support",
        "Progress tracking",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "mobile",
    },
    {
      id: 3,
      title: "Portfolio Website",
      category: "Website",
      description:
        "Creative portfolio website for a design agency with smooth animations, interactive galleries, and optimized performance.",
      image: "🎨",
      technologies: ["React.js", "Material UI", "Framer Motion", "Vite"],
      features: [
        "Smooth scroll animations",
        "Interactive project gallery",
        "Contact form integration",
        "SEO optimized",
        "Performance optimized",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "web",
    },
    {
      id: 4,
      title: "Learning Management System",
      category: "Web App",
      description:
        "Comprehensive LMS platform with course management, student progress tracking, and interactive learning tools.",
      image: "🎓",
      technologies: ["React.js", "Material UI", "Video.js", "PostgreSQL"],
      features: [
        "Course content management",
        "Student progress tracking",
        "Interactive quizzes",
        "Video streaming",
        "Certificate generation",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "web",
    },
    {
      id: 5,
      title: "Weather Dashboard",
      category: "Dashboard",
      description:
        "Interactive weather dashboard with location-based forecasts, charts, and weather alerts with beautiful Material UI components.",
      image: "🌤️",
      technologies: ["React.js", "Material UI", "OpenWeather API", "Charts.js"],
      features: [
        "Current weather display",
        "7-day forecast charts",
        "Location-based search",
        "Weather alerts",
        "Favorite locations",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "dashboard",
    },
    {
      id: 6,
      title: "Social Media Analytics",
      category: "Dashboard",
      description:
        "Comprehensive social media analytics platform with engagement tracking, content performance metrics, and automated reporting.",
      image: "📊",
      technologies: ["React.js", "Material UI", "D3.js", "Express.js"],
      features: [
        "Multi-platform analytics",
        "Engagement tracking",
        "Content performance metrics",
        "Automated reporting",
        "Custom dashboard widgets",
      ],
      demoUrl: "#",
      codeUrl: "#",
      type: "dashboard",
    },
  ];

  const categories = [
    { label: "All Projects", value: "all", icon: <Web /> },
    { label: "Web Apps", value: "web", icon: <Web /> },
    { label: "Mobile Apps", value: "mobile", icon: <PhoneIphone /> },
    { label: "Dashboards", value: "dashboard", icon: <Dashboard /> },
  ];

  const filteredProjects =
    selectedTab === 0
      ? projects
      : projects.filter((project) => {
          const categoryValue = categories[selectedTab]?.value;
          return project.type === categoryValue;
        });

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedProject(null);
  };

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
            Our Portfolio
          </Typography>
          <Typography variant="h5" align="center" sx={{ opacity: 0.9 }}>
            Showcasing dynamic web applications built with React.js and Material
            UI
          </Typography>
        </Container>
      </Box>

      {/* Filter Tabs */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
          <Tabs
            value={selectedTab}
            onChange={(e, newValue) => setSelectedTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ "& .MuiTab-root": { minHeight: 60 } }}
          >
            {categories.map((category, index) => (
              <Tab
                key={category.value}
                icon={category.icon}
                label={category.label}
                iconPosition="start"
                sx={{ textTransform: "none", fontSize: "1rem" }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Projects Grid */}
        <Grid container spacing={4}>
          {filteredProjects.map((project) => (
            <Grid item xs={12} md={6} lg={4} key={project.id}>
              <Card
                sx={{
                  height: "100%",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                  },
                }}
                elevation={3}
                onClick={() => handleProjectClick(project)}
              >
                <Box
                  sx={{
                    height: 200,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                    fontSize: "4rem",
                  }}
                >
                  {project.image}
                </Box>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 1,
                    }}
                  >
                    <Typography variant="h6" component="h3">
                      {project.title}
                    </Typography>
                    <Chip
                      label={project.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {project.description}
                  </Typography>

                  <Box
                    sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}
                  >
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                    {project.technologies.length > 3 && (
                      <Chip
                        label={`+${project.technologies.length - 3}`}
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Box>

                  <Button variant="contained" fullWidth endIcon={<Launch />}>
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Project Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        {selectedProject && (
          <>
            <DialogTitle
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="h5">{selectedProject.title}</Typography>
              <IconButton onClick={handleCloseDialog}>
                <Close />
              </IconButton>
            </DialogTitle>
            <DialogContent>
              <Box
                sx={{
                  height: 300,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                  borderRadius: 2,
                  mb: 3,
                  fontSize: "6rem",
                }}
              >
                {selectedProject.image}
              </Box>

              <Typography variant="body1" paragraph>
                {selectedProject.description}
              </Typography>

              <Typography variant="h6" gutterBottom>
                Key Features:
              </Typography>
              <Box component="ul" sx={{ mb: 3, pl: 3 }}>
                {selectedProject.features.map((feature, index) => (
                  <Typography
                    component="li"
                    key={index}
                    variant="body2"
                    sx={{ mb: 0.5 }}
                  >
                    {feature}
                  </Typography>
                ))}
              </Box>

              <Typography variant="h6" gutterBottom>
                Technologies Used:
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                {selectedProject.technologies.map((tech) => (
                  <Chip key={tech} label={tech} variant="outlined" />
                ))}
              </Box>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<Launch />}
                  href={selectedProject.demoUrl}
                  target="_blank"
                  disabled
                >
                  Live Demo
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<GitHub />}
                  href={selectedProject.codeUrl}
                  target="_blank"
                  disabled
                >
                  Source Code
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>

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
            Inspired by Our Work?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Let's create something amazing for your business
          </Typography>
          <Button
            variant="contained"
            size="large"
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

export default Portfolio;
