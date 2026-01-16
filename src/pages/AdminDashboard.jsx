import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Filter, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { MockApi } from '../services/mockApi';

const AdminDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [filter, setFilter] = useState('All');
    const navigate = useNavigate();

    useEffect(() => {
        // Check auth
        if (!sessionStorage.getItem('isAdmin')) {
            navigate('/admin');
            return;
        }
        loadRequests();
    }, [navigate]);

    const loadRequests = () => {
        setRequests(MockApi.getRequests());
    };

    const handleLogout = () => {
        sessionStorage.removeItem('isAdmin');
        navigate('/admin');
    };

    const updateStatus = (id, status) => {
        MockApi.updateStatus(id, status);
        loadRequests(); // Refresh
    };

    const filteredRequests = filter === 'All'
        ? requests
        : requests.filter(req => req.userType === filter || req.status === filter);

    const StatusBadge = ({ status }) => {
        const colors = {
            'New': { bg: '#e0f2fe', text: '#0369a1' },
            'In Progress': { bg: '#fef3c7', text: '#b45309' },
            'Resolved': { bg: '#dcfce7', text: '#15803d' }
        };
        const style = colors[status] || colors['New'];

        return (
            <span style={{
                backgroundColor: style.bg,
                color: style.text,
                padding: '0.25rem 0.5rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem',
                fontWeight: '600'
            }}>
                {status}
            </span>
        );
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            {/* Admin Header */}
            <header style={{ backgroundColor: 'white', padding: '1rem 2rem', borderBottom: '1px solid #e9ecef', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>Jarurat Care <span style={{ fontWeight: '400', opacity: 0.7 }}>| Admin Portal</span></h2>
                <button onClick={handleLogout} className="btn" style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <LogOut size={18} /> Logout
                </button>
            </header>

            <main className="container" style={{ padding: '2rem 1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.75rem' }}>Dashboard</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Filter size={18} color="var(--color-text-muted)" />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #ced4da' }}
                        >
                            <option value="All">All Requests</option>
                            <option value="New">Status: New</option>
                            <option value="In Progress">Status: In Progress</option>
                            <option value="Resolved">Status: Resolved</option>
                            <option value="Patient">Type: Patient</option>
                            <option value="Volunteer">Type: Volunteer</option>
                        </select>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                    {[
                        { label: 'Total Requests', val: requests.length, color: 'var(--color-primary)' },
                        { label: 'Pending', val: requests.filter(r => r.status === 'New').length, color: '#f59e0b' },
                        { label: 'Resolved', val: requests.filter(r => r.status === 'Resolved').length, color: '#10b981' },
                    ].map((stat, i) => (
                        <div key={i} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{stat.label}</div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', color: stat.color }}>{stat.val}</div>
                        </div>
                    ))}
                </div>

                {/* Requests Table */}
                <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ backgroundColor: '#f1f5f9' }}>
                            <tr>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Date</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Name / Contact</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Type</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Description</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Status</th>
                                <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map(req => (
                                <tr key={req.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                    <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                                        {new Date(req.date).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: '500' }}>{req.fullName}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{req.email}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{req.phone}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            padding: '2px 6px',
                                            borderRadius: '4px',
                                            backgroundColor: req.userType === 'Volunteer' ? '#f0fdf4' : '#eff6ff',
                                            color: req.userType === 'Volunteer' ? '#166534' : '#1e40af',
                                            border: '1px solid currentColor'
                                        }}>
                                            {req.userType}
                                        </span>
                                        <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>{req.supportType}</div>
                                    </td>
                                    <td style={{ padding: '1rem', maxWidth: '300px' }}>
                                        <div style={{ fontSize: '0.9rem' }}>{req.description}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <StatusBadge status={req.status} />
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            {req.status !== 'Resolved' && (
                                                <button
                                                    onClick={() => updateStatus(req.id, 'Resolved')}
                                                    title="Mark Resolved"
                                                    style={{ color: '#10b981', padding: '4px' }}
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                            )}
                                            {req.status === 'New' && (
                                                <button
                                                    onClick={() => updateStatus(req.id, 'In Progress')}
                                                    title="Mark In Progress"
                                                    style={{ color: '#f59e0b', padding: '4px' }}
                                                >
                                                    <Clock size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                        No requests found matching your filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
