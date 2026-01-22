import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useAuthStore } from './store/authStore';
import { Layout } from '@/components/shared';
import { DashboardPage, UserManagementPage, ServiceProvidersPage, UserDetailPage, UserAuditLogsPage, AuditTrayPage, LeadManagementPage, LeadDetailPage, ServiceTagsPage, ProfilePage, LoginPage, ResetPasswordPage, AuthLayout } from './pages';
import { ROUTES } from './constants';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (isAuthenticated === undefined) return <>
    <AuthLayout>
      <div className="flex items-center justify-center h-[200px]">
        <LoadingSpinner />
      </div>
    </AuthLayout>
  </>

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  
  return <>{children}</>;
};

const AuthRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }
  
  return <>{children}</>;
};

function App() {
  const init = useAuthStore((s) => s.init);
  React.useEffect(() => {
    init();
  }, [init]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors">
          <Routes>
            {/* Public Routes */}
            <Route
              path={ROUTES.LOGIN}
              element={
                <AuthRoute>
                  <LoginPage />
                </AuthRoute>
              }
            />
            <Route
              path={ROUTES.RESET_PASSWORD}
              element={
                <AuthRoute>
                  <ResetPasswordPage />
                </AuthRoute>
              }
            />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />
              <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
              <Route path={ROUTES.USERS} element={<UserManagementPage />} />
              <Route path={ROUTES.SERVICE_PROVIDERS} element={<ServiceProvidersPage />} />
              <Route path={ROUTES.AUDIT_TRAY} element={<AuditTrayPage />} />
              <Route path={`${ROUTES.USERS}/:id`} element={<UserDetailPage />} />
              <Route path={ROUTES.USER_AUDIT_LOGS(':userId')} element={<UserAuditLogsPage />} />
              <Route path={ROUTES.LEADS} element={<LeadManagementPage />} />
              <Route path={ROUTES.LEAD_DETAIL(':id')} element={<LeadDetailPage />} />
              <Route path={ROUTES.TAGS} element={<ServiceTagsPage />} />
              <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
