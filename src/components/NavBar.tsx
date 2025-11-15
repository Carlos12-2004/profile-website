import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';   // <--- TAMBAHKAN INI
import { useTheme } from '@mui/material/styles';

const NavBar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const location = useLocation();   // <--- AMBIL ROUTE SEKARANG

  // tampilkan tombol balik HANYA jika di /projects atau /contact
  const showBackButton = location.pathname === '/projects' || location.pathname === '/contact';

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Proyek', path: '/projects' },
    { name: 'Kontak', path: '/contact' },
  ];

  const drawerList = (
    <Box
      sx={{
        width: 250,
        backgroundColor: theme.palette.primary.main,
        height: '100%'
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.name}
            component={Link}
            to={item.path}
            sx={{
              color: theme.palette.primary.contrastText,
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="sticky" elevation={4} sx={{ backgroundColor: 'black' }}>
      <Toolbar>

        {/* TOMBOL BALIK — hanya muncul di /projects dan /contact */}
        {showBackButton && (
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontFamily: 'Fredoka One, cursive',
              color: 'white',
            }}
          >
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              Balik ⤴︎
            </Link>
          </Typography>
        )}

        {/* Jika tombol balik tidak muncul, tetap buat flexGrow supaya layout rapi */}
        {!showBackButton && (
          <Box sx={{ flexGrow: 1 }} />
        )}

        {/* MENU DESKTOP */}
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          {navItems.map((item) => (
            <Button
              key={item.name}
              component={Link}
              to={item.path}
              sx={{
                mx: 1,
                fontFamily: 'Balsamiq Sans, cursive',
                color: 'white',
                transition: 'background-color 0.3s ease-in-out, color 0.3s ease-in-out',
                '&:hover': {
                  backgroundColor: theme.palette.primary.dark,
                  color: theme.palette.primary.contrastText,
                },
              }}
            >
              {item.name}
            </Button>
          ))}
        </Box>

        {/* MENU MOBILE */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <IconButton
            size="large"
            edge="start"
            aria-label="menu"
            onClick={toggleDrawer(true)}
            sx={{ color: 'white' }}
          >
            <MenuIcon />
          </IconButton>
          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={toggleDrawer(false)}
          >
            {drawerList}
          </Drawer>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
