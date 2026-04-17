import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Smart Queue Management',
      description: 'Real-time queue tracking with automatic token generation and position updates.',
    },
    {
      title: 'Department-Based Organization',
      description: 'Organize patient queues by departments and specialties for better management.',
    },
    {
      title: 'Multi-Role Dashboard',
      description: 'Patient, Doctor, and Admin dashboards tailored to different needs.',
    },
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Hospital Administrator',
      text: 'QueueFlow has reduced patient wait times by 40% and improved our operational efficiency significantly.',
    },
    {
      name: 'John Smith',
      role: 'Patient',
      text: 'No more standing in long queues. I can now track my position and estimated wait time from home.',
    },
    {
      name: 'Dr. Ahmed Hassan',
      role: 'Senior Doctor',
      text: 'The system is intuitive and helps us manage patients seamlessly throughout our departments.',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #7c5dfa 0%, #60a5fa 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h1" sx={{ mb: 2, fontSize: { xs: '2rem', md: '3.5rem' } }}>
            Smart Hospital Queue Management
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, fontSize: '1.2rem', opacity: 0.95 }}>
            Transform patient experience with real-time queue tracking, smart department organization, and seamless multi-role management.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{ background: 'white', color: '#7c5dfa', fontWeight: 700 }}
              onClick={() => navigate('/auth?type=signup')}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{ borderColor: 'white', color: 'white' }}
              onClick={() => navigate('/auth?type=login')}
            >
              Sign In
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 10, background: '#f8f9fa' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ textAlign: 'center', mb: 8, color: '#1a1a1a' }}>
            Why Choose QueueFlow?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <CheckCircleIcon sx={{ color: '#7c5dfa', mr: 2, fontSize: '2rem' }} />
                      <Typography variant="h5">{feature.title}</Typography>
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ textAlign: 'center', mb: 8, color: '#1a1a1a' }}>
            What Our Users Say
          </Typography>
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card>
                  <CardContent>
                    <Typography variant="body1" sx={{ mb: 2, fontStyle: 'italic' }}>
                      "{testimonial.text}"
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#7c5dfa' }}>
                      {testimonial.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {testimonial.role}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ background: '#7c5dfa', color: 'white', py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ mb: 4 }}>
            Ready to streamline your hospital operations?
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{ background: 'white', color: '#7c5dfa', fontWeight: 700 }}
            onClick={() => navigate('/auth?type=signup')}
          >
            Start Free Trial
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Landing;
