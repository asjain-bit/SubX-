import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { RequestsPage } from './pages/RequestsPage';
import { SubscriptionsPage } from './pages/SubscriptionsPage';
/* SUBX COMMENTED MODULES: User Management
import { UserManagementPage } from './pages/UserManagementPage';
*/
import { BUMemberDashboard } from './pages/BUMemberDashboard';
import { BUMyRequestsPage } from './pages/BUMyRequestsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { InvoicesPage } from './pages/InvoicesPage';
import { RequireRole } from './components/RequireRole';
import { RequestFormPage } from './pages/RequestFormPage';
import { InvoiceUploadPage } from './pages/InvoiceUploadPage';
import { LoginPage } from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import './App.css';

// A wrapper component to pass the correct title to Layout based on route
function AppContent() {
  const location = useLocation();
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Main Dashboard';
      case '/requests': return 'All Requests';
      case '/subscriptions': return 'Subscriptions';
      case '/invoices': return 'Invoices';
      /* SUBX COMMENTED MODULES: User Management Routing
      case '/users': return 'User Management';
      */
      case '/notifications': return 'Notifications';
      case '/bu/dashboard': return 'Dashboard';
      case '/bu/requests': return 'My Requests';
      default: return 'SubX';
    }
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/request-form" element={<RequestFormPage />} />
      <Route path="/upload-invoice" element={<InvoiceUploadPage />} />
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <Layout title={getPageTitle()}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/requests" element={<RequestsPage />} />
                <Route path="/subscriptions" element={<SubscriptionsPage />} />
                <Route path="/bu/dashboard" element={<RequireRole role="BU Member"><BUMemberDashboard /></RequireRole>} />
                <Route path="/bu/requests" element={<RequireRole role="BU Member"><BUMyRequestsPage /></RequireRole>} />
                <Route path="/invoices" element={<InvoicesPage />} />
                {/* SUBX COMMENTED MODULES: User Management Routing
                <Route path="/users" element={<UserManagementPage />} />
                */}
                <Route path="/notifications" element={<NotificationsPage />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
