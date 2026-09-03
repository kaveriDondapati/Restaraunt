import React, { useState, useContext, useEffect } from 'react';
import { Plus, Edit2, Trash2, LogOut } from 'lucide-react';
import { RestaurantContext } from '../context/RestaurantContext';
import Login from './Login';
import pizza from '../assets/images/pizza.jpg'
import burger from '../assets/images/burger.jpg'
import biryani from '../assets/images/biryani.jpg'
import cooldrinks from '../assets/images/cooldrinks.jpg'
import desserts from '../assets/images/desserts.jpg'
//import { Plus, Edit2, Trash2, LogOut } from 'lucide-react';

function Admin() {
    const {
        isAdminLoggedIn,
        setIsAdminLoggedIn,
        setCurrentPage,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        chefs,
        addChef,
        updateChef,
        deleteChef,
    } = useContext(RestaurantContext);

    const [adminTab, setAdminTab] = useState('menu');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [menuForm, setMenuForm] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Pizza',
        image: pizza,
    });

    const [chefForm, setChefForm] = useState({
        name: '',
        experience: '',
        specialty: '',
        image: '👨‍🍳',
    });

    if (!isAdminLoggedIn) {
        return <Login />;
    }

    const handleLogout = () => {
        setIsAdminLoggedIn(false);
        setCurrentPage('home');
    };

    // Menu Functions
    const handleSaveMenuItem = (e) => {
        e.preventDefault();
        if (editingId) {
            updateMenuItem(editingId, { ...menuForm });
        } else {
            addMenuItem(menuForm);
        }
        setMenuForm({ name: '', description: '', price: '', category: 'Pizza', image: '🍕' });
        setShowForm(false);
        setEditingId(null);
    };

    const handleEditMenuItem = (item) => {
        setMenuForm(item);
        setEditingId(item.id);
        setShowForm(true);
    };

    // Chef Functions
    const handleSaveChef = (e) => {
        e.preventDefault();
        if (editingId) {
            updateChef(editingId, { ...chefForm });
        } else {
            addChef(chefForm);
        }
        setChefForm({ name: '', experience: '', specialty: '', image: '👨‍🍳' });
        setShowForm(false);
        setEditingId(null);
    };

    const handleEditChef = (chef) => {
        setChefForm(chef);
        setEditingId(chef.id);
        setShowForm(true);
    };

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Admin Dashboard</h1>
                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={18} /> Logout
                </button>
            </div>

            <div className="admin-tabs">
                <button
                    className={`admin-tab ${adminTab === 'menu' ? 'active' : ''}`}
                    onClick={() => { setAdminTab('menu'); setShowForm(false); setEditingId(null); }}
                >
                    Menu Items
                </button>
                <button
                    className={`admin-tab ${adminTab === 'chefs' ? 'active' : ''}`}
                    onClick={() => { setAdminTab('chefs'); setShowForm(false); setEditingId(null); }}
                >
                    Chefs
                </button>
                <button
                    className={`admin-tab ${adminTab === 'reservations' ? 'active' : ''}`}
                    onClick={() => { setAdminTab('reservations'); setShowForm(false); setEditingId(null); }}
                >
                    Reservations
                </button>
                <button
                    className={`admin-tab ${adminTab === 'messages' ? 'active' : ''}`}
                    onClick={() => { setAdminTab('messages'); setShowForm(false); setEditingId(null); }}
                >
                    Messages
                </button>
            </div>

            {/* Menu Management */}
            {adminTab === 'menu' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#DC2626' }}>Menu Items</h2>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditingId(null);
                                setMenuForm({ name: '', description: '', price: '', category: 'Pizza', image: '🍕' });
                            }}
                            className="btn btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Plus size={20} /> Add Item
                        </button>
                    </div>

                    {showForm && (
                        <form onSubmit={handleSaveMenuItem} className="admin-form">
                            <h3>{editingId ? 'Edit' : 'Add'} Menu Item</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div className="form-group">
                                    <label>Item Name</label>
                                    <input type="text" value={menuForm.name} onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Price</label>
                                    <input type="number" step="0.01" value={menuForm.price} onChange={(e) => setMenuForm({ ...menuForm, price: parseFloat(e.target.value) })} required />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select value={menuForm.category} onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}>
                                        <option>Pizza</option>
                                        <option>Biryani</option>
                                        <option>Burger</option>
                                        <option>Drinks</option>
                                        <option>Desserts</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Logo</label>
                                    <input type="text" value={menuForm.image} onChange={(e) => setMenuForm({ ...menuForm, image: e.target.value })} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea value={menuForm.description} onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })} required></textarea>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Item</button>
                                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                            </div>
                        </form>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {menuItems.map(item => (
                            <div key={item.id} className="admin-item">
                                {/*<div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.image}</div>*/}
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{
                                            width: '100%',
                                            height: '180px',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />
                                </div>
                                <h3 style={{ color: '#8B5A00' }}>{item.name}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.description}</p>
                                <p style={{ color: '#D4A574', fontWeight: 'bold' }}>₹{item.price.toFixed(2)} • {item.category}</p>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                    <button className="edit-btn" onClick={() => handleEditMenuItem(item)}><Edit2 size={16} />Edit</button>
                                    <button className="delete-btn" onClick={() => deleteMenuItem(item.id)}><Trash2 size={16} /> Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Chefs Management */}
            {adminTab === 'chefs' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#DC2626' }}>Chefs</h2>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditingId(null);
                                setChefForm({ name: '', experience: '', specialty: '', image: '👨‍🍳' });
                            }}
                            className="btn btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Plus size={20} /> Add Chef
                        </button>
                    </div>

                    {showForm && (
                        <form onSubmit={handleSaveChef} className="admin-form">
                            <h3>{editingId ? 'Edit' : 'Add'} Chef</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div className="form-group">
                                    <label>Chef Name</label>
                                    <input type="text" value={chefForm.name} onChange={(e) => setChefForm({ ...chefForm, name: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Experience (years)</label>
                                    <input type="number" value={chefForm.experience} onChange={(e) => setChefForm({ ...chefForm, experience: parseInt(e.target.value) })} required />
                                </div>
                                <div className="form-group">
                                    <label>Specialty</label>
                                    <input type="text" value={chefForm.specialty} onChange={(e) => setChefForm({ ...chefForm, specialty: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Logo</label>
                                    <input type="text" value={chefForm.image} onChange={(e) => setChefForm({ ...chefForm, image: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Chef</button>
                                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                            </div>
                        </form>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {chefs.map(chef => (
                            <div key={chef.id} className="admin-item">
                                {/*<div style={{ fontSize: '3rem', marginBottom: '0.5rem', textAlign: 'center' }}>{chef.image}</div>*/}
                                <img
                                    src={chef.image}
                                    alt={chef.name}
                                    style={{
                                        width: '100%',
                                        height: '200px',
                                        objectFit: 'cover',
                                        borderRadius: '8px'
                                    }}
                                />
                                <h3 style={{ color: '#8B5A00', textAlign: 'center' }}>{chef.name}</h3>
                                <p style={{ color: '#D4A574', fontWeight: 'bold', textAlign: 'center' }}>{chef.specialty}</p>
                                <p style={{ color: '#666', textAlign: 'center', fontSize: '0.9rem' }}>{chef.experience} years experience</p>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                                    <button className="edit-btn" onClick={() => handleEditChef(chef)}>Edit</button>
                                    <button className="delete-btn" onClick={() => deleteChef(chef.id)}>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Reservations */}
            {adminTab === 'reservations' && (
                <div>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#DC2626', marginBottom: '2rem' }}>Reservations</h2>
                    {reservations.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#999' }}>No reservations yet</p>
                    ) : (
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            {reservations.map(res => (
                                <div key={res.id} className="message-item">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: 'bold', color: '#333' }}>{res.name}</span>
                                        <span style={{ fontSize: '0.8rem', color: '#999' }}>{res.timestamp}</span>
                                    </div>
                                    <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>📧 {res.email}</div>
                                    <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>📞 {res.phone}</div>
                                    <div style={{ background: '#f9f9f9', padding: '0.8rem', borderRadius: '4px', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                                        <p><strong>📅 Date:</strong> {res.date}</p>
                                        <p><strong>🕐 Time:</strong> {res.time}</p>
                                        <p><strong>👥 Guests:</strong> {res.guests}</p>
                                        <p><strong>🪑 Table No:</strong> {res.tableNo}</p>
                                        {res.specialRequests && <p><strong>📝 Special Requests:</strong> {res.specialRequests}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Messages */}
            {adminTab === 'messages' && (
                <div>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#DC2626', marginBottom: '2rem' }}>Contact Messages</h2>
                    {contactMessages.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#999' }}>No messages yet</p>
                    ) : (
                        <div style={{ display: 'grid', gap: '1.5rem' }}>
                            {contactMessages.map(msg => (
                                <div key={msg.id} className="message-item">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: 'bold', color: '#333' }}>{msg.name}</span>
                                        <span style={{ fontSize: '0.8rem', color: '#999' }}>{msg.timestamp}</span>
                                    </div>
                                    <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{msg.email}</div>
                                    <div style={{ color: '#555' }}>{msg.message}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Admin;
