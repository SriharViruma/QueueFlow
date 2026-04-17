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
} from '@mui/material';
import { departmentService } from '../services/api';
import { Department } from '../types';

const AdminDashboard: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openDeptDialog, setOpenDeptDialog] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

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
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {departments.map((dept) => (
                      <TableRow key={dept._id}>
                        <TableCell sx={{ fontWeight: 700 }}>{dept.name}</TableCell>
                        <TableCell>{dept.description}</TableCell>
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


      </Container>
    </Box>
  );
};

export default AdminDashboard;
