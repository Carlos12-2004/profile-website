import React from 'react';
import { Box, Container } from '@mui/material';
import HeaderSection from '../components/HeaderSection';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';

const HomePage: React.FC = () => {
  return (
    <Box>
      <HeaderSection />
      <Container maxWidth="md">
        <AboutSection />
        <SkillsSection />
      </Container>
    </Box>
  );
};

export default HomePage;