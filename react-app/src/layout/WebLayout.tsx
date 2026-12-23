import { Box, Container, Toolbar } from '@mui/material';
import { Footer } from '../components/footer/Footer';
import Header from '../components/header/Header';
import Navbar from '../components/navbar/Navbar';
import { ViewContextProvider } from '../context/ViewContextProvider';

interface WebLayoutProps {
  children: React.ReactNode;
}

const WebLayout: React.FC<WebLayoutProps> = ({ children }) => {
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <ViewContextProvider>
          <Header />
          <Toolbar />
          <Navbar />
          <Box sx={{ m: 4 }}>
            <Container component="main">{children}</Container>
          </Box>
        </ViewContextProvider>
      </Box>
      <Footer />
    </>
  );
};

export default WebLayout;
