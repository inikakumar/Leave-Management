import { useState, useEffect } from 'react';
import api from './api';
import { useAuth } from './AuthContext';

export default function ManagerDashboard() {
    const [leaves, setLeaves] = useState([]);
    const [tab, setTab] = useState('ALL');
    const [error, setError] = useState('');
    const { logout, getRole } = useAuth();

    const fetchAll = async () => {
        try {
            const res = await api.get('/api/leaves');
            setLeaves(res.data);
        } catch (err) {
            setError(
                'Load failed - Status: ' + (err.response?.status ?? 'none') +
                ' | ' + (err.response?.data?.message || err.message)
            );
        }
    };

    useEffect(() => {
        fetchAll();
    }, []);

    const handleAction = async (id, action) => {
        setError('');
        try {
            await api.patch(`/api/leaves/${id}/${action}`);
            fetchAll();
        } catch (err) {
            setError(
                'Action failed - Status: ' + (err.response?.status ?? 'none') +
                ' | ' + (err.response?.data?.message || err.message)
            );
        }
    };

    const filtered = tab === 'ALL' ? leaves : leaves.filter((l) => l.status === tab);

    const statusBadge = (status) => {
        const cls = status === 'APPROVED' ? 'badge approved'
            : status === 'REJECTED' ? 'badge rejected'
            : 'badge pending';
        return <span className={cls}>{status}</span>;
    };

    return (
        <div className="dashboard">
            <header>
                <h1>Manager Dashboard</h1>
                <div>
                    <span>{getRole()}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <section className="card">
                <div className="tabs">
                    {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((t) => (
                        <button
                            key={t}
                            className={tab === t ? 'tab active' : 'tab'}
                            onClick={() => setTab(t)}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {error && <p className="error">{error}</p>}

                {filtered.length === 0 ? (
                    <p>No leave requests.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Employee</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Reason</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((l) => (
                                <tr key={l.id}>
                                    <td>{l.id}</td>
                                    <td>{l.employeeUsername}</td>
                                    <td>{l.startDate}</td>
                                    <td>{l.endDate}</td>
                                    <td>{l.reason}</td>
                                    <td>{statusBadge(l.status)}</td>
                                    <td>
                                        {l.status === 'PENDING' && (
                                            <>
                                                <button className="approve" onClick={() => handleAction(l.id, 'approve')}>✓</button>
                                                <button className="reject" onClick={() => handleAction(l.id, 'reject')}>✗</button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>
        </div>
    );
}