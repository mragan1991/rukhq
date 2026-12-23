import { createContext, type Dispatch, type SetStateAction } from 'react';

interface ViewContextType {
  isAdminView: boolean;
  setIsAdminView: Dispatch<SetStateAction<boolean>>;
}

export const ViewContext = createContext<ViewContextType>({
  isAdminView: true,
  setIsAdminView: () => {},
});
