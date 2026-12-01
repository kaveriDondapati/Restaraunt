import React, { useContext } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';

function Footer() {
    const { setCurrentPage } = useContext(RestaurantContext);

    const jump = (id) => {
        setCurrentPage('home');
        setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
    };

    return (
        <footer className="footer">
            <div className="footer-grid">
                <div>
                    <p className="footer-brand">Cuisine</p>
                    <p className="footer-note">
                        A neighborhood dining room for long lunches and late tables.
                    </p>
                </div>
                <div>
                    <p className="footer-label">Visit</p>
                    <p>123 Food Street</p>
                    <p>Culinary City, CC 12345</p>
                    <p>info@cuisine.com</p>
                </div>
                <div>
                    <p className="footer-label">Hours</p>
                    <p>Mon – Thu · 11am – 10pm</p>
                    <p>Fri – Sat · 11am – 11pm</p>
                    <p>Sunday · 12pm – 9pm</p>
                </div>
                <div>
                    <p className="footer-label">Explore</p>
                    <button type="button" onClick={() => jump('menu')}>Menu</button>
                    <button type="button" onClick={() => jump('reservation')}>Reservations</button>
                    <button type="button" onClick={() => jump('contact')}>Contact</button>
                </div>
            </div>
            <p className="footer-copy">© {new Date().getFullYear()} Cuisine. All rights reserved.</p>
        </footer>
    );
}

export default Footer;
