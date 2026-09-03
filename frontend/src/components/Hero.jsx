import React, { useContext } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';

function Hero() {
    const { setCurrentPage } = useContext(RestaurantContext);

    return (
        <section className="hero">
            <h1>Welcome to Cuisine</h1>
            <p>Experience authentic flavors from around the world</p>
            <div className="hero-icon">🍽️✨</div>
            <div className="cta-buttons">
                <button className="btn btn-primary" onClick={() => setCurrentPage('reservation')}>
                    Make a Reservation
                </button>
                <button className="btn btn-secondary" onClick={() => setCurrentPage('menu')}>
                    View Menu
                </button>
            </div>
        </section>
    );
}

export default Hero;
