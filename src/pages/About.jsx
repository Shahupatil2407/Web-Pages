import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Paper,
  Chip,
} from "@mui/material";
import { Code, Brush, Group, Timeline } from "@mui/icons-material";

const About = () => {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Frontend Developer",
      avatar: "👩‍💻",
      description:
        "React.js specialist with 5+ years experience in modern web development.",
    },
    {
      name: "Mike Chen",
      role: "UI/UX Designer",
      avatar: "👨‍🎨",
      description:
        "Creative designer focused on user-centered design and Material UI expertise.",
    },
    {
      name: "Alex Rodriguez",
      role: "Full Stack Developer",
      avatar: "👨‍💼",
      description:
        "Full-stack engineer with expertise in React.js and backend technologies.",
    },
  ];

  const skills = [
    { name: "React.js", level: 95 },
    { name: "Material UI", level: 90 },
    { name: "JavaScript/ES6+", level: 92 },
    { name: "CSS3/SASS", level: 88 },
    { name: "Responsive Design", level: 94 },
    { name: "UI/UX Design", level: 85 },
  ];

  const values = [
    {
      icon: <Code />,
      title: "Innovation",
      description:
        "We embrace cutting-edge technologies to deliver modern solutions.",
    },
    {
      icon: <Brush />,
      title: "Design Excellence",
      description:
        "Every project reflects our commitment to beautiful, functional design.",
    },
    {
      icon: <Group />,
      title: "Collaboration",
      description:
        "We work closely with clients and UI/UX teams for optimal results.",
    },
    {
      icon: <Timeline />,
      title: "Growth",
      description: "Continuous learning and improvement drive our success.",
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
            About WebCraft
          </Typography>
          <Typography variant="h5" align="center" sx={{ opacity: 0.9 }}>
            Crafting Dynamic Web Experiences Since 2020
          </Typography>
        </Container>
      </Box>

      {/* Story Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" gutterBottom color="primary.main">
              Our Story
            </Typography>
            <Typography
              variant="body1"
              paragraph
              sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}
            >
              Founded in 2020, WebCraft emerged from a passion for creating
              exceptional web experiences. Our team specializes in developing
              dynamic, responsive web applications using React.js and Material
              UI, focusing on enhanced navigation flow and superior user
              experience.
            </Typography>
            <Typography
              variant="body1"
              paragraph
              sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}
            >
              We believe that great web development combines technical
              excellence with creative design. Our collaboration with UI/UX
              teams ensures that every project not only functions flawlessly but
              also provides an intuitive and engaging user journey.
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}
            >
              With over 50 successful projects completed, we continue to push
              the boundaries of what's possible in modern web development,
              always staying current with the latest technologies and design
              trends.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              elevation={10}
              sx={{
                p: 4,
                borderRadius: 4,
                background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                color: "white",
                textAlign: "center",
              }}
            >
              <Typography variant="h4" gutterBottom>
                🎯 Our Mission
              </Typography>
              <Typography variant="body1" sx={{ fontSize: "1.1rem" }}>
                To deliver cutting-edge web solutions that combine beautiful
                design with powerful functionality, enhancing user experiences
                and driving business success.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Values Section */}
      <Box sx={{ backgroundColor: "#f8f9fa", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom>
            Our Values
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6 }}
          >
            The principles that guide our work and relationships
          </Typography>

          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    textAlign: "center",
                    transition: "transform 0.3s ease",
                    "&:hover": { transform: "translateY(-5px)" },
                  }}
                  elevation={2}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        width: 48,
                        height: 48,
                        mx: "auto",
                        mb: 2,
                      }}
                    >
                      {value.icon}
                    </Avatar>
                    <Typography variant="h6" gutterBottom>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Meet Our Team
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 6 }}
        >
          Passionate professionals dedicated to web excellence
        </Typography>

        <Grid container spacing={4}>
          {team.map((member, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  textAlign: "center",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-5px)" },
                }}
                elevation={3}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography sx={{ fontSize: "4rem", mb: 2 }}>
                    {member.avatar}
                  </Typography>
                  <Typography variant="h5" gutterBottom>
                    {member.name}
                  </Typography>
                  <Chip label={member.role} color="primary" sx={{ mb: 2 }} />
                  <Typography variant="body2" color="text.secondary">
                    {member.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Skills Section */}
      <Box sx={{ backgroundColor: "#f8f9fa", py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom>
            Our Expertise
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="text.secondary"
            sx={{ mb: 6 }}
          >
            Technical skills that power our solutions
          </Typography>

          <Grid container spacing={4}>
            {skills.map((skill, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography variant="h6">{skill.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {skill.level}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Paper
              sx={{ p: 4, textAlign: "center", borderRadius: 2 }}
              elevation={2}
            >
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                50+
              </Typography>
              <Typography variant="h6">Projects Delivered</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper
              sx={{ p: 4, textAlign: "center", borderRadius: 2 }}
              elevation={2}
            >
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                5+
              </Typography>
              <Typography variant="h6">Years Experience</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper
              sx={{ p: 4, textAlign: "center", borderRadius: 2 }}
              elevation={2}
            >
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                100%
              </Typography>
              <Typography variant="h6">Client Satisfaction</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper
              sx={{ p: 4, textAlign: "center", borderRadius: 2 }}
              elevation={2}
            >
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                24/7
              </Typography>
              <Typography variant="h6">Support Available</Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
