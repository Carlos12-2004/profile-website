// src/App.tsx
import { Routes, Route } from 'react-router-dom';

// Import komponen-komponen utama aplikasi
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
// import ExperiencePage from './pages/ExperiencePage'; // <-- Hapus atau komentari baris ini
import ContactPage from './pages/ContactPage'; // <-- Import halaman Kontak baru
import Footer from './components/Footer';

// Import komponen MUI untuk tema dan layout
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

// Definisikan tema MUI kustom Anda dengan nuansa Minion
const theme = createTheme({
  palette: {
    primary: {
      main: '#FDD835', // Kuning Minion yang cerah
      light: '#FFEB3B',
      dark: '#FBC02D',
      contrastText: '#212121', // Teks hitam agar kontras dengan kuning
    },
    secondary: {
      main: '#42A5F5', // Biru Overalls Minion
      light: '#64B5F6',
      dark: '#1976D2',
      contrastText: '#FFFFFF', // Teks putih agar kontras dengan biru
    },
    error: {
      main: '#D32F2F',
    },
    background: {
      default: '#FFFDE7', // Background umum yang lebih terang/krem
      paper: '#FFFFFF', // Background komponen Card/Paper
    },
    text: {
      primary: '#212121', // Teks utama hitam
      secondary: '#616161', // Teks sekunder abu-abu gelap
    },
  },
  typography: {
    fontFamily: ['Balsamiq Sans', 'Arial', 'sans-serif'].join(','),
    h1: { fontFamily: 'Fredoka One, cursive' },
    h2: { fontFamily: 'Fredoka One, cursive' },
    h3: {
      fontFamily: 'Fredoka One, cursive',
      fontSize: '2.5rem',
      '@media (max-width:600px)': {
        fontSize: '1.8rem',
      },
    },
    h4: {
      fontFamily: 'Fredoka One, cursive',
      fontSize: '2rem',
      '@media (max-width:600px)': {
        fontSize: '1.6rem',
      },
    },
    h5: { fontFamily: 'Fredoka One, cursive' },
    h6: { fontFamily: 'Fredoka One, cursive' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          textTransform: 'none',
          fontWeight: 'bold',
          padding: '10px 20px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0px 8px 25px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiAvatar: {
        styleOverrides: {
            root: {
                border: '6px solid #B0BEC5',
                boxShadow: '0px 0px 20px rgba(0,0,0,0.2)',
            }
        }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 15,
          fontWeight: 'bold',
        },
      },
    },
    MuiAppBar: {
        styleOverrides: {
            root: {
                backgroundColor: '#212121',
            }
        }
    }
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
      }}>
        <NavBar />
        <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} /> {/* <-- Ganti rute ini */}
          </Routes>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
