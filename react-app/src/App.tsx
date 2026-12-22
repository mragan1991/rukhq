import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';

import './App.css';
import AppRouter from './AppRouter';
import './index.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#f4f6f3',
    },
    secondary: {
      main: '#12233e',
    },
    background: {
      default: '#f4f6f3',
      paper: '#12233e',
    },
    text: {
      primary: '#12233e',
      secondary: '#f4f6f3',
    },
  },
  typography: {
    fontFamily: [
      'Raleway',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppRouter />
      </ThemeProvider>
    </>
  );
}

export default App;
