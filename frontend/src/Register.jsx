import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from './api';
import { useAuth } from './AuthContext';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await api.post('/api/auth/register', { username, password });
            login(res.data.token);
            navigate('/employee');
        } catch (err) {
            const data = err.response?.data;
            if (data?.details) {
                setError(Object.values(data.details).join(', '));
            } else {
                setError(data?.message || 'Registration failed');
            }
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Leave Management</h1>
                <h2>Register</h2>
                {error && <p className="error">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password (min 6 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Register</button>
                </form>
                <p>Have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}