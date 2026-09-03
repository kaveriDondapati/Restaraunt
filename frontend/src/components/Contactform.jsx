import React, { useState } from 'react';

function Contactform() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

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

            const data = await response.json();

            console.log("Saved contact:", data);

            alert(
                "✅ Message sent successfully! "
            );

            setFormData({
                name: '',
                email: '',
                message: '',
            });

        } catch (error) {
            console.error("Contact error:", error);

            alert(
                "❌ Failed to send message. Please try again."
            );
        }
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">

            <h2>Send us a Message</h2>

            <div className="form-group">
                <label htmlFor="contactName">
                    Your Name
                </label>

                <input
                    type="text"
                    id="contactName"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="contactEmail">
                    Your Email
                </label>

                <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="contactMessage">
                    Your Message
                </label>

                <textarea
                    id="contactMessage"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                ></textarea>
            </div>

            <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
            >
                Send Message
            </button>

        </form>
    );
}

export default Contactform;