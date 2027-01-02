import { Backdrop, Box, CircularProgress, Typography } from '@mui/material';
import React from 'react';

interface LoaderProps {
  /** Optional text displayed beneath the spinner */
  message?: string;
  /** Size of the CircularProgress spinner in pixels */
  size?: number;
  /** Covers the entire viewport with a dimmed overlay when true */
  fullScreen?: boolean;
  /** Controls visibility when used as a fullScreen Backdrop */
  open?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({
  message,
  size = 40,
  fullScreen = true,
  open = true,
}) => {
  const content = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        p: 3,
        width: '100%',
        height: fullScreen ? '100%' : 'auto',
      }}
    >
      <CircularProgress size={size} color="inherit" aria-label={message || 'Loading'} />
      {message && (
        <Typography variant="body2" color={fullScreen ? 'inherit' : 'text.secondary'}>
          {message}
        </Typography>
      )}
    </Box>
  );

  if (fullScreen) {
    return (
      <Backdrop
        open={open}
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        {content}
      </Backdrop>
    );
  }

  return content;
};
