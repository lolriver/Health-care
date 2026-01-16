import React from 'react';
import { Heart, Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <header className="fixed w-full top-0 z-50 bg-white shadow-sm border-b border-gray-100" style={{ backgroundColor: 'var(--color-surface)', height: '70px', display: 'flex', alignItems: 'center' }}>
            <div className="container flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div style={{ color: 'var(--color-primary)', padding: '8px', background: 'rgba(0,119,182,0.1)', borderRadius: '50%' }}>
                        <Heart size={24} fill="currentColor" />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--color-primary-dark)' }}>Jarurat Care</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8" style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text)', fontWeight: '500' }}>Home</a>
                    <a href="#about" style={{ textDecoration: 'none', color: 'var(--color-text)', fontWeight: '500' }}>About Us</a>
                    <a href="#programs" style={{ textDecoration: 'none', color: 'var(--color-text)', fontWeight: '500' }}>Programs</a>
                    <a href="#impact" style={{ textDecoration: 'none', color: 'var(--color-text)', fontWeight: '500' }}>Impact</a>
                </nav>

                {/* Action Button */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <a href="#support" className="btn btn-primary">
                        Get Support
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
