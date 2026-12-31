import { useState, type ReactNode } from 'react';
import { ViewContext } from './ViewContext';

const ViewContextProvider = ({ children }: { children: ReactNode }) => {
  const [adminView, setAdminView] = useState<boolean>(false);
  return (
    <ViewContext.Provider
      value={{
        isAdminView: adminView,
        setIsAdminView: setAdminView,
        isAdmin: true,
        // TODO: load context from backend
        userProfile: { name: 'Cam Ragan', email: 'cam.ragan.software@gmail.com', role: 'admin' },
      }}
    >
      {children}
    </ViewContext.Provider>
  );
};

export default ViewContextProvider;
