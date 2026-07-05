import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';
import './styles.css';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#255f85' },
    secondary: { main: '#c46a32' },
    background: { default: '#f6f4ef', paper: '#fffdf8' },
    text: { primary: '#1d2528', secondary: '#516168' }
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Aptos, Candara, Segoe UI, sans-serif',
    h4: { fontWeight: 800, letterSpacing: 0 },
    h6: { fontWeight: 750, letterSpacing: 0 },
    button: { fontWeight: 700, textTransform: 'none' }
  },
  components: {
    MuiButton: { styleOverrides: { root: { minHeight: 40 } } },
    MuiCard: { styleOverrides: { root: { boxShadow: '0 12px 30px rgba(31, 43, 46, 0.08)' } } }
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
