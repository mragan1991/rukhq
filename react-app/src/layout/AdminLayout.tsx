import { Box, Container, Toolbar } from '@mui/material';
import { Footer } from '../components/footer/Footer';
import Header from '../components/header/Header';
import navItems from '../components/navbar/nav-items';
import Navbar from '../components/navbar/Navbar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Toolbar />
        <Navbar navItems={navItems} />
        <Box sx={{ m: 4 }}>
          <Container component="main">{children}</Container>
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default AdminLayout;
