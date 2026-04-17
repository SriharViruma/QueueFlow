import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Select,
  MenuItem,
} from '@mui/material';
import { departmentService, adminService } from '../services/api';
import { Department } from '../types';

const AdminDashboard: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openDeptDialog, setOpenDeptDialog] = useState(false);
  const [openDoctorDialog, setOpenDoctorDialog] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [doctorFormData, setDoctorFormData] = useState({ email: '', departmentId: '' });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const data = await departmentService.getDepartments();
      setDepartments(data);
    } catch (err) {
      setError('Failed to load departments');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async () => {
    if (!formData.name) {
      setError('Department name is required');
      return;
    }

    setLoading(true);
    try {
      await departmentService.createDepartment(formData.name, formData.description);
      setSuccess('Department created successfully!');
      setFormData({ name: '', description: '' });
      setOpenDeptDialog(false);
      loadDepartments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError((err as any).response?.data?.message || 'Failed to create department');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDoctor = async () => {
    if (!doctorFormData.email || !doctorFormData.departmentId) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      console.log('Adding doctor:', { email: doctorFormData.email, departmentId: doctorFormData.departmentId });
      const response = await departmentService.addDoctorToDepartment(doctorFormData.email, doctorFormData.departmentId);
      console.log('Doctor added response:', response);
      setSuccess('Doctor added to department successfully!');
      setDoctorFormData({ email: '', departmentId: '' });
      setOpenDoctorDialog(false);
      setTimeout(() => setSuccess(''), 3000);
      // Add delay to ensure backend has processed
      setTimeout(() => loadDepartments(), 500);
    } catch (err: any) {
      console.error('Error adding doctor:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add doctor';
      setError(errorMsg);
      console.log('Error details:', err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ background: '#f8f9fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ color: '#1a1a1a', fontWeight: 700 }}>
          Admin Dashboard
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            sx={{ color: '#7c5dfa', borderColor: '#7c5dfa' }}
            onClick={() => loadDepartments()}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            sx={{ background: '#7c5dfa' }}
            onClick={() => setOpenDeptDialog(true)}
          >
            Add Department
          </Button>
          <Button
            variant="contained"
            sx={{ background: '#60a5fa' }}
            onClick={() => setOpenDoctorDialog(true)}
          >
            Add Doctor
          </Button>
        </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
              Departments
            </Typography>
            {loading ? (
              <CircularProgress />
            ) : departments.length > 0 ? (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: '#7c5dfa' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Department Name</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Description</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 700 }}>Doctors</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {departments.map((dept) => (
                      <TableRow key={dept._id}>
                        <TableCell sx={{ fontWeight: 700 }}>{dept.name}</TableCell>
                        <TableCell>{dept.description}</TableCell>
                        <TableCell>
                          {dept.doctors && dept.doctors.length > 0 ? (
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                              {(dept.doctors as any[]).map((doc, idx) => (
                                <Typography key={idx} variant="body2">
                                  • {typeof doc === 'object' ? doc.name || doc.email : doc}
                                </Typography>
                              ))}
                            </Box>
                          ) : (
                            <Typography variant="body2" color="textSecondary">
                              No doctors assigned
                            </Typography>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography color="textSecondary">No departments yet. Create one to get started!</Typography>
            )}
          </CardContent>
        </Card>

        {/* Add Department Dialog */}
        <Dialog open={openDeptDialog} onClose={() => setOpenDeptDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Add New Department</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              fullWidth
              label="Department Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDeptDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              sx={{ background: '#7c5dfa' }}
              onClick={handleAddDepartment}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add Doctor Dialog */}
        <Dialog open={openDoctorDialog} onClose={() => setOpenDoctorDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Add Doctor to Department</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              fullWidth
              label="Doctor Email"
              type="email"
              value={doctorFormData.email}
              onChange={(e) => setDoctorFormData({ ...doctorFormData, email: e.target.value })}
              placeholder="doctor@example.com"
            />
            <Select
              fullWidth
              value={doctorFormData.departmentId}
              onChange={(e) => setDoctorFormData({ ...doctorFormData, departmentId: e.target.value })}
              displayEmpty
            >
              <MenuItem value="">-- Select Department --</MenuItem>
              {departments.map((dept) => (
                <MenuItem key={dept._id} value={dept._id}>
                  {dept.name}
                </MenuItem>
              ))}
            </Select>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDoctorDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              sx={{ background: '#60a5fa' }}
              onClick={handleAddDoctor}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Add Doctor'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
