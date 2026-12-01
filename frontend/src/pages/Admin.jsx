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
    const [reservations, setReservations] = useState([]);
    const [contactMessages, setContactMessages] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/api/reservations')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch reservations');
                }
                return response.json();
            })
            .then(data => {
                setReservations(data);
            })
            .catch(error => {
                console.error('Error fetching reservations:', error);
            });

        fetch('http://localhost:8080/api/contact')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch messages');
                }
                return response.json();
            })
            .then(data => {
                setContactMessages(data);
            })
            .catch(error => {
                console.error('Error fetching messages:', error);
            });
    }, []);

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
                <div>
                    <p className="eyebrow light">Kitchen desk</p>
                    <h1>Dashboard</h1>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={18} /> Log out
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
                    <div className="admin-toolbar">
                        <h2 className="admin-section-title">Menu items</h2>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditingId(null);
                                setMenuForm({ name: '', description: '', price: '', category: 'Pizza', image: '🍕' });
                            }}
                            className="btn btn-primary"
                        >
                            <Plus size={18} /> Add item
                        </button>
                    </div>

                    {showForm && (
                        <form onSubmit={handleSaveMenuItem} className="admin-form">
                            <h3>{editingId ? 'Edit' : 'Add'} menu item</h3>
                            <div className="form-grid">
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
                                    <label>Image</label>
                                    <input type="url" value={menuForm.image} onChange={(e) => setMenuForm({ ...menuForm, image: e.target.value })} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea value={menuForm.description} onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })} required></textarea>
                            </div>
                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">Save item</button>
                                <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                            </div>
                        </form>
                    )}

                    <div className="admin-grid">
                        {menuItems.map(item => (
                            <div key={item.id} className="admin-item">
                                <img className="admin-thumb" src={item.image} alt={item.name} />
                                <h3>{item.name}</h3>
                                <p className="admin-muted">{item.description}</p>
                                <p className="admin-price">₹{Number(item.price).toFixed(0)} · {item.category}</p>
                                <div className="admin-item-actions">
                                    <button className="edit-btn" onClick={() => handleEditMenuItem(item)}><Edit2 size={16} /> Edit</button>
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
                    <div className="admin-toolbar">
                        <h2 className="admin-section-title">Chefs</h2>
                        <button
                            onClick={() => {
                                setShowForm(!showForm);
                                setEditingId(null);
                                setChefForm({ name: '', experience: '', specialty: '', image: '👨‍🍳' });
                            }}
                            className="btn btn-primary"
                        >
                            <Plus size={18} /> Add chef
                        </button>
                    </div>

                    {showForm && (
                        <form onSubmit={handleSaveChef} className="admin-form">
                            <h3>{editingId ? 'Edit' : 'Add'} Chef</h3>
                            <div className="form-grid">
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
                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">Save chef</button>
                                <button type="button" className="btn btn-secondary" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancel</button>
                            </div>
                        </form>
                    )}

                    <div className="admin-grid">
                        {chefs.map(chef => (
                            <div key={chef.id} className="admin-item">
                                <img className="admin-thumb" src={chef.image} alt={chef.name} />
                                <h3>{chef.name}</h3>
                                <p className="admin-price">{chef.specialty}</p>
                                <p className="admin-muted">{chef.experience} years experience</p>
                                <div className="admin-item-actions">
                                    <button className="edit-btn" onClick={() => handleEditChef(chef)}><Edit2 size={16} /> Edit</button>
                                    <button className="delete-btn" onClick={() => deleteChef(chef.id)}><Trash2 size={16} /> Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Reservations */}
            {adminTab === 'reservations' && (
                <div>
                    <h2 className="admin-section-title">Reservations</h2>
                    {reservations.length === 0 ? (
                        <p className="empty-state">No reservations yet.</p>
                    ) : (
                        <div className="message-list">
                            {reservations.map(res => (
                                <article key={res.id} className="message-item">
                                    <div className="message-header">
                                        <span className="message-name">{res.name}</span>
                                        <span className="message-time">{res.timestamp}</span>
                                    </div>
                                    <div className="detail-box">
                                        <p><strong>Phone</strong> {res.phone}</p>
                                        <p><strong>Date</strong> {res.date}</p>
                                        <p><strong>Time</strong> {res.time}</p>
                                        <p><strong>Guests</strong> {res.capacity}</p>
                                        <p><strong>Table</strong> {res.tableNo}</p>
                                        {res.specialRequests && <p><strong>Notes</strong> {res.specialRequests}</p>}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Messages */}
            {adminTab === 'messages' && (
                <div>
                    <h2 className="admin-section-title">Messages</h2>
                    {contactMessages.length === 0 ? (
                        <p className="empty-state">No messages yet.</p>
                    ) : (
                        <div className="message-list">
                            {contactMessages.map(msg => (
                                <article key={msg.id} className="message-item">
                                    <div className="message-header">
                                        <span className="message-name">{msg.name}</span>
                                        <span className="message-time">{msg.timestamp}</span>
                                    </div>
                                    <p className="admin-muted">{msg.email}</p>
                                    <p>{msg.message}</p>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Admin;
