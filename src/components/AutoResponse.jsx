import React from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';

const AutoResponse = ({ formData }) => {
    return (
        <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            textAlign: 'center',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            <div style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>
                <CheckCircle size={48} style={{ margin: '0 auto' }} />
            </div>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Request Submitted</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                Thank you for reaching out, <strong>{formData.fullName}</strong>. Our team will review your request and contact you shortly at {formData.email}.
            </p>

            {/* AI Summary Card */}
            <div style={{
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                textAlign: 'left'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#0369a1' }}>
                    <Sparkles size={16} />
                    <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Automated Summary – Prototype View Only
                    </span>
                </div>

                <p style={{ fontWeight: '500', color: '#0c4a6e' }}>
                    Summary: {formData.userType} requesting {formData.supportType.toLowerCase()} related to: "{formData.description.substring(0, 50)}..."
                </p>
            </div>

            <button
                onClick={() => window.location.reload()}
                className="btn btn-primary"
                style={{ marginTop: '2rem' }}
            >
                Submit Another Request
            </button>
        </div>
    );
};

export default AutoResponse;
