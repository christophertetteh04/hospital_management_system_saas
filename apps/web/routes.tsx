import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DoctorPortal from './pages/DoctorPortal';
import PatientPortal from './pages/PatientPortal';
import { PublicLayout } from './layouts/PublicLayout';
import { ProtectedLayout } from './layouts/ProtectedLayout';
import { useAuthStore } from './lib/store/auth.store';

// NEW: Centralized Route Configuration replacing app/ directory
export const AppRoutes = () => {
  const { user } = useAuthStore();

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Dashboards with Role-Based Access */}
      <Route element={<ProtectedLayout />}>
        <Route 
          path="/admin/*" 
          element={user?.role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/" />} 
        />
        <Route 
          path="/doctor/portal/*" 
          element={user?.role === 'DOCTOR' ? <DoctorPortal /> : <Navigate to="/" />} 
        />
        <Route 
          path="/patient/portal/*" 
          element={user?.role === 'PATIENT' ? <PatientPortal /> : <Navigate to="/" />} 
        />
      </Route>

      {/* 404 Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};