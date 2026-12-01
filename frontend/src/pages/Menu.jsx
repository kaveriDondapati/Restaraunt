import React, { useContext, useState } from 'react';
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
            <div className="section-head">
                <p className="eyebrow">The menu</p>
                <h1>Order what you came for</h1>
                <p className="lede">Five kitchens on one list. Filter, then pick a plate.</p>
            </div>

            <div className="category-filter" role="tablist" aria-label="Menu categories">
                {categories.map(category => (
                    <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === category}
                        className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {filteredItems.length > 0 ? (
                <div className="dishes-grid">
                    {filteredItems.map(dish => (
                        <Menucard key={dish.id} dish={dish} />
                    ))}
                </div>
            ) : (
                <p className="empty-state">Nothing in this category yet.</p>
            )}
        </div>
    );
}

export default Menu;
