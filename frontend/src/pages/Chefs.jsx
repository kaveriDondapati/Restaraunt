import React, { useContext, useEffect, useState } from 'react';
import Chefcard from '../components/Chefcard';
import { RestaurantContext } from '../context/RestaurantContext';

import Italian from "../assets/images/Italian.jpg";
import Indian from "../assets/images/Indian.jpg";
import Eastern1 from "../assets/images/Eastern1.jpg";

function Chefs() {
    const { chefs: localChefs } = useContext(RestaurantContext);
    const [chefs, setChefs] = useState(localChefs);

    const imageMap = {
        "Italian.jpg": Italian,
        "Indian.jpg": Indian,
        "Eastern1.jpg": Eastern1
    };

    useEffect(() => {
        const fetchChefs = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/chefs");

                if (!response.ok) {
                    throw new Error("Failed to fetch chefs");
                }

                const data = await response.json();

                if (!Array.isArray(data) || data.length === 0) {
                    return;
                }

                setChefs(data.map(chef => ({
                    ...chef,
                    image: imageMap[chef.image] || chef.image || null
                })));
            } catch (error) {
                console.error("Error fetching chefs:", error);
            }
        };

        fetchChefs();
    }, []);

    return (
        <div className="chefs-page">
            <div className="section-head">
                <p className="eyebrow light">The kitchen</p>
                <h1>Cooks behind the menu</h1>
                <p className="lede light">Three specialties. One service.</p>
            </div>

            <div className="chefs-grid">
                {chefs.map(chef => (
                    <Chefcard key={chef.id} chef={chef} />
                ))}
            </div>
        </div>
    );
}

export default Chefs;
