import React from 'react';
import { AppBar, Toolbar, Button, Container, Box, Menu, MenuItem, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ background: '#ffffff', color: '#000', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box sx={{ fontWeight: 700, fontSize: '1.5rem', color: '#7c5dfa' }}>QueueFlow</Box>
          </Link>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
            {!isAuthenticated ? (
              <>
                <Button color="inherit" onClick={() => navigate('/auth?type=login')}>
                  Login
                </Button>
                <Button color="inherit" variant="contained" sx={{ background: '#7c5dfa' }} onClick={() => navigate('/auth?type=signup')}>
                  Sign Up
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit">{user?.role}</Button>
                <Button
                  color="inherit"
                  onClick={() => {
                    if (user?.role === 'patient') navigate('/patient');
                    else if (user?.role === 'doctor') navigate('/doctor');
                    else navigate('/admin');
                  }}
                >
                  Dashboard
                </Button>
                <Button color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
          </Box>

          <IconButton
            size="large"
            aria-label="menu"
            sx={{ display: { xs: 'flex', md: 'none' } }}
            onClick={handleMenu}
          >
            <MenuIcon />
          </IconButton>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            {!isAuthenticated ? (
              <>
                <MenuItem onClick={() => { navigate('/auth?type=login'); handleClose(); }}>Login</MenuItem>
                <MenuItem onClick={() => { navigate('/auth?type=signup'); handleClose(); }}>Sign Up</MenuItem>
              </>
            ) : (
              <>
                <MenuItem onClick={() => { navigate(user?.role === 'patient' ? '/patient' : user?.role === 'doctor' ? '/doctor' : '/admin'); handleClose(); }}>
                  Dashboard
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </>
            )}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
