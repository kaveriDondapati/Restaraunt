import React, { createContext, useEffect, useState } from 'react';
import pizza from "../assets/images/pizza.jpg";
 import burger from "../assets/images/burger.jpg";
 import biryani from "../assets/images/biryani.jpg";
import cooldrinks from "../assets/images/cooldrinks.jpg";
import desserts from "../assets/images/desserts.jpg";
import Italian from "../assets/images/Italian.jpg";
import Indian from "../assets/images/Indian.jpg";
import Eastern1 from "../assets/images/Eastern1.jpg";


export const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
    const [currentPage, setCurrentPage] = useState('home');
    const [activeSection, setActiveSection] = useState('home');
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
    const [adminPassword] = useState('admin123');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [menuItems, setMenuItems] = useState([
        {
            id: 1,
            name: 'Margherita Pizza',
            description: 'Fresh mozzarella, tomato, basil',
            price: 120,
            category: 'Pizza',
            image: pizza,
        },
        {
            id: 2,
            name: 'Hyderabadi Biryani',
            description: 'Fragrant basmati rice with tender meat',
            price: 150,
            category: 'Biryani',
            image: biryani,
        },
        {
            id: 3,
            name: 'Classic Burger',
            description: 'Beef patty, lettuce, tomato, special sauce',
            price: 90,
            category: 'Burger',
            image: burger,
        },
        {
            id: 4,
            name: 'Refreshing Cool Drinks',
            description: 'Freshly squeezed, cold & refreshing',
            price: 30,
            category: 'Drinks',
            image: cooldrinks,
        },
        {
            id: 5,
            name: 'Your Favourite Desserts',
            description: 'Decadent layers with rich chocolate frosting',
            price: 100,
            category: 'Desserts',
            image: desserts,
        },
    ]);

    const [chefs, setChefs] = useState([
        {
            id: 1,
            name: 'Chef Marco',
            experience: 15,
            specialty: 'Italian Cuisine',
            image: Italian,
        },
        {
            id: 2,
            name: 'Chef Amir',
            experience: 12,
            specialty: 'Indian Cuisine',
            image: Indian,
        },
        {
            id: 3,
            name: 'Chef Ahmed',
            experience: 18,
            specialty: 'Middle Eastern',
            image: Eastern1,
        },
    ]);

    const imageMap = {
        "pizza.jpg": pizza,
        "burger.jpg": burger,
        "biryani.jpg": biryani,
        "cooldrinks.jpg": cooldrinks,
        "desserts.jpg": desserts,
    };
    useEffect(() => {
        const fetchMenuItems = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/menu"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch menu");
                }

                const data = await response.json();

                const menuWithImages = data.map(item => ({
                    ...item,
                    image: imageMap[item.image] || item.image
                }));

                setMenuItems(menuWithImages);

            } catch (error) {
                console.error("Error fetching menu:", error);
            }
        };

        fetchMenuItems();
    }, []);
    const [contactMessages, setContactMessages] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', message: 'Great food!', timestamp: new Date().toLocaleString() },
    ]);

    const [reservations, setReservations] = useState([]);

    // Menu Item Functions
    const addMenuItem = (item) => {
        const newItem = { ...item, id: Math.max(...menuItems.map(i => i.id), 0) + 1 };
        setMenuItems([...menuItems, newItem]);
    };

    const updateMenuItem = (id, updatedItem) => {
        setMenuItems(menuItems.map(item => (item.id === id ? { ...updatedItem, id } : item)));
    };

    const deleteMenuItem = (id) => {
        setMenuItems(menuItems.filter(item => item.id !== id));
    };

    // Chef Functions
    const addChef = (chef) => {
        const newChef = { ...chef, id: Math.max(...chefs.map(c => c.id), 0) + 1 };
        setChefs([...chefs, newChef]);
    };

    const updateChef = (id, updatedChef) => {
        setChefs(chefs.map(chef => (chef.id === id ? { ...updatedChef, id } : chef)));
    };

    const deleteChef = (id) => {
        setChefs(chefs.filter(chef => chef.id !== id));
    };

    // Message Functions
    const addContactMessage = (message) => {
        const newMessage = {
            id: Math.max(...contactMessages.map(m => m.id), 0) + 1,
            ...message,
            timestamp: new Date().toLocaleString(),
        };
        setContactMessages([...contactMessages, newMessage]);
    };

    // Reservation Functions
    const addReservation = (reservation) => {
        const newReservation = {
            id: Math.max(...reservations.map(r => r.id), 0) + 1,
            ...reservation,
            timestamp: new Date().toLocaleString(),
        };
        setReservations([...reservations, newReservation]);
    };

    const value = {
        currentPage,
        setCurrentPage,

        activeSection,
        setActiveSection,

        // keep all your existing values/functions here
        menuItems,
        setMenuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,

        chefs,
        addChef,
        updateChef,
        deleteChef,

        contactMessages,
        addContactMessage,

        reservations,
        addReservation,

        isAdminLoggedIn,
        setIsAdminLoggedIn,
        mobileMenuOpen,
        setMobileMenuOpen,
        adminPassword
    };

    return (
        <RestaurantContext.Provider value={value}>
            {children}
        </RestaurantContext.Provider>
    );
};
