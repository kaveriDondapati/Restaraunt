import React from 'react';

function Chefcard({ chef }) {
    return (
        <div className="chef-card">

            <div className="chef-image">
                <img
                    src={chef.image}
                    alt={chef.name}
                />
            </div>

            <div className="chef-info">

                <h3>{chef.name}</h3>

                <div className="chef-specialty">
                    {chef.specialty}
                </div>

                <div className="chef-experience">
                    {chef.experience} years of experience
                </div>

            </div>

        </div>
    );
}

export default Chefcard;