import React from 'react';
import Contactform from '../components/Contactform';

function Contact() {
    return (
        <div className="contact-page">
            <section className="contact-header">
                <h1>Contact Us</h1>
            </section>

            <div className="contact-container">
                <Contactform />

                <div className="contact-info">
                    <div className="info-card">
                        <h3>📞 Phone</h3>
                        <p>(555) 123-4567</p>
                    </div>
                    <div className="info-card">
                        <h3>✉️ Email</h3>
                        <p>info@cuisine.com</p>
                    </div>
                    <div className="info-card">
                        <h3>📍 Location</h3>
                        <p>123 Food Street, Culinary City, CC 12345</p>
                    </div>
                    <div className="info-card">
                        <h3>🕐 Hours</h3>
                        <p>Mon - Thu: 11am - 10pm</p>
                        <p>Fri - Sat: 11am - 11pm</p>
                        <p>Sun: 12pm - 9pm</p>
                    </div>
                </div>
            </div>

            <div className="map-placeholder">
                <h3>🗺️</h3>
                <p>Restaurant Location Map</p>
                <small>(Integration with Google Maps API)</small>
            </div>
        </div>
    );
}

export default Contact;
