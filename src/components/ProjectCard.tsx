import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
} from '@mui/material';
import { GitHub, OpenInNew } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  githubLink?: string;
  liveDemoLink?: string;
  gdocsLink?: string;
  deadLink?: string;
}

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        },
        backgroundColor: theme.palette.background.paper,
      }}
    >
      {/* Gambar */}
      <CardMedia
        component="img"
        height="180"
        image={project.imageUrl}
        alt={project.title}
        sx={{
          objectFit: 'cover',
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
        }}
      />

      {/* Konten */}
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography
          gutterBottom
          variant="h5"
          sx={{
            fontFamily: `'Fredoka One', cursive, sans-serif`,
            color: theme.palette.primary.dark,
          }}
        >
          {project.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontFamily: `'Balsamiq Sans', cursive, sans-serif`,
            lineHeight: 1.5,
          }}
        >
          {project.description}
        </Typography>
      </CardContent>

      {/* Tombol */}
      <CardActions sx={{ justifyContent: 'flex-end', px: 3, pb: 3, gap: 1 }}>
        {project.githubLink && (
          <Button
            size="small"
            startIcon={<GitHub />}
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            color="secondary"
            sx={{ borderRadius: 50, textTransform: 'none' }}
          >
            GitHub
          </Button>
        )}

        {project.liveDemoLink && (
          <Button
            size="small"
            startIcon={<OpenInNew />}
            href={project.liveDemoLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="primary"
            sx={{ borderRadius: 50, textTransform: 'none' }}
          >
            Demo
          </Button>
        )}

        {project.gdocsLink && (
          <Button
            size="small"
            startIcon={<OpenInNew />}
            href={project.gdocsLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="primary"
            sx={{ borderRadius: 50, textTransform: 'none' }}
          >
            Docs
          </Button>
        )}

        {project.deadLink && (
          <Button
            size="small"
            startIcon={<OpenInNew />}
            href={project.deadLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="primary"
            sx={{ borderRadius: 50, textTransform: 'none' }}
          >
            Dead Link
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
