    // src/pages/ContactPage.tsx
    import React from 'react';
    import { Box, Container, Typography } from '@mui/material';
    import ContactSection from '../components/ContactSection'; // Akan kita gunakan kembali

    const ContactPage: React.FC = () => {
    return (
        <Box sx={{ py: 4 }}>
        <Container maxWidth="md">
            <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4, color: 'primary.dark', fontFamily: 'Fredoka One, cursive' }}>
            You can Contact Me!
            </Typography>
            <ContactSection />
        </Container>
        </Box>
    );
    };

    export default ContactPage;
    