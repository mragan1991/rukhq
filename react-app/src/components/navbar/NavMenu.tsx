import { Box, Link } from '@mui/material';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Stack from '@mui/material/Stack';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { NavItem } from './types';

interface NavMenuProps {
  navItem: NavItem;
}

const NavMenu: React.FC<NavMenuProps> = ({ navItem }) => {
  const [open, setOpen] = useState<boolean>(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const prevOpen = useRef(open);
  const navigate = useNavigate();

  const handleClick = () => {
    if (navItem.links && navItem.links.length > 0) {
      setOpen((prev) => !prev);
    } else {
      navigate(`${navItem.url}`);
    }
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
      return;
    }
    setOpen(false);
  };

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }
    prevOpen.current = open;
  }, [open]);

  return (
    <Stack direction="row" spacing={2}>
      <Button
        ref={anchorRef}
        id="nav-menu-button"
        aria-controls={open ? 'nav-menu-list' : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={handleClick}
        sx={{ gap: 1.5, py: 1, px: 2, justifyContent: 'start' }}
        fullWidth
      >
        <span>{navItem.icon}</span>
        <Box
          component="span"
          sx={{
            overflow: 'hidden',
            transition: 'width 0.3s ease',
            '&:hover': {
              '& .hover-label': {
                opacity: 1,
              },
            },
          }}
        >
          {navItem.name}
        </Box>
      </Button>
      {navItem.links && navItem.links.length > 0 && (
        <Popper
          open={open}
          // eslint-disable-next-line react-hooks/refs
          anchorEl={anchorRef.current}
          role={undefined}
          placement="bottom-start"
          sx={{ zIndex: (theme) => theme.zIndex.tooltip + 1, minWidth: '100vh' }}
          transition
          disablePortal
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin: placement === 'right-end' ? 'left top' : 'left bottom',
              }}
            >
              <Paper elevation={3} sx={{ p: 2 }}>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id="nav-menu-list"
                    aria-labelledby="nav-menu-button"
                    onKeyDown={handleListKeyDown}
                    sx={{ zIndex: (theme) => theme.zIndex.tooltip + 1 }}
                  >
                    {navItem.links?.map((link) => (
                      <MenuItem onClick={handleClose}>
                        <Link href={link.path} color="primary">
                          {link.name}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      )}
    </Stack>
  );
};

export default NavMenu;
