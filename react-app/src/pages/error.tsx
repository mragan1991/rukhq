import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { Box, Button, Container, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ErrorPageProps {
  code?: string | number;
  title?: string;
  message?: string;
}

const ErrorPage: React.FC<ErrorPageProps> = ({
  code = '404',
  title = 'Not Found',
  message = 'Sorry, the page you are looking for could not be found...',
}) => {
  const navigate = useNavigate();

  const handleGoHome = () => navigate('/');

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
          px: 2,
        }}
      >
        <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
          <ErrorOutlineIcon color="error" sx={{ fontSize: 64, mb: 2 }} />

          <Typography
            variant="h1"
            color="text.primary"
            sx={{ fontSize: { xs: '4rem', sm: '6rem' }, lineHeight: 1 }}
          >
            {code}
          </Typography>

          <Typography variant="h5" component="h2" color="text.primary" sx={{ mt: 2, mb: 1 }}>
            {title}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            {message}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" color="secondary" onClick={handleGoHome}>
              Back to Home
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default ErrorPage;
