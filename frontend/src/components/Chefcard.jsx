import React from 'react';

function Chefcard({ chef }) {
    return (
        <article className="chef-card">
            <div className="chef-image">
                {chef.image ? (
                    <img src={chef.image} alt={chef.name} />
                ) : (
                    <span className="chef-fallback">{chef.name?.charAt(0)}</span>
                )}
            </div>
            <div className="chef-info">
                <h3>{chef.name}</h3>
                <p className="chef-specialty">{chef.specialty}</p>
                <p className="chef-experience">{chef.experience} years in the kitchen</p>
            </div>
        </article>
    );
}

export default Chefcard;
