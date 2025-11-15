import React from 'react';
import { Grid, Box, Avatar, Typography, Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { useTheme } from '@mui/material/styles';

import MyProfilePic from '../assets/images-giga.jpeg';

const HeaderSection: React.FC = () => {
  const theme = useTheme();

  return (
    <Grid
      container
      direction="column"
      justifyContent="center"
      alignItems="center"
      sx={{
        minHeight: '70vh',
        backgroundImage: `linear-gradient(135deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.dark} 90%)`,
        color: 'white',
        textAlign: 'center',
        py: 6,
        px: 2,
        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.3)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Emoji Dekorasi */}
      <Box
        sx={{
          position: 'absolute',
          top: 20,
          right: 20,
          fontSize: { xs: '3rem', md: '5rem' },
          transform: 'rotate(15deg)',
          opacity: 0.8,
          filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.2))',
        }}
      >
        🍌
      </Box>
      <Box
        sx={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          fontSize: { xs: '3rem', md: '5rem' },
          transform: 'rotate(-15deg)',
          opacity: 0.8,
          filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.2))',
        }}
      >
        🤪
      </Box>

      {/* Avatar */}
      <Grid size={{ xs: 8, md: 4 }}>
        <Avatar
          alt="Foto Profil Anda"
          src={MyProfilePic || 'https://via.placeholder.com/250/FDD835/212121?text=Me!'}
          sx={{
            width: 220,
            height: 220,
            mb: 3,
            border: '8px solid #B0BEC5',
            boxShadow: '0px 0px 25px rgba(0, 0, 0, 0.4)',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': {
              transform: 'scale(1.05) rotate(5deg)',
            },
            mx: 'auto',
          }}
        />
      </Grid>

      {/* Nama */}
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontFamily: 'Fredoka One, cursive',
            textShadow: '2px 2px 5px rgba(0,0,0,0.3)',
          }}
        >
          Carlos Benedicto Simbolon
        </Typography>
      </Grid>

      {/* Deskripsi */}
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            opacity: 0.9,
            fontFamily: 'Balsamiq Sans, cursive',
            textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
          }}
        >
          Mahasiswa Ilmu Komputer SCU | Minion Developer
        </Typography>
      </Grid>

      {/* Tombol */}
      <Grid size={{ xs: 12, md: 6 }}>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<DownloadIcon />}
          href="public/CV - Carlos Benedicto Simbolon1.pdf"
          download
          sx={{
            py: 1.5,
            px: 3,
            fontWeight: 'bold',
            transition: 'transform 0.2s',
            '&:hover': {
              transform: 'scale(1.1)',
              backgroundColor: theme.palette.secondary.light,
            },
            fontFamily: 'Balsamiq Sans, cursive',
            boxShadow: '0px 5px 15px rgba(0,0,0,0.2)',
          }}
        >
          Unduh Resume
        </Button>
      </Grid>
    </Grid>
  );
};

export default HeaderSection;
