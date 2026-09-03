import React, { useState, useContext } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';
import Menucard from '../components/Menucard';

function Menu() {
    const { menuItems } = useContext(RestaurantContext);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Pizza', 'Biryani', 'Burger', 'Drinks', 'Desserts'];

    const filteredItems = selectedCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    return (
        <div className="menu-page">
            <section className="menu-header">
                <h1>Our Menu</h1>
            </section>

            <div className="category-filter">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">
                {filteredItems.map(item => (
                    <Menucard key={item.id} dish={item} />
                ))}
            </div>
        </div>
    );
}

export default Menu;
