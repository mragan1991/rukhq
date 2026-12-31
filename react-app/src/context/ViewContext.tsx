import { createContext, type Dispatch, type SetStateAction } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  role?: string;
}

interface ViewContextType {
  isAdmin: boolean;
  isAdminView: boolean;
  setIsAdminView: Dispatch<SetStateAction<boolean>>;
  userProfile: UserProfile;
}

export const ViewContext = createContext<ViewContextType>({
  isAdmin: true,
  isAdminView: true,
  setIsAdminView: () => {},
  userProfile: { name: '', email: '' },
});
