import React, { useEffect, useState } from 'react';
import Chefcard from '../components/Chefcard';

import Italian from "../assets/images/Italian.jpg";
import Indian from "../assets/images/Indian.jpg";
import Eastern1 from "../assets/images/Eastern1.jpg";

function Chefs() {

    const [chefs, setChefs] = useState([]);

    const imageMap = {
        "Italian.jpg": Italian,
        "Indian.jpg": Indian,
        "Eastern1.jpg": Eastern1
    };

    useEffect(() => {

        const fetchChefs = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/chefs"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch chefs");
                }

                const data = await response.json();

                const chefsWithImages = data.map(chef => ({
                    ...chef,
                    image: imageMap[chef.image] || null
                }));

                setChefs(chefsWithImages);

            } catch (error) {
                console.error("Error fetching chefs:", error);
            }
        };

        fetchChefs();

    }, []);

    return (
        <div className="chefs-page">

            <section className="chefs-header">
                <h1>Our Chefs</h1>
            </section>

            <div className="chefs-grid">

                {chefs.map(chef => (
                    <Chefcard
                        key={chef.id}
                        chef={chef}
                    />
                ))}

            </div>

        </div>
    );
}

export default Chefs;