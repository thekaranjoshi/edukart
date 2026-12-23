import React from 'react';
import { Navigate } from 'react-router';
import { useSelector } from 'react-redux';
import { session } from '../../helpers/session';

// only hides screens; the server checks the admin role on every request
const PrivateRoute = ({ children }) => {
    useSelector((state) => state.auth.authenticate);
    return session.token() ? children : <Navigate to="/signin" replace />;
}

export default PrivateRoute;
