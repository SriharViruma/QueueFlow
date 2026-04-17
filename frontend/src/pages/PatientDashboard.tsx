import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import { departmentService, queueService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Department, QueueItem } from '../types';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [queue, setQueue] = useState<QueueItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadDepartments();
    // Restore saved department on login
    const savedDept = localStorage.getItem('lastSelectedDept');
    if (savedDept) {
      setSelectedDept(savedDept);
    }
  }, [user?.id]);

  const loadDepartments = async () => {
    try {
      const data = await departmentService.getDepartments();
      setDepartments(data);
    } catch (err) {
      setError('Failed to load departments');
    }
  };

  const loadQueue = async () => {
    if (!user?.id || !selectedDept) return;
    try {
      const data = await queueService.getQueuePosition(user.id, selectedDept);
      setQueue(data);
      setError('');
    } catch (err) {
      console.error('Queue error:', err);
      // Keep existing queue data on refresh - don't clear it on error
      setError('Failed to refresh queue position');
    }
  };

  const handleJoinQueue = async () => {
    if (!selectedDept) {
      setError('Please select a department');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await queueService.joinQueue(selectedDept);
      setQueue(data);
      setSuccess('Successfully joined the queue!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError((err as any).response?.data?.message || 'Failed to join queue');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (selectedDept) loadQueue();
  };

  useEffect(() => {
    loadQueue();
    // Auto-refresh queue position every 5 seconds
    const interval = setInterval(() => {
      loadQueue();
    }, 5000);
    return () => clearInterval(interval);
  }, [selectedDept]);

  // Save selected department to localStorage
  useEffect(() => {
    if (selectedDept) {
      localStorage.setItem('lastSelectedDept', selectedDept);
    }
  }, [selectedDept]);

  return (
    <Box sx={{ background: '#f8f9fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ mb: 4, color: '#1a1a1a', fontWeight: 700 }}>
          Patient Dashboard
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Grid container spacing={4}>
          {/* Join Queue Card */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
                  Select Department & Join Queue
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    placeholder="Select Department"
                  >
                    <MenuItem value="">-- Select Department --</MenuItem>
                    {departments.map((dept) => (
                      <MenuItem key={dept._id} value={dept._id}>
                        {dept.name}
                      </MenuItem>
                    ))}
                  </Select>
                  <Button
                    variant="contained"
                    sx={{ background: '#7c5dfa' }}
                    onClick={handleJoinQueue}
                    disabled={loading || !selectedDept}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Join Queue'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Queue Position Card */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Your Queue Position
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ color: '#7c5dfa', borderColor: '#7c5dfa' }}
                    onClick={handleRefresh}
                  >
                    Refresh
                  </Button>
                </Box>
                {queue ? (
                  <Box>
                    <Box sx={{ mb: 2, p: 2, background: '#f0f0f0', borderRadius: 2 }}>
                      <Typography variant="body2" color="textSecondary">
                        Token Number
                      </Typography>
                      <Typography variant="h3" sx={{ color: '#7c5dfa', fontWeight: 700 }}>
                        {queue.tokenNumber}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2, p: 2, background: '#f0f0f0', borderRadius: 2 }}>
                      <Typography variant="body2" color="textSecondary">
                        Position in Queue
                      </Typography>
                      <Typography variant="h4" sx={{ color: '#60a5fa', fontWeight: 700 }}>
                        {queue.position}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2, p: 2, background: '#f0f0f0', borderRadius: 2 }}>
                      <Typography variant="body2" color="textSecondary">
                        Status
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          color: queue.status === 'waiting' ? '#ff9800' : '#4caf50',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                        }}
                      >
                        {queue.status}
                      </Typography>
                    </Box>
                  </Box>
                ) : (
                  <Typography color="textSecondary">No queue selected or not in queue yet</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PatientDashboard;
