import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function ProtectedRoute({ adminOnly = false }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const token = localStorage.getItem('tms_token');

  useEffect(() => {
    if (!token) {
      setIsAuthenticated(false);
      return;
    }

    // Verify token validity with backend
    authAPI.verify(token)
      .then(res => {
        if (res.data && res.data.valid) {
          if (adminOnly && res.data.user?.role !== 'ADMIN') {
            setIsAuthenticated(false);
            toast.error('Admin access required.');
          } else {
            setIsAuthenticated(true);
          }
        } else {
          setIsAuthenticated(false);
          toast.error('Session expired. Please log in again.');
          localStorage.removeItem('tms_token');
        }
      })
      .catch(() => {
        setIsAuthenticated(false);
        toast.error('Failed to authenticate.');
      });
  }, [token, adminOnly]);

  if (isAuthenticated === null) {
    return <div className="loading" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Verifying Access...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
