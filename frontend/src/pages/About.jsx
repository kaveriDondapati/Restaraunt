import React from 'react';

function About() {
    return (
        <div className="about-page">
            <section className="about-header">
                <h1>About Cuisine</h1>
                <div className="hero-icon"></div>
            </section>

            <section className="about-content">
                <h2>Our Story</h2>
                <p>Cuisine was founded in 2010 with a simple vision: to bring authentic flavors from around the world to our community. What started as a small family restaurant has grown into a beloved dining destination known for quality ingredients, innovative recipes, and exceptional service.</p>
                <p>Our chef's passion for culinary excellence drives us to continuously evolve our menu while honoring traditional cooking methods and authentic recipes from Italy, India, the Middle East, and beyond.</p>
            </section>

            <section className="mission-values">
                <div className="card">
                    <h3>Our Mission</h3>
                    <p>To create unforgettable dining experiences by serving exceptional food, providing warm hospitality, and building a community around the love of great cuisine.</p>
                </div>
                <div className="card">
                    <h3>Our Values</h3>
                    <ul>
                        <li>Quality & Authenticity</li>
                        <li>Customer Satisfaction</li>
                        <li>Sustainable Practices</li>
                        <li>Team Excellence</li>
                        <li>Community Engagement</li>
                    </ul>
                </div>
            </section>

            <section className="stats">
                <div className="stat">
                    <div className="stat-number">15+</div>
                    <div className="stat-label">Years of Excellence</div>
                </div>
                <div className="stat">
                    <div className="stat-number">50k+</div>
                    <div className="stat-label">Happy Guests</div>
                </div>
                <div className="stat">
                    <div className="stat-number">80+</div>
                    <div className="stat-label">Menu Items</div>
                </div>
            </section>
        </div>
    );
}

export default About;
