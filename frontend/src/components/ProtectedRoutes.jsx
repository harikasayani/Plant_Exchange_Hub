// client/src/components/ProtectedRoutes.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoutes = () => {
    // Check if user info (which includes the token) exists in localStorage
    const userInfo = localStorage.getItem('userInfo');

    // If userInfo exists, render the child routes (Outlet renders the HomeScreen)
    // If not, redirect the user to the Login page
    return userInfo ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutes;