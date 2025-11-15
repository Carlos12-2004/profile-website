import React from 'react';
import { Typography, Chip, Stack, Paper, Grid } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import WebIcon from '@mui/icons-material/Web';
import StorageIcon from '@mui/icons-material/Storage';
import BuildIcon from '@mui/icons-material/Build';
import { useTheme } from '@mui/material/styles';

const programmingSkills = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Ba-na-naScript',
];
const frontendSkills = [
  'React.js', 'Next.js', 'HTML5', 'CSS3', 'MUI', 'Tailwind CSS', 'Redux', 'Poopaye UI',
];
const backendSkills = [
  'Node.js', 'Express.js', 'RESTful APIs', 'SQL', 'MongoDB', 'PostgreSQL', 'Firebase', 'GelatoDB',
];
const toolsSkills = [
  'Git', 'GitHub', 'Docker', 'VS Code', 'Figma', 'Postman', 'Jira', 'Agile', 'King Bob Workflow',
];

const SkillsSection: React.FC = () => {
  const theme = useTheme();

  const renderSkillsCategory = (title: string, skills: string[], Icon: React.ElementType) => (
    <Grid
      key={title} size={{ xs: 12 }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        mb: 3
      }}
    >
      <Typography
        variant="h6"
        gutterBottom
        align="center"
        sx={{
          mt: 1,
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          fontFamily: 'Fredoka One, cursive',
        }}
      >
        <Icon sx={{ color: theme.palette.secondary.dark }} /> {title}
      </Typography>

      {/* CHIPS MENYAMPING */}
      <Stack
        direction="row"
        flexWrap="wrap"
        spacing={1}
        justifyContent="center"
        sx={{
          '& .MuiChip-root': {
            borderRadius: 15,
            fontWeight: 'bold',
            fontFamily: 'Balsamiq Sans, cursive',
            backgroundColor: theme.palette.primary.light,
            color: theme.palette.text.primary,
            border: `1px solid ${theme.palette.primary.dark}`,
            transition: 'transform 0.2s ease-in-out',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0px 2px 5px rgba(0,0,0,0.1)',
              backgroundColor: theme.palette.primary.main,
            },
            px: 1,
          },
        }}
      >
        {skills.map((skill, index) => (
          <Chip key={index} label={skill} size="medium" />
        ))}
      </Stack>
    </Grid>
  );

  return (
    <Grid container justifyContent="center" sx={{ mb: 4 }}>
      <Grid size={{ xs: 12 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography
            variant="h4"
            align="center"
            color="primary.dark"
            sx={{ fontFamily: 'Fredoka One, cursive' }}
            gutterBottom
          >
            Keahlian Saya
          </Typography>

          {/* KATEGORI VERTICAL SATU PER SATU */}
          <Grid container direction="column" alignItems="center">
            {renderSkillsCategory("Bahasa Pemrograman", programmingSkills, CodeIcon)}
            {renderSkillsCategory("Pengembangan Frontend", frontendSkills, WebIcon)}
            {renderSkillsCategory("Backend & Database", backendSkills, StorageIcon)}
            {renderSkillsCategory("Alat & Alur Kerja", toolsSkills, BuildIcon)}
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default SkillsSection;
