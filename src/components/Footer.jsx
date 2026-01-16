import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'white', padding: '3rem 0', borderTop: '1px solid #e9ecef', marginTop: 'auto' }}>
            <div className="container" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                <p>&copy; {new Date().getFullYear()} Jarurat Care Foundation. All rights reserved.</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    Registered Non-Profit Organization. Dedicated to universal healthcare access.
                </p>
                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                    <a href="/admin" className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                        🔐 Staff / Admin Login
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
