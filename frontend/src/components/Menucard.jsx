import React from 'react';

function Menucard({ dish }) {
    const price = Number(dish.price);

    return (
        <article className="dish-card">
            <div className="dish-image">
                <img src={dish.image} alt={dish.name} />
            </div>
            <div className="dish-info">
                <span className="category-badge">{dish.category}</span>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <div className="dish-footer">
                    <span className="price">
                        ₹{Number.isFinite(price) ? price.toFixed(0) : dish.price}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default Menucard;
