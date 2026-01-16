import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

const AdminLogin = () => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (pin === '1234') {
            // Simple "auth" check using sessionStorage
            sessionStorage.setItem('isAdmin', 'true');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid PIN. Hint: 1234');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f8f9fa'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '2.5rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                width: '100%',
                maxWidth: '400px',
                textAlign: 'center'
            }}>
                <div style={{
                    backgroundColor: 'rgba(0,119,182,0.1)',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                    color: 'var(--color-primary)'
                }}>
                    <Lock size={30} />
                </div>

                <h2 style={{ marginBottom: '0.5rem' }}>Admin Access</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    Enter PIN to access NGO dashboard
                </p>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <input
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            placeholder="Enter PIN"
                            maxLength={4}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                fontSize: '1.5rem',
                                textAlign: 'center',
                                letterSpacing: '0.5em',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid #ced4da'
                            }}
                            autoFocus
                        />
                    </div>

                    {error && <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Access Dashboard
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        style={{
                            marginTop: '1rem',
                            color: 'var(--color-text-muted)',
                            fontSize: '0.9rem',
                            textDecoration: 'underline'
                        }}
                    >
                        Back to Home
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
