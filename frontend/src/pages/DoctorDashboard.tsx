import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from '@mui/material';
import { queueService, departmentService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { QueueItem, Department } from '../types';

const DoctorDashboard: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Refresh user data to get latest departmentId
    refreshUser();
  }, []);

  useEffect(() => {
    if (user?.departmentId) {
      // Doctor is assigned to a department
      setSelectedDept(user.departmentId);
    } else {
      setError('You are not assigned to any department');
    }
  }, [user?.departmentId]);

  const loadDepartments = async () => {
    try {
      const data = await departmentService.getDepartments();
      setDepartments(data);
    } catch (err) {
      setError('Failed to load departments');
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadQueue = async () => {
    if (!selectedDept) return;
    setLoading(true);
    setError('');
    try {
      const data = await queueService.getQueueByDepartment(selectedDept);
      setQueue(data);
      if (data.length === 0) {
        console.log('No patients in queue for this department');
      }
    } catch (err) {
      console.error('Queue error:', err);
      setError((err as any).response?.data?.message || 'Failed to load queue');
      setQueue([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDept) {
      loadQueue();
      // Auto-refresh queue every 3 seconds
      const interval = setInterval(() => {
        loadQueue();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedDept]);

  const handleServePatient = async (queueId: string) => {
    try {
      await queueService.servePatient(queueId);
      setSuccess('Patient marked as served!');
      loadQueue();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to serve patient');
    }
  };

  return (
    <Box sx={{ background: '#f8f9fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ mb: 4, color: '#1a1a1a', fontWeight: 700 }}>
          Doctor Dashboard
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Your Assigned Department
            </Typography>
            {selectedDept ? (
              <Typography variant="body1" sx={{ color: '#7c5dfa', fontWeight: 700, fontSize: '1.1rem' }}>
                {departments.find((d) => d._id === selectedDept)?.name || 'Loading...'}
              </Typography>
            ) : (
              <Typography variant="body1" color="error">
                No department assigned. Please contact admin.
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Patient Queue
              </Typography>
              <Button
                variant="outlined"
                size="small"
                sx={{ color: '#7c5dfa', borderColor: '#7c5dfa' }}
                onClick={() => loadQueue()}
                disabled={loading}
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </Button>
            </Box>
            {loading ? (
              <CircularProgress />
            ) : queue.length > 0 ? (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: '#7c5dfa' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Token #</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Position</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Patient Name</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Email</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {queue.map((item) => (
                      <TableRow key={item._id}>
                        <TableCell sx={{ fontWeight: 700, color: '#7c5dfa' }}>{item.tokenNumber}</TableCell>
                        <TableCell>{item.position}</TableCell>
                        <TableCell>
                          {typeof item.patientId === 'object' && item.patientId ? 
                            (item.patientId as any).name || 'Unknown' 
                            : 'Unknown'}
                        </TableCell>
                        <TableCell>
                          {typeof item.patientId === 'object' && item.patientId ? 
                            (item.patientId as any).email || 'N/A' 
                            : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Typography
                            sx={{
                              color: item.status === 'waiting' ? '#ff9800' : '#4caf50',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                            }}
                          >
                            {item.status}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {item.status === 'waiting' && (
                            <Button
                              variant="contained"
                              size="small"
                              sx={{ background: '#4caf50' }}
                              onClick={() => handleServePatient(item._id)}
                            >
                              Serve
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography color="textSecondary">No patients in queue</Typography>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default DoctorDashboard;
