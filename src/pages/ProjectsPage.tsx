import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import ProjectCard from '../components/ProjectCard';
import { useTheme } from '@mui/material/styles';


const projects = [
  {
    id: 1,
    title: 'SoundScout - Aplikasi Pengenalan Musik Berbasis Web (2024)',
    description: `Aplikasi pengenalan musik berbasis web yang memanfaatkan teknologi speech recognition dan machine learning.
    Pengguna dapat memahami musik berbagai genre dan mengidentifikasi lagu dengan akurasi tinggi. (sudah habis hostingnya) `,
    imageUrl: 'https://placehold.co/400x250/FDD835/212121?text=Bello!',
    githubLink: 'https://github.com/Carlos12-2004/laravel_uas',
    deadLink: '',
  },
  {
    id: 2,
    title: 'Ecosystem Device – Software Specification & Design (2024)',
    description: 'Berfokus pada perancangan ekosistem perangkat lintas brand (device ecosystem integration) yang memungkinkan sinkronisasi data dan pengalaman pengguna yang mulus antar perangkat dari berbagai produsen. ',
    imageUrl: 'https://placehold.co/400x250/42A5F5/FFFFFF?text=Banana!',
    gdocsLink: 'https://docs.google.com/document/d/15dpfA7RUGPB4lYDT9iKHunDZo_zersaFwthttFqnmB4/edit?usp=sharing',
  },
  {
    id: 3,
    title: 'ReviewFilm – Aplikasi Ulasan Film (2025)',
    description: 'Aplikasi web berbasis React untuk menampilkan, mengedit, dan menghapus ulasan film. Memungkinkan pengguna menambah, dan menghapus ulasan film secara dinamis. Menggunakan MockAPI sebagai sumber data RESTful API untuk menyimpan dan mengambil data ulasan. ',
    imageUrl: 'https://placehold.co/400x250/FDD835/212121?text=Poopaye!',
    githubLink: 'https://github.com/Carlos12-2004/reviewfilm',
    liveDemoLink: 'https://reviewfilm-project-uas.vercel.app/',
  },
  {
    id: 4,
    title: 'Dokumen Analis AI (Suara) – Implementasi LLM Qwen via Ollama (2025)',
    description: 'Membangun aplikasi web untuk menganalisis dokumen teks melalui pertanyaan suara (Speech-to-Text) dan menampilkan jawaban dengan Text-to-Speech (TTS). Mengintegrasikan Local LLM (Qwen) menggunakan Ollama API agar model hanya menjawab berdasarkan isi dokumen, bukan informasi eksternal. \n\nFitur: unggah dokumen .txt, ajukan pertanyaan lewat suara, dan dengarkan hasil analisis AI secara langsung.',
    imageUrl: 'https://placehold.co/400x250/42A5F5/FFFFFF?text=Gelato!',
    githubLink: 'https://github.com/Carlos12-2004/LLM-Qwen-Ollama',
  },
];

const ProjectsPage: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4, color: theme.palette.secondary.dark, fontFamily: 'Fredoka One, cursive' }}>
          Karya-Karya Minion Saya!
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {projects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, sm: 6, md:6}}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProjectsPage;
