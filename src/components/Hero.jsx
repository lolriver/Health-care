import React from 'react';
import { HeartHandshake, Users } from 'lucide-react';

const Hero = () => {
    return (
        <section style={{
            paddingTop: '120px',
            paddingBottom: '80px',
            background: 'linear-gradient(135deg, #f0f7fa 0%, #ffffff 100%)',
            textAlign: 'center'
        }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        backgroundColor: 'rgba(144, 190, 109, 0.15)',
                        color: 'var(--color-accent)',
                        fontWeight: '600',
                        borderRadius: 'var(--radius-full)',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem'
                    }}>
                        NGO Healthcare Initiative
                    </div>

                    <h1 style={{
                        fontSize: '3.5rem',
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.02em',
                        color: 'var(--color-primary-dark)'
                    }}>
                        Connecting healthcare support with those in need
                    </h1>

                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: '2.5rem',
                        lineHeight: '1.6'
                    }}>
                        Jarurat Care acts as a bridge between generous volunteers and patients requiring immediate assistance. We believe that no one should face a health crisis alone.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="#support" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            <HeartHandshake size={20} style={{ marginRight: '0.5rem' }} />
                            Request Healthcare Support
                        </a>

                        <a href="#volunteer" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                            <Users size={20} style={{ marginRight: '0.5rem' }} />
                            Volunteer With Us
                        </a>
                    </div>

                    <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '3rem', color: 'var(--color-text-muted)' }}>
                        <div>
                            <div style={{ fontWeight: '700', fontSize: '2rem', color: 'var(--color-primary)' }}>500+</div>
                            <div>Volunteers</div>
                        </div>
                        <div>
                            <div style={{ fontWeight: '700', fontSize: '2rem', color: 'var(--color-primary)' }}>1,200+</div>
                            <div>Lives Impacted</div>
                        </div>
                        <div>
                            <div style={{ fontWeight: '700', fontSize: '2rem', color: 'var(--color-primary)' }}>24/7</div>
                            <div>Support Available</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
