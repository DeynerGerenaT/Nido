import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './services/auth';
import { ProtectedRoute } from './ui/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { RecoverPage } from './pages/RecoverPage';
import { SetupPage } from './pages/SetupPage';
import { DashboardPage } from './pages/DashboardPage';

export default function App() {
  return <AuthProvider><Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/crear-cuenta" element={<RegisterPage />} />
    <Route path="/recuperar" element={<RecoverPage />} />
    <Route path="/configurar" element={<ProtectedRoute><SetupPage /></ProtectedRoute>} />
    <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></AuthProvider>;
}
