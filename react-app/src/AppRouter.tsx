import { lazy, Suspense, type FC } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SidenavLayout from './layout/SideNavLayout';

const HomePage = lazy(() => import('./pages/home'));
const ErrorPage = lazy(() => import('./pages/error'));
const FAQPage = lazy(() => import('./pages/faq'));
const LoadingPage = lazy(() => import('./pages/loading'));

const AppRouter: FC = () => {
  return (
    <BrowserRouter>
      <SidenavLayout>
        <Suspense fallback={<LoadingPage />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route
              path="/error"
              element={<ErrorPage code={500} title="Error" message="An error occurred" />}
            />
            <Route path="/faqs" element={<FAQPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </Suspense>
      </SidenavLayout>
    </BrowserRouter>
  );
};

export default AppRouter;
