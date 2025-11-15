import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Link as MuiLink,
  Grid
} from '@mui/material';
import { Email, GitHub, Instagram, WhatsApp } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

const ContactSection: React.FC = () => {
  const theme = useTheme();

  return (
    <Box sx={{ mb: 4 }} id="contact-section">
      <Paper elevation={3} sx={{ p: 4, backgroundColor: theme.palette.background.paper }}>
        
        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          align="center"
          color="primary.dark"
          sx={{ fontFamily: 'Fredoka One, cursive' }}
        >
          Hubungi Saya
        </Typography>

        <Typography
          variant="body1"
          align="center"
          sx={{ fontFamily: 'Balsamiq Sans, cursive' }}
        >
          Tertarik bekerja sama, ingin sekadar menyapa?, memberi kritik dan saran? atau ada hal lain yang ingin disampaikan?
          Silakan hubungi saya lewat tombol sosial media di bawah!
        </Typography>

        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          align="center"
          sx={{ mt: 3, fontFamily: 'Fredoka One, cursive' }}
        >
          Temukan Saya di:
        </Typography>

        {/* GRID SOSIAL MEDIA — MUI v6 (Grid v2) */}
        <Grid container spacing={2} justifyContent="center" sx={{ mt: 2 }}>
          {/* Gmail */}
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              variant="outlined"
              startIcon={<Email />}
              href="https://mail.google.com/mail/?view=cm&fs=1&to=23k10046@student.unika.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              component={MuiLink}
              color="secondary"
              sx={{ borderRadius: 50, width: { xs: '100%', sm: 'auto' } }}
            >
              Gmail
            </Button>
          </Grid>

          {/* WhatsApp */}
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              variant="outlined"
              startIcon={<WhatsApp />}
              href="https://wa.me/6282241648414"
              target="_blank"
              rel="noopener noreferrer"
              component={MuiLink}
              color="secondary"
              sx={{ borderRadius: 50, width: { xs: '100%', sm: 'auto' } }}
            >
              WhatsApp
            </Button>
          </Grid>

          {/* GitHub */}
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              variant="outlined"
              startIcon={<GitHub />}
              href="https://github.com/Carlos12-2004"
              target="_blank"
              rel="noopener noreferrer"
              component={MuiLink}
              color="secondary"
              sx={{ borderRadius: 50, width: { xs: '100%', sm: 'auto' } }}
            >
              GitHub
            </Button>
          </Grid>

          {/* Instagram */}
          <Grid size={{ xs: 12, sm: 'auto' }}>
            <Button
              variant="outlined"
              startIcon={<Instagram />}
              href="https://instagram.com/arlendts"
              target="_blank"
              rel="noopener noreferrer"
              component={MuiLink}
              color="secondary"
              sx={{ borderRadius: 50, width: { xs: '100%', sm: 'auto' } }}
            >
              Instagram
            </Button>
          </Grid>
        </Grid>

      </Paper>
    </Box>
  );
};

export default ContactSection;
