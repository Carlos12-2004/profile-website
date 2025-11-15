import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const Footer: React.FC = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        py: 3,
        px: 2,
        mt: 'auto', 
        backgroundColor: theme.palette.text.primary, 
        color: 'white', 
        textAlign: 'center',
        borderTop: `1px solid ${theme.palette.grey[700]}`,
        pb: { xs: 4, md: 3 },
      }}
    >
      <Typography variant="body2" color="inherit" sx={{ fontFamily: 'Balsamiq Sans, cursive' }}>
        {'© '}
        {new Date().getFullYear()}{' '}
        Carlos Benedicto Simbolon. All rights reserved.
      </Typography>

      <Typography variant="caption" color="inherit" paragraph sx={{ mt: 0.5, mb: 1, display: 'block', fontFamily: 'Balsamiq Sans, cursive' }}>
        "Berkarya dengan hati, belajar pake AI tanpa henti."
      </Typography>
      
      <Typography variant="caption" color="inherit" paragraph sx={{ mt: 1, display: 'block', fontFamily: 'Balsamiq Sans, cursive' }}>
        Dibuat dengan 🍌 dan React + MUI
      </Typography>
    </Box>
  );
};

export default Footer;
