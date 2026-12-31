import Drawer from '@mui/material/Drawer';
import { useContext, useState } from 'react';
import { ViewContext } from '../../context/ViewContext';

import NavMenu from './NavMenu';

import Toolbar from '@mui/material/Toolbar';

import { Box } from '@mui/material';
import navItems from './nav-items';

const MINI_DRAWER_WIDTH = 60;
const DRAWER_WIDTH = 240;

const Navbar: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const { isAdminView } = useContext(ViewContext);

  return (
    <>
      <Drawer
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        sx={(theme) => ({
          width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
          flexShrink: 0,
          whiteSpace: 'nowrap',
          boxSizing: 'border-box',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: open
              ? theme.transitions.duration.enteringScreen
              : theme.transitions.duration.leavingScreen,
          }),
          '& .MuiDrawer-paper': {
            width: open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
            overflowX: 'hidden',
            transition: theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: open
                ? theme.transitions.duration.enteringScreen
                : theme.transitions.duration.leavingScreen,
            }),
          },
        })}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', pt: 8 }}>
          {navItems(isAdminView).map((item, idx: number) => (
            <NavMenu key={`${item}-${idx}`} navItem={item} />
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
