import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Login from './Login';
import Register from './Register';
import EmployeeDashboard from './EmployeeDashboard';
import ManagerDashboard from './ManagerDashboard';

function ProtectedRoute({ children, role }) {
    const { token, getRole } = useAuth();
    if (!token) return <Navigate to="/login" />;
    if (role && getRole() !== role) return <Navigate to="/login" />;
    return children;
}

export default function App() {
    const { token, getRole } = useAuth();

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/employee"
                    element={
                        <ProtectedRoute role="EMPLOYEE">
                            <EmployeeDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/manager"
                    element={
                        <ProtectedRoute role="MANAGER">
                            <ManagerDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/"
                    element={
                        token
                            ? getRole() === 'MANAGER'
                                ? <Navigate to="/manager" />
                                : <Navigate to="/employee" />
                            : <Navigate to="/login" />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}