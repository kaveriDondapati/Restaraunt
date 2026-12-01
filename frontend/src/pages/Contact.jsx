import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Contactform from '../components/Contactform';

function Contact() {
    return (
        <div className="contact-page">
            <div className="section-head">
                <p className="eyebrow">Find us</p>
                <h1>Come by, or write first</h1>
                <p className="lede">Questions about a group, a private lunch, or the menu — send a note.</p>
            </div>

            <div className="contact-container">
                <Contactform />

                <div className="contact-info">
                    <article className="info-card">
                        <Phone size={18} aria-hidden="true" />
                        <div>
                            <h3>Phone</h3>
                            <p>(555) 123-4567</p>
                        </div>
                    </article>
                    <article className="info-card">
                        <Mail size={18} aria-hidden="true" />
                        <div>
                            <h3>Email</h3>
                            <p>info@cuisine.com</p>
                        </div>
                    </article>
                    <article className="info-card">
                        <MapPin size={18} aria-hidden="true" />
                        <div>
                            <h3>Location</h3>
                            <p>123 Food Street, Culinary City, CC 12345</p>
                        </div>
                    </article>
                    <article className="info-card">
                        <Clock size={18} aria-hidden="true" />
                        <div>
                            <h3>Hours</h3>
                            <p>Mon – Thu · 11am – 10pm</p>
                            <p>Fri – Sat · 11am – 11pm</p>
                            <p>Sunday · 12pm – 9pm</p>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}

export default Contact;
