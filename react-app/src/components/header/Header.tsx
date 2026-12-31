import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import PersonIcon from '@mui/icons-material/Person';
import { AppBar, Box, IconButton, ToggleButton, ToggleButtonGroup, Toolbar } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import HeroImg from '../../assets/logo.png';
import { ViewContext } from '../../context/ViewContext';
import AccountCard from '../AccountCard';

const Header: React.FC = () => {
  const { isAdmin, isAdminView, setIsAdminView, userProfile } = useContext(ViewContext);
  const [selected, setSelected] = useState<string>(isAdminView ? 'admin-view' : 'client-view');
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const id = React.useId();
  const accountButtonId = `${id}-button`;
  const menuId = `${id}-menu`;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleChange = (_event: React.MouseEvent<HTMLElement>) => {
    setIsAdminView((prev) => !prev);
  };

  const handleClickAccount = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event?.currentTarget);
  };

  useEffect(() => {
    if (isAdminView) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelected('admin-view');
    } else {
      setSelected('client-view');
    }
  }, [isAdminView]);

  const open = Boolean(anchorEl);

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.tooltip + 1,
        backgroundImage: 'none',
      }}
      elevation={0}
    >
      <Toolbar sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', my: 2 }}>
        {isAdmin ? (
          <Box sx={{ justifySelf: 'start' }}>
            <ToggleButtonGroup
              color="primary"
              onChange={handleChange}
              value={selected}
              exclusive
              aria-label="AdminView"
            >
              <ToggleButton value="admin-view">
                <AdminPanelSettingsIcon />
              </ToggleButton>
              <ToggleButton value="client-view">
                <PersonIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        ) : (
          <Box />
        )}

        <Box
          component="img"
          src={HeroImg}
          alt="RukHQ Img"
          sx={{
            width: '100%',
            height: 'auto',
          }}
        />

        <Box sx={{ justifySelf: 'end' }}>
          <IconButton
            id={accountButtonId}
            aria-controls={open ? menuId : undefined}
            aria-haspopup="true"
            aria-expanded={open}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '& .MuiTouchRipple-child': {
                borderRadius: 'inherit',
              },
            }}
            onClick={handleClickAccount}
          >
            <ManageAccountsOutlinedIcon fontSize="medium" sx={{ m: 0.5 }} />
          </IconButton>
          <AccountCard
            id={id}
            open={open}
            anchorEl={anchorEl}
            setAnchorEl={setAnchorEl}
            userProfile={userProfile}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
