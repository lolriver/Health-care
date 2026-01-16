import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Namaste! I am the Jarurat Care assistant. How can I help you today?' }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const faqs = [
        { q: "How can I request help?", a: "You can request help by filling out the form on our homepage. Select 'Patient' and the type of assistance you need." },
        { q: "Is this service free?", a: "Yes, Jarurat Care connects patients with volunteers and resources completely free of charge." },
        { q: "How quickly will someone respond?", a: "Our team typically reviews requests within 2-4 hours. For emergencies, please call 112 directly." },
    ];

    const handleQuestionClick = (faq) => {
        // Add user question
        setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: faq.q }]);
        setIsTyping(true);

        // Simulate AI delay
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: faq.a }]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100 }}>
            {isOpen ? (
                <div style={{
                    width: '320px',
                    backgroundColor: 'white',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    overflow: 'hidden',
                    border: '1px solid #e9ecef',
                    display: 'flex',
                    flexDirection: 'column',
                    maxHeight: '500px'
                }}>
                    {/* Header */}
                    <div style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Bot size={20} />
                            <div>
                                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Jarurat AI Assistant</div>
                                <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>Concept Demo</div>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ color: 'white' }}>
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chat Body */}
                    <div style={{
                        height: '350px',
                        overflowY: 'auto',
                        padding: '1rem',
                        backgroundColor: '#f8f9fa',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                style={{
                                    alignSelf: msg.type === 'bot' ? 'flex-start' : 'flex-end',
                                    backgroundColor: msg.type === 'bot' ? 'white' : 'var(--color-primary)',
                                    color: msg.type === 'bot' ? 'var(--color-text)' : 'white',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '1rem',
                                    borderBottomLeftRadius: msg.type === 'bot' ? '0' : '1rem',
                                    borderBottomRightRadius: msg.type === 'user' ? '0' : '1rem',
                                    maxWidth: '85%',
                                    boxShadow: msg.type === 'bot' ? 'var(--shadow-sm)' : 'none',
                                    fontSize: '0.9rem'
                                }}
                            >
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', color: '#adb5bd', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                                Assistant is typing...
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div style={{ padding: '0.5rem', borderTop: '1px solid #e9ecef', backgroundColor: 'white' }}>
                        <div style={{ fontSize: '0.75rem', color: '#adb5bd', marginBottom: '0.5rem', marginLeft: '0.5rem' }}>Frequently Asked Questions:</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {faqs.map((faq, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleQuestionClick(faq)}
                                    style={{
                                        textAlign: 'left',
                                        padding: '0.5rem 0.75rem',
                                        fontSize: '0.85rem',
                                        color: 'var(--color-primary)',
                                        backgroundColor: 'rgba(0,119,182,0.05)',
                                        borderRadius: 'var(--radius-md)',
                                        transition: 'background 0.2s'
                                    }}
                                    className="hover:bg-blue-100" // Note: inline styles used mostly, but hover needs CSS or state. Using simple approach.
                                    onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(0,119,182,0.1)'}
                                    onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(0,119,182,0.05)'}
                                >
                                    {faq.q}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        boxShadow: 'var(--shadow-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s',
                        cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    <MessageCircle size={28} />
                </button>
            )}
        </div>
    );
};

export default Chatbot;
