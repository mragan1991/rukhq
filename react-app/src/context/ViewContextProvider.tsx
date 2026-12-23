import { useState, type ReactNode } from 'react';
import { ViewContext } from './ViewContext';

const ViewContextProvider = ({ children }: { children: ReactNode }) => {
  const [adminView, setAdminView] = useState<boolean>(false);
  return (
    <ViewContext.Provider value={{ isAdminView: adminView, setIsAdminView: setAdminView }}>
      {children}
    </ViewContext.Provider>
  );
};

export { ViewContextProvider };
