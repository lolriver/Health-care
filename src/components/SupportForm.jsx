import React, { useState } from 'react';
import AutoResponse from './AutoResponse';
import { Send, MapPin, Calendar, Briefcase } from 'lucide-react';
import { MockApi } from '../services/mockApi';

const SupportForm = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        userType: '',
        supportType: '',
        description: '',
        // Dynamic fields
        location: '',
        urgency: 'Medium', // For patients
        availability: '', // For volunteers
        skills: '' // For volunteers
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.fullName) newErrors.fullName = 'Full Name is required';
        if (!formData.email) newErrors.email = 'Email Address is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone) newErrors.phone = 'Phone Number is required';
        if (!formData.userType) newErrors.userType = 'Please select a User Type';
        if (!formData.supportType) newErrors.supportType = 'Please select a Support Type';
        if (!formData.description) newErrors.description = 'Description is required';

        // Dynamic Validation
        if (formData.userType === 'Volunteer') {
            if (!formData.availability) newErrors.availability = 'Availability is required';
        } else if (formData.userType === 'Patient') {
            if (!formData.location) newErrors.location = 'Location is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);

            // Use MockApi for simulated backend call
            await MockApi.submitRequest(formData);

            setIsSubmitting(false);
            setIsSubmitted(true);
        }
    };

    const inputStyle = (error) => ({
        width: '100%',
        padding: '0.75rem',
        borderRadius: 'var(--radius-md)',
        border: `1px solid ${error ? '#ef4444' : '#dee2e6'}`,
        outline: 'none',
        transition: 'border-color 0.2s',
        fontSize: '1rem',
        backgroundColor: '#fff'
    });

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '500',
        color: 'var(--color-text)'
    };

    const errorStyle = {
        color: '#ef4444',
        fontSize: '0.875rem',
        marginTop: '0.25rem'
    };

    if (isSubmitted) {
        return (
            <section id="support" className="section-padding" style={{ backgroundColor: '#f8f9fa' }}>
                <div className="container" style={{ maxWidth: '600px' }}>
                    <AutoResponse formData={formData} />
                </div>
            </section>
        );
    }

    return (
        <section id="support" className="section-padding" style={{ backgroundColor: '#fff' }}>
            <div className="container" style={{ maxWidth: '700px' }}>
                <div className="text-center mb-8">
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Request Support or Join Us</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        We've simplified the process. Your data is secure with us.
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{
                    backgroundColor: '#fff',
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    <div className="grid gap-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        {/* Common Fields */}
                        <div style={{ gridColumn: 'span 2' }}>
                            <label htmlFor="fullName" style={labelStyle}>Full Name *</label>
                            <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Rahul Sharma" style={inputStyle(errors.fullName)} />
                            {errors.fullName && <div style={errorStyle}>{errors.fullName}</div>}
                        </div>

                        <div>
                            <label htmlFor="email" style={labelStyle}>Email Address *</label>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="rahul@example.com" style={inputStyle(errors.email)} />
                            {errors.email && <div style={errorStyle}>{errors.email}</div>}
                        </div>

                        <div>
                            <label htmlFor="phone" style={labelStyle}>Phone Number *</label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" style={inputStyle(errors.phone)} />
                            {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
                        </div>

                        {/* Type Selection */}
                        <div style={{ gridColumn: 'span 2', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: 'var(--radius-md)' }}>
                            <label style={labelStyle}>I am currently a...</label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input type="radio" name="userType" value="Patient" checked={formData.userType === 'Patient'} onChange={handleChange} />
                                    Patient / Seeker
                                </label>
                                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input type="radio" name="userType" value="Volunteer" checked={formData.userType === 'Volunteer'} onChange={handleChange} />
                                    Volunteer / Donor
                                </label>
                            </div>
                            {errors.userType && <div style={errorStyle}>{errors.userType}</div>}
                        </div>

                        {/* Patient Specific Fields */}
                        {formData.userType === 'Patient' && (
                            <>
                                <div>
                                    <label htmlFor="supportType" style={labelStyle}>Help Needed *</label>
                                    <select id="supportType" name="supportType" value={formData.supportType} onChange={handleChange} style={inputStyle(errors.supportType)}>
                                        <option value="">Select Category</option>
                                        <option value="Medical Assistance">Medical Assistance</option>
                                        <option value="Mental Health">Mental Health</option>
                                        <option value="Emergency">Emergency Funds</option>
                                    </select>
                                    {errors.supportType && <div style={errorStyle}>{errors.supportType}</div>}
                                </div>
                                <div>
                                    <label htmlFor="urgency" style={labelStyle}>Urgency Level</label>
                                    <select id="urgency" name="urgency" value={formData.urgency} onChange={handleChange} style={inputStyle()}>
                                        <option value="Low">Low - Can wait a week</option>
                                        <option value="Medium">Medium - Within 2-3 days</option>
                                        <option value="High">High - Immediate (24hrs)</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label htmlFor="location" style={labelStyle}><MapPin size={16} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Current Location *</label>
                                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} placeholder="City, Area, or Hospital Name" style={inputStyle(errors.location)} />
                                    {errors.location && <div style={errorStyle}>{errors.location}</div>}
                                </div>
                            </>
                        )}

                        {/* Volunteer Specific Fields */}
                        {formData.userType === 'Volunteer' && (
                            <>
                                <div>
                                    <label htmlFor="availability" style={labelStyle}><Calendar size={16} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Availability *</label>
                                    <select id="availability" name="availability" value={formData.availability} onChange={handleChange} style={inputStyle(errors.availability)}>
                                        <option value="">Select Availability</option>
                                        <option value="Weekends">Weekends Only</option>
                                        <option value="Weekdays">Weekdays</option>
                                        <option value="On Call">On Call (Emergency)</option>
                                    </select>
                                    {errors.availability && <div style={errorStyle}>{errors.availability}</div>}
                                </div>
                                <div>
                                    <label htmlFor="skills" style={labelStyle}><Briefcase size={16} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Skills (Optional)</label>
                                    <input type="text" id="skills" name="skills" value={formData.skills} onChange={handleChange} placeholder="Doctor, Nurse, Driver, etc." style={inputStyle()} />
                                </div>
                                {/* For volunteers, label the common dropdown differently or hide it if generic */}
                                <div style={{ display: 'none' }}>
                                    {/* Hidden to simplify, defaulting via code if needed, or re-using supportType as "Interest Area" */}
                                </div>
                            </>
                        )}

                        {/* Fix for shared supportType if Volunteer is selected but hidden above. 
                 Better UX: Show "Area of Contribution" for volunteers.
             */}
                        {formData.userType === 'Volunteer' && (
                            <div>
                                <label htmlFor="supportType" style={labelStyle}>Area of Contribution *</label>
                                <select id="supportType" name="supportType" value={formData.supportType} onChange={handleChange} style={inputStyle(errors.supportType)}>
                                    <option value="">Select Area</option>
                                    <option value="Medical Camp">Medical Camp</option>
                                    <option value="Fundraising">Fundraising</option>
                                    <option value="Logistics">Logistics / Transport</option>
                                </select>
                                {errors.supportType && <div style={errorStyle}>{errors.supportType}</div>}
                            </div>
                        )}


                        {/* Description */}
                        <div style={{ gridColumn: 'span 2' }}>
                            <label htmlFor="description" style={labelStyle}>Description / Message *</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder={formData.userType === 'Volunteer' ? "Tell us why you want to join..." : "Describe your condition or needs..."}
                                style={inputStyle(errors.description)}
                            />
                            {errors.description && <div style={errorStyle}>{errors.description}</div>}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : (
                            <>
                                Submit Request <Send size={18} style={{ marginLeft: '0.5rem' }} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default SupportForm;
