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
  Avatar,
  TextField,
  InputAdornment,
  Pagination,
} from "@mui/material";
import { Search, AccessTime, Person, ArrowForward } from "@mui/icons-material";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const blogPosts = [
    {
      id: 1,
      title: "5 React.js Best Practices for Better Performance",
      excerpt:
        "Learn essential React.js optimization techniques that will make your applications faster and more efficient.",
      content:
        "React.js performance optimization is crucial for modern web applications...",
      category: "React.js",
      author: "Sarah Johnson",
      date: "2025-01-15",
      readTime: "5 min read",
      image: "⚛️",
      tags: ["React", "Performance", "JavaScript"],
    },
    {
      id: 2,
      title: "Material UI Design System: Complete Guide",
      excerpt:
        "A comprehensive guide to implementing Material UI components and creating consistent user interfaces.",
      content:
        "Material UI provides a robust set of components based on Google's Material Design...",
      category: "UI/UX",
      author: "Mike Chen",
      date: "2025-01-12",
      readTime: "8 min read",
      image: "🎨",
      tags: ["Material UI", "Design", "Components"],
    },
    {
      id: 3,
      title: "Building Responsive Web Applications with CSS Grid",
      excerpt:
        "Master CSS Grid layout techniques for creating responsive and flexible web layouts.",
      content:
        "CSS Grid revolutionizes how we create layouts in modern web development...",
      category: "CSS",
      author: "Alex Rodriguez",
      date: "2025-01-10",
      readTime: "6 min read",
      image: "📱",
      tags: ["CSS", "Responsive", "Layout"],
    },
    {
      id: 4,
      title: "JavaScript ES6+ Features Every Developer Should Know",
      excerpt:
        "Explore modern JavaScript features that will improve your code quality and development speed.",
      content:
        "Modern JavaScript brings powerful features that enhance developer productivity...",
      category: "JavaScript",
      author: "Sarah Johnson",
      date: "2025-01-08",
      readTime: "10 min read",
      image: "🚀",
      tags: ["JavaScript", "ES6+", "Modern Web"],
    },
    {
      id: 5,
      title: "Web Accessibility: Making Your Site Inclusive",
      excerpt:
        "Learn how to create accessible web applications that work for everyone, including users with disabilities.",
      content:
        "Web accessibility ensures that your applications can be used by everyone...",
      category: "Accessibility",
      author: "Mike Chen",
      date: "2025-01-05",
      readTime: "7 min read",
      image: "♿",
      tags: ["Accessibility", "Inclusive Design", "WCAG"],
    },
    {
      id: 6,
      title: "Modern Web Development Workflow with Vite",
      excerpt:
        "Discover how Vite can revolutionize your development workflow with fast builds and hot module replacement.",
      content:
        "Vite provides an incredibly fast development experience for modern web projects...",
      category: "Tools",
      author: "Alex Rodriguez",
      date: "2025-01-03",
      readTime: "5 min read",
      image: "⚡",
      tags: ["Vite", "Build Tools", "Development"],
    },
    {
      id: 7,
      title: "State Management in React: Redux vs Context API",
      excerpt:
        "Compare different state management solutions and learn when to use each approach in your React applications.",
      content:
        "State management is a crucial aspect of React application development...",
      category: "React.js",
      author: "Sarah Johnson",
      date: "2025-01-01",
      readTime: "12 min read",
      image: "🔄",
      tags: ["React", "State Management", "Redux"],
    },
    {
      id: 8,
      title: "Progressive Web Apps: The Future of Web Development",
      excerpt:
        "Learn how to build Progressive Web Apps that provide native app-like experiences on the web.",
      content:
        "Progressive Web Apps combine the best of web and mobile applications...",
      category: "PWA",
      author: "Mike Chen",
      date: "2024-12-28",
      readTime: "9 min read",
      image: "📲",
      tags: ["PWA", "Mobile", "Service Workers"],
    },
  ];

  const categories = [
    "All",
    "React.js",
    "UI/UX",
    "CSS",
    "JavaScript",
    "Accessibility",
    "Tools",
    "PWA",
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
            Our Blog
          </Typography>
          <Typography variant="h5" align="center" sx={{ opacity: 0.9 }}>
            Insights, tutorials, and best practices in web development
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Search and Filters */}
        <Box sx={{ mb: 6 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {categories.map((category) => (
                  <Chip
                    key={category}
                    label={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    color={
                      selectedCategory === category ? "primary" : "default"
                    }
                    variant={
                      selectedCategory === category ? "filled" : "outlined"
                    }
                    sx={{ cursor: "pointer" }}
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Featured Post */}
        {currentPosts.length > 0 && (
          <Card sx={{ mb: 6, overflow: "hidden" }} elevation={3}>
            <Grid container>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    height: { xs: 250, md: 400 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                    fontSize: "6rem",
                  }}
                >
                  {currentPosts[0].image}
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <CardContent
                  sx={{
                    p: 4,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Chip
                    label="Featured"
                    color="primary"
                    size="small"
                    sx={{ alignSelf: "flex-start", mb: 2 }}
                  />
                  <Typography variant="h4" gutterBottom>
                    {currentPosts[0].title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {currentPosts[0].excerpt}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32 }}>
                        <Person />
                      </Avatar>
                      <Typography variant="body2">
                        {currentPosts[0].author}
                      </Typography>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                    >
                      <AccessTime fontSize="small" />
                      <Typography variant="body2">
                        {currentPosts[0].readTime}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mt: "auto" }}>
                    <Button variant="contained" endIcon={<ArrowForward />}>
                      Read More
                    </Button>
                  </Box>
                </CardContent>
              </Grid>
            </Grid>
          </Card>
        )}

        {/* Blog Posts Grid */}
        <Grid container spacing={4}>
          {currentPosts.slice(1).map((post) => (
            <Grid item xs={12} md={6} lg={4} key={post.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  },
                }}
                elevation={2}
              >
                <Box
                  sx={{
                    height: 200,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
                    fontSize: "3rem",
                  }}
                >
                  {post.image}
                </Box>

                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      mb: 2,
                    }}
                  >
                    <Chip
                      label={post.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(post.date)}
                    </Typography>
                  </Box>

                  <Typography variant="h6" gutterBottom>
                    {post.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" paragraph>
                    {post.excerpt}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: "auto",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar sx={{ width: 24, height: 24 }}>
                        <Person fontSize="small" />
                      </Avatar>
                      <Typography variant="caption">{post.author}</Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {post.readTime}
                    </Typography>
                  </Box>

                  <Button
                    variant="text"
                    endIcon={<ArrowForward />}
                    sx={{ mt: 2, p: 0, alignSelf: "flex-start" }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
            />
          </Box>
        )}

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h5" gutterBottom>
              No articles found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search terms or filters
            </Typography>
          </Box>
        )}
      </Container>

      {/* Newsletter Section */}
      <Box
        sx={{
          background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
          color: "white",
          py: 8,
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography variant="h3" gutterBottom>
            Stay Updated
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Subscribe to our newsletter for the latest web development insights
            and tutorials
          </Typography>
          <Box sx={{ display: "flex", gap: 2, maxWidth: 400, mx: "auto" }}>
            <TextField
              fullWidth
              placeholder="Enter your email"
              variant="filled"
              sx={{
                backgroundColor: "rgba(255,255,255,0.1)",
                "& .MuiFilledInput-root": {
                  backgroundColor: "rgba(255,255,255,0.1)",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.2)",
                  },
                },
                "& .MuiInputBase-input": {
                  color: "white",
                },
                "& .MuiInputLabel-root": {
                  color: "rgba(255,255,255,0.7)",
                },
              }}
            />
            <Button
              variant="contained"
              sx={{
                backgroundColor: "white",
                color: "primary.main",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Blog;
