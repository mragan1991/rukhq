import { lazy, Suspense, type FC } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Loader } from './components/loader/Loader';
import WebLayout from './layout/WebLayout';

const HomePage = lazy(() => import('./pages/home'));
const ErrorPage = lazy(() => import('./pages/error'));
const FAQPage = lazy(() => import('./pages/faq'));

const AppRouter: FC = () => {
  return (
    <BrowserRouter>
      <WebLayout>
        <Suspense fallback={<Loader fullScreen={true} />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/faqs" element={<FAQPage />} />
            <Route path="*" element={<ErrorPage message="Page Not Found" />} />
          </Routes>
        </Suspense>
      </WebLayout>
    </BrowserRouter>
  );
};

export default AppRouter;
