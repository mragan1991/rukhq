import EventIcon from '@mui/icons-material/Event';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SubscriptionsIcon from '@mui/icons-material/Subscriptions';
import { ListItemText, ListSubheader, Menu, MenuItem, Typography } from '@mui/material';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ViewContext, type UserProfile } from '../context/ViewContext';

interface AccountCardProps {
  id: string;
  open: boolean;
  anchorEl: HTMLElement | null;
  setAnchorEl: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  userProfile: UserProfile;
}

const AccountCard: React.FC<AccountCardProps> = ({
  id,
  open,
  anchorEl,
  setAnchorEl,
  userProfile,
}) => {
  const { isAdminView, setIsAdminView } = useContext(ViewContext);
  const menuId = `${id}-menu`;
  const accountButtonId = `${id}-account-button`;

  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: log out of session
    setIsAdminView(false);
    navigate('/');
  };

  return (
    <Menu
      id={menuId}
      anchorEl={anchorEl}
      open={open}
      onClose={() => setAnchorEl(null)}
      slotProps={{
        list: {
          'aria-labelledby': accountButtonId,
        },
      }}
      sx={{ zIndex: (theme) => theme.zIndex.tooltip + 2 }}
    >
      <ListSubheader sx={{ py: 2 }}>
        <Typography sx={{ fontWeight: 'bold' }}>{userProfile.name}</Typography>
        <Typography sx={{ fontStyle: 'italic' }}>{userProfile.email}</Typography>
      </ListSubheader>
      <ListSubheader
        sx={{
          p: 0,
          '& .MuiMenuItem-root': {
            justifyContent: 'flex-end',
            color: 'primary.main',
            gap: 1.5,
          },
          '& .MuiListItemText-root': { flex: '0 0 auto' },
        }}
      >
        {!isAdminView && (
          <>
            <MenuItem>
              <ListItemText>Reservations</ListItemText>
              <EventIcon />
            </MenuItem>
            <MenuItem>
              <ListItemText>Packages</ListItemText>
              <SubscriptionsIcon />
            </MenuItem>
            <MenuItem>
              <ListItemText>Orders</ListItemText>
              <ShoppingCartIcon />
            </MenuItem>
          </>
        )}
        <MenuItem>
          <ListItemText>Manage Account</ListItemText>
          <SettingsIcon />
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemText>Logout</ListItemText>
          <LogoutIcon />
        </MenuItem>
      </ListSubheader>
    </Menu>
  );
};

export default AccountCard;
