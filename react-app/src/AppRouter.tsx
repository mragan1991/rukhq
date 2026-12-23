import { lazy, Suspense, useState, type FC } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ViewContext } from './context/ViewContext';
import WebLayout from './layout/WebLayout';

const HomePage = lazy(() => import('./pages/home'));
const ErrorPage = lazy(() => import('./pages/error'));
const FAQPage = lazy(() => import('./pages/faq'));
const LoadingPage = lazy(() => import('./pages/loading'));

const AppRouter: FC = () => {
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  return (
    <BrowserRouter>
      <ViewContext.Provider value={{ isAdminView: isAdminView, setIsAdminView: setIsAdminView }}>
        <WebLayout>
          <Suspense fallback={<LoadingPage />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/faqs" element={<FAQPage />} />
              <Route path="*" element={<ErrorPage message="Page Not Found" />} />
            </Routes>
          </Suspense>
        </WebLayout>
      </ViewContext.Provider>
    </BrowserRouter>
  );
};

export default AppRouter;
