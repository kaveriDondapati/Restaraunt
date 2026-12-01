import React, { useState } from 'react';

function Contactform() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

        try {
            const response = await fetch(
                "http://localhost:8080/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setStatus('success');
            setFormData({
                name: '',
                email: '',
                message: '',
            });
        } catch (error) {
            console.error("Contact error:", error);
            setStatus('error');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <h2>Send a note</h2>
            <p className="form-intro">We read every message and reply during service hours.</p>

            {status === 'success' && (
                <p className="form-banner success" role="status">Message received. We’ll write back soon.</p>
            )}
            {status === 'error' && (
                <p className="form-banner error" role="alert">That note didn’t go through. Please try again.</p>
            )}

            <div className="form-group">
                <label htmlFor="contactName">Name</label>
                <input
                    type="text"
                    id="contactName"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="contactEmail">Email</label>
                <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea
                    id="contactMessage"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What can we help with?"
                    rows={5}
                    required
                />
            </div>

            <button type="submit" className="btn btn-primary">
                Send message
            </button>
        </form>
    );
}

export default Contactform;
