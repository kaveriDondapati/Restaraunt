import React from 'react';

function About() {
    return (
        <div className="about-page">
            <div className="section-head">
                <p className="eyebrow">The house</p>
                <h1>About Cuisine</h1>
                <p className="lede">A family dining room that grew up without losing the recipes.</p>
            </div>

            <div className="about-content">
                <h2>Our story</h2>
                <p>
                    Cuisine opened in 2010 with one idea: cook the food we already made at home, and serve it to people who would stay for a second coffee. The room got bigger. The standard did not.
                </p>
                <p>
                    The menu still moves between Italy, India, and the Middle East — wood fire, slow rice, and spice used the way the cooks learned it.
                </p>
            </div>

            <div className="mission-values">
                <article className="card">
                    <h3>The promise</h3>
                    <p>Good ingredients, a table that is ready when you are, and cooking that tastes like someone meant it.</p>
                </article>
                <article className="card">
                    <h3>What we keep</h3>
                    <ul>
                        <li>Recipes we can stand behind</li>
                        <li>A room that feels looked after</li>
                        <li>Suppliers we know by name</li>
                        <li>A kitchen that keeps learning</li>
                    </ul>
                </article>
            </div>

            <div className="stats">
                <div className="stat">
                    <div className="stat-number">15+</div>
                    <div className="stat-label">Years open</div>
                </div>
                <div className="stat">
                    <div className="stat-number">50k</div>
                    <div className="stat-label">Guests served</div>
                </div>
                <div className="stat">
                    <div className="stat-number">3</div>
                    <div className="stat-label">Kitchens, one pass</div>
                </div>
            </div>
        </div>
    );
}

export default About;
