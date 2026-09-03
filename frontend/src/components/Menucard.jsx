import React from 'react';

function Menucard({ dish }) {
    return (
        <div className="dish-card">
            <div className="dish-image">
                <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-48 object-cover rounded-lg"
                />
            </div>

            <div className="dish-info">
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>

                <div className="dish-footer">
                    <span className="price">₹{dish.price.toFixed(1)}</span>
                    <span className="category-badge">{dish.category}</span>
                </div>
            </div>
        </div>
    );
}

export default Menucard;