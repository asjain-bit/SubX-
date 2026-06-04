import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

interface RequireRoleProps {
  role: string | string[]; // allowed role(s)
  children: React.ReactNode;
}

export const RequireRole: React.FC<RequireRoleProps> = ({ role, children }) => {
  const { user } = useAuth();
  const allowed = Array.isArray(role)
    ? role.includes(user?.role ?? '')
    : user?.role === role;

  if (!allowed) {
    return <Navigate to="/" replace />; // redirect to generic dashboard
  }
  return <>{children}</>;
};
