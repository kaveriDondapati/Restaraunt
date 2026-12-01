import React, { useContext } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';
import Hero from '../components/Hero';
import Menucard from '../components/Menucard';
import About from "./About.jsx";
import Menu from "./Menu.jsx";
import Chefs from "./Chefs.jsx";
import Contact from "./Contact.jsx";
import Reservation1 from "./Reservation1.jsx";

function Home() {
    const { menuItems } = useContext(RestaurantContext);

    const testimonials = [
        { name: 'Sarah M.', text: 'The biryani arrived fragrant and the room never felt rushed. We stayed for dessert.', rating: 5 },
        { name: 'John D.', text: 'Service that notices the details. The burger is the one I keep recommending.', rating: 5 },
        { name: 'Emma L.', text: 'Warm light, good music, and a table we did not want to give up.', rating: 5 },
    ];

    const popularDishes = menuItems.slice(0, 3);

    const seeMenu = () => {
        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="home-page">
            <section id="home">
                <Hero />
            </section>

            <section className="popular-dishes">
                <div className="section-head">
                    <p className="eyebrow">From the pass</p>
                    <h2>Plates people reorder</h2>
                    <p className="lede">A short list of what leaves the kitchen most often.</p>
                </div>
                <div className="dishes-grid">
                    {popularDishes.map(dish => (
                        <Menucard key={dish.id} dish={dish} />
                    ))}
                </div>
                <div className="section-action">
                    <button className="btn btn-secondary" onClick={seeMenu}>Browse the full menu</button>
                </div>
            </section>

            <section id="about">
                <About />
            </section>

            <section id="menu">
                <Menu />
            </section>

            <section id="chefs">
                <Chefs />
            </section>

            <section id="reservation">
                <Reservation1 />
            </section>

            <section id="contact">
                <Contact />
            </section>

            <section className="testimonials">
                <div className="section-head">
                    <p className="eyebrow">Guest notes</p>
                    <h2>What people remember</h2>
                </div>
                <div className="testimonials-grid">
                    {testimonials.map((testimonial) => (
                        <figure key={testimonial.name} className="testimonial">
                            <div className="stars" aria-label={`${testimonial.rating} stars`}>
                                {'★'.repeat(testimonial.rating)}
                            </div>
                            <blockquote>“{testimonial.text}”</blockquote>
                            <figcaption>{testimonial.name}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;
