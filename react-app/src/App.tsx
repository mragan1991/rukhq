import './App.css';
import AppRouter from './AppRouter';
import ViewContextProvider from './context/ViewContextProvider';

import './index.css';

import AppThemeProvider from './Theme';

function App() {
  return (
    <>
      <ViewContextProvider>
        <AppThemeProvider>
          <AppRouter />
        </AppThemeProvider>
      </ViewContextProvider>
    </>
  );
}

export default App;
