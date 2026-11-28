import { useState, useEffect } from 'react';
import api from './api';
import { useAuth } from './AuthContext';

export default function EmployeeDashboard() {
    const [leaves, setLeaves] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reason, setReason] = useState('');
    const [error, setError] = useState('');
    const { logout, getRole } = useAuth();

    const fetchMyLeaves = async () => {
        try {
            const res = await api.get('/api/leaves/my');
            setLeaves(res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load leaves');
        }
    };

    useEffect(() => {
        fetchMyLeaves();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await api.post('/api/leaves', { startDate, endDate, reason });
            setStartDate('');
            setEndDate('');
            setReason('');
            fetchMyLeaves();
        } catch (err) {
            const data = err.response?.data;
            if (data?.details) {
                setError(Object.values(data.details).join(', '));
            } else {
                setError(data?.message || 'Failed to create leave');
            }
        }
    };

    const statusBadge = (status) => {
        const cls = status === 'APPROVED' ? 'badge approved'
            : status === 'REJECTED' ? 'badge rejected'
            : 'badge pending';
        return <span className={cls}>{status}</span>;
    };

    return (
        <div className="dashboard">
            <header>
                <h1>Employee Dashboard</h1>
                <div>
                    <span>{getRole()}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <section className="card">
                <h2>Apply for Leave</h2>
                {error && <p className="error">{error}</p>}
                <form onSubmit={handleSubmit} className="leave-form">
                    <label>
                        Start Date
                        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                    </label>
                    <label>
                        End Date
                        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />
                    </label>
                    <label>
                        Reason
                        <textarea value={reason} onChange={(e) => setReason(e.target.value)} maxLength={300} required />
                    </label>
                    <button type="submit">Submit Request</button>
                </form>
            </section>

            <section className="card">
                <h2>My Leave Requests</h2>
                {leaves.length === 0 ? (
                    <p>No leave requests yet.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Reason</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.map((l) => (
                                <tr key={l.id}>
                                    <td>{l.id}</td>
                                    <td>{l.startDate}</td>
                                    <td>{l.endDate}</td>
                                    <td>{l.reason}</td>
                                    <td>{statusBadge(l.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>
        </div>
    );
}