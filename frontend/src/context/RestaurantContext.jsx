import React, { createContext, useEffect, useState } from 'react';
import margheritaPizza from "../assets/images/margherita-pizza.jpg";
import pepperoniPizza from "../assets/images/pepperoni-pizza.jpg";
import farmhousePizza from "../assets/images/farmhouse-pizza.jpg";
import onionPizza from "../assets/images/onion-pizza.jpg";
import hyderabadiBiryani from "../assets/images/hyderabadi-biryani.jpg";
import chickenDumBiryani from "../assets/images/chicken-dum-biryani.jpg";
import paneerBiryani from "../assets/images/paneer-biryani.jpg";
import classicBurger from "../assets/images/classic-burger.jpg";
import cheeseBurger from "../assets/images/cheese-burger.jpg";
import chickenBurger from "../assets/images/chicken-burger.jpg";
import coolDrinks from "../assets/images/cool-drinks.jpg";
import mangoLassi from "../assets/images/mango-lassi.jpg";
import limeSoda from "../assets/images/lime-soda.jpg";
import chocolateDessert from "../assets/images/chocolate-dessert.jpg";
import gulabJamun from "../assets/images/gulab-jamun.jpg";
import chocolateBrownie from "../assets/images/chocolate-brownie.jpg";
import Italian from "../assets/images/Italian.jpg";
import Indian from "../assets/images/Indian.jpg";
import Eastern1 from "../assets/images/Eastern1.jpg";


export const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
    const [currentPage, setCurrentPage] = useState('home');
    const [activeSection, setActiveSection] = useState('home');
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [menuItems, setMenuItems] = useState([
        {
            id: 1,
            name: 'Margherita Pizza',
            description: 'Fresh mozzarella, tomato, basil',
            price: 120,
            category: 'Pizza',
            image: margheritaPizza,
        },
        {
            id: 2,
            name: 'Hyderabadi Biryani',
            description: 'Fragrant basmati rice with tender meat',
            price: 150,
            category: 'Biryani',
            image: hyderabadiBiryani,
        },
        {
            id: 3,
            name: 'Classic Burger',
            description: 'Beef patty, lettuce, tomato, special sauce',
            price: 90,
            category: 'Burger',
            image: classicBurger,
        },
        {
            id: 4,
            name: 'Refreshing Cool Drinks',
            description: 'Freshly squeezed, cold & refreshing',
            price: 30,
            category: 'Drinks',
            image: coolDrinks,
        },
        {
            id: 5,
            name: 'Your Favourite Desserts',
            description: 'Decadent layers with rich chocolate frosting',
            price: 100,
            category: 'Desserts',
            image: chocolateDessert,
        },
        {
            id: 7,
            name: 'Onion Pizza',
            description: 'Caramelized onion and melted cheese',
            price: 99,
            category: 'Pizza',
            image: onionPizza,
        },
        {
            id: 8,
            name: 'Pepperoni Pizza',
            description: 'Spicy pepperoni, mozzarella, tomato sauce',
            price: 180,
            category: 'Pizza',
            image: pepperoniPizza,
        },
        {
            id: 9,
            name: 'Farmhouse Pizza',
            description: 'Capsicum, onion, mushroom, and sweet corn',
            price: 160,
            category: 'Pizza',
            image: farmhousePizza,
        },
        {
            id: 10,
            name: 'Chicken Dum Biryani',
            description: 'Slow-cooked chicken layered with saffron rice',
            price: 220,
            category: 'Biryani',
            image: chickenDumBiryani,
        },
        {
            id: 11,
            name: 'Paneer Biryani',
            description: 'Cottage cheese, mint, and basmati rice',
            price: 170,
            category: 'Biryani',
            image: paneerBiryani,
        },
        {
            id: 12,
            name: 'Cheese Burger',
            description: 'Melted cheddar, pickles, and a toasted bun',
            price: 110,
            category: 'Burger',
            image: cheeseBurger,
        },
        {
            id: 13,
            name: 'Chicken Burger',
            description: 'Crispy chicken, slaw, and house sauce',
            price: 130,
            category: 'Burger',
            image: chickenBurger,
        },
        {
            id: 14,
            name: 'Mango Lassi',
            description: 'Chilled yogurt blended with ripe mango',
            price: 60,
            category: 'Drinks',
            image: mangoLassi,
        },
        {
            id: 15,
            name: 'Lime Soda',
            description: 'Fresh lime, soda, and a pinch of salt',
            price: 40,
            category: 'Drinks',
            image: limeSoda,
        },
        {
            id: 16,
            name: 'Gulab Jamun',
            description: 'Warm milk dumplings in cardamom syrup',
            price: 70,
            category: 'Desserts',
            image: gulabJamun,
        },
        {
            id: 17,
            name: 'Chocolate Brownie',
            description: 'Fudgy brownie with a scoop of ice cream',
            price: 90,
            category: 'Desserts',
            image: chocolateBrownie,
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
        "margherita-pizza.jpg": margheritaPizza,
        "pepperoni-pizza.jpg": pepperoniPizza,
        "farmhouse-pizza.jpg": farmhousePizza,
        "onion-pizza.jpg": onionPizza,
        "hyderabadi-biryani.jpg": hyderabadiBiryani,
        "chicken-dum-biryani.jpg": chickenDumBiryani,
        "paneer-biryani.jpg": paneerBiryani,
        "classic-burger.jpg": classicBurger,
        "cheese-burger.jpg": cheeseBurger,
        "chicken-burger.jpg": chickenBurger,
        "cool-drinks.jpg": coolDrinks,
        "mango-lassi.jpg": mangoLassi,
        "lime-soda.jpg": limeSoda,
        "chocolate-dessert.jpg": chocolateDessert,
        "gulab-jamun.jpg": gulabJamun,
        "chocolate-brownie.jpg": chocolateBrownie,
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
    const addMenuItem = async (item) => {
        try {
            const response = await fetch("http://localhost:8080/api/menu", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: item.name,
                    description: item.description,
                    price: item.price,
                    category: item.category,
                    image: item.image
                })
            });

            if (!response.ok) {
                throw new Error("Failed to add menu item");
            }

            const savedItem = await response.json();

            const itemWithImage = {
                ...savedItem,
                image: imageMap[savedItem.image] || savedItem.image
            };

            setMenuItems(prevItems => [...prevItems, itemWithImage]);

            alert("Menu item added successfully!");

        } catch (error) {
            console.error("Error adding menu item:", error);
            alert("Failed to add menu item");
        }
    };


    const updateMenuItem = async (id, updatedItem) => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/menu/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: updatedItem.name,
                        description: updatedItem.description,
                        price: updatedItem.price,
                        category: updatedItem.category,
                        image: updatedItem.image
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update menu item");
            }

            const savedItem = await response.json();

            const itemWithImage = {
                ...savedItem,
                image: imageMap[savedItem.image] || savedItem.image
            };

            setMenuItems(prevItems =>
                prevItems.map(item =>
                    item.id === id ? itemWithImage : item
                )
            );

            alert("Menu item updated successfully!");

        } catch (error) {
            console.error("Error updating menu item:", error);
            alert("Failed to update menu item");
        }
    };


    const deleteMenuItem = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/menu/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete menu item");
            }

            setMenuItems(prevItems =>
                prevItems.filter(item => item.id !== id)
            );

            alert("Menu item deleted successfully!");

        } catch (error) {
            console.error("Error deleting menu item:", error);
            alert("Failed to delete menu item");
        }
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
        setMobileMenuOpen
    };

    return (
        <RestaurantContext.Provider value={value}>
            {children}
        </RestaurantContext.Provider>
    );
};
