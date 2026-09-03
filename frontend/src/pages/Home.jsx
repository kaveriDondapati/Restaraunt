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
        { name: 'Sarah M.', text: 'Absolutely delicious! Best dining experience ever.', rating: 5 },
        { name: 'John D.', text: 'Amazing food and excellent service. Highly recommended!', rating: 5 },
        { name: 'Emma L.', text: 'The ambiance is perfect. Will definitely come back!', rating: 5 },
    ];

    const popularDishes = menuItems.slice(0, 3);

    return (
        <div className="home-page">
            {/*<Hero />*/}
            {/*<>*/}
                <section id="home">
                    <Hero />
                </section>

            <section className="popular-dishes">
                <h2>Popular Dishes</h2>
                <div className="dishes-grid">
                    {popularDishes.map(dish => (
                        <Menucard key={dish.id} dish={dish} />
                    ))}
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
            {/*</>*/}

            <section className="testimonials">
                <h2>Guest Reviews</h2>
                <div className="testimonials-grid">
                    {testimonials.map((testimonial, idx) => (
                        <div key={idx} className="testimonial">
                            <div className="stars">{'⭐'.repeat(testimonial.rating)}</div>
                            <p>"{testimonial.text}"</p>
                            <div className="testimonial-author">— {testimonial.name}</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;

// import Hero from "../components/Hero";
// import About from "./About";
// import Menu from "./Menu";
// import Chefs from "./Chefs";
// import Contact from "./Contact";
//
// function Home() {
//     return (
//         <>
//             <section id="home">
//                 <Hero />
//             </section>
//
//             <section id="about">
//                 <About />
//             </section>
//
//             <section id="menu">
//                 <Menu />
//             </section>
//
//             <section id="chefs">
//                 <Chefs />
//             </section>
//
//             <section id="contact">
//                 <Contact />
//             </section>
//         </>
//     );
// }
//
// export default Home;