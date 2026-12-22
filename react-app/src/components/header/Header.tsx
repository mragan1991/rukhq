import { AppBar, Box, Toolbar } from '@mui/material';
import HeroImg from '../../assets/logo.png';

const Header: React.FC = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.tooltip + 1,
        backgroundImage: 'none',
      }}
      elevation={0}
    >
      <Toolbar sx={{ justifyContent: 'center', my: 2 }}>
        <Box
          component="img"
          src={HeroImg}
          alt="RukHQ Img"
          sx={{
            width: '10%',
            height: 'auto',
          }}
        />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
