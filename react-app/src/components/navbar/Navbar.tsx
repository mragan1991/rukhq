import Drawer from '@mui/material/Drawer';
import { useState } from 'react';

import NavMenu from './NavMenu';

import Toolbar from '@mui/material/Toolbar';

import { Box } from '@mui/material';
import { type NavItem } from './types';

interface SideMenuProps {
  navItems: NavItem[];
}

const MINI_DRAWER_WIDTH = 60;
const DRAWER_WIDTH = 240;

const Navbar: React.FC<SideMenuProps> = ({ navItems }) => {
  const [open, setOpen] = useState<boolean>(false);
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
          {navItems.map((item) => (
            <NavMenu navItem={item} />
          ))}
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
