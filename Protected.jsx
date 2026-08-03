import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/userContext';

export default function Protected({ children }) {
  const { user } = useUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
