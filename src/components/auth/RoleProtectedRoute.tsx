import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole, toCanonicalRole } from '../../types/user';

interface RoleProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: (UserRole | string)[];
  redirectTo?: string;
}

export const RoleProtectedRoute: React.FC<RoleProtectedRouteProps> = ({
  children,
  allowedRoles,
  redirectTo = '/dashboard',
}) => {
  const { loggedIn, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-[#59C749] font-bold text-sm tracking-wide">
        <div className="animate-pulse flex flex-col items-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#59C749] border-t-transparent animate-spin" />
          <span>Vérification des accès...</span>
        </div>
      </div>
    );
  }

  if (!loggedIn) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  const canonicalUserRole = toCanonicalRole(role);
  const canonicalAllowed = allowedRoles.map((r) => toCanonicalRole(r));

  if (!role || !canonicalAllowed.includes(canonicalUserRole)) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};
