import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const AboutSection: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ mb: 4 }} id="about-section">
      <Paper elevation={3} sx={{ p: 4, backgroundColor: theme.palette.background.paper }}>
        <Typography variant="h4" component="h2" gutterBottom align="center" color="primary.dark" sx={{ fontFamily: 'Fredoka One, cursive' }}>
          Tentang Saya
        </Typography>
        <Typography variant="body1" paragraph sx={{ fontFamily: 'Balsamiq Sans, cursive', lineHeight: 1.8 }}>
          Halo! Saya Carlos Benedicto Simbolon, seorang Mahasiwa dengan hasrat untuk membangun aplikasi web yang bagus dan fungsional.
          Saya adalah mahasiswa Teknik Informatika di Soegijapranata Catholic University.
        </Typography>
        <Typography variant="body1" paragraph sx={{ fontFamily: 'Balsamiq Sans, cursive', lineHeight: 1.8 }}>
          Saya memiliki antusias tinggi untuk belajar hal baru seperti React, TypeScript, dan berbagai alat pengembangan web lainnya. 

        </Typography>
        <Typography variant="body1" paragraph sx={{ fontFamily: 'Balsamiq Sans, cursive', lineHeight: 1.8 }}>
          Di luar coding, saya suka cewek(normal) dan bermain game.
          Saya percaya dengan menekuni ini bisa menjadi modal yang mumpuni untuk kedepannya.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AboutSection;
