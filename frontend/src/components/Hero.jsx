import React from 'react';
import featured from '../assets/images/featured-image.png';

function Hero() {
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    return (
        <section
            className="hero"
            style={{ '--hero': `url(${featured})` }}
        >
            <div className="hero-copy">
                <p className="eyebrow light">Est. 2010 · Culinary City</p>
                <h1>Dinner, done with a little more care.</h1>
                <p className="hero-lede">
                    Wood-fired pizza, slow biryani, and a room that stays lively past dessert.
                </p>
                <div className="cta-buttons">
                    <button className="btn btn-primary" onClick={() => scrollTo('reservation')}>
                        Reserve a table
                    </button>
                    <button className="btn btn-ghost" onClick={() => scrollTo('menu')}>
                        See the menu
                    </button>
                </div>
            </div>
            <div className="hero-meta">
                <span>Open today · 11am – 10pm</span>
                <span>123 Food Street</span>
            </div>
        </section>
    );
}

export default Hero;
