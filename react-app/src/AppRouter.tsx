import { lazy, Suspense, type FC } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AdminLayout from './layout/AdminLayout';

const HomePage = lazy(() => import('./pages/home'));
const ErrorPage = lazy(() => import('./pages/error'));
const FAQPage = lazy(() => import('./pages/faq'));
const LoadingPage = lazy(() => import('./pages/loading'));

const AppRouter: FC = () => {
  return (
    <BrowserRouter>
      <AdminLayout>
        <Suspense fallback={<LoadingPage />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/faqs" element={<FAQPage />} />
            <Route path="*" element={<ErrorPage message="Page Not Found" />} />
          </Routes>
        </Suspense>
      </AdminLayout>
    </BrowserRouter>
  );
};

export default AppRouter;
