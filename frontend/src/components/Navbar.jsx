import React, { useContext, useEffect} from 'react';
import {Menu as MenuIcon, X, Home as HomeIcon, BookOpen, Users, Mail, ChefHat, Table} from 'lucide-react';
import { RestaurantContext } from '../context/RestaurantContext';


function Navbar() {
    const {  currentPage,
        setCurrentPage,
        activeSection,
        setActiveSection,
        isAdminLoggedIn,
        mobileMenuOpen,
        setMobileMenuOpen } = useContext(RestaurantContext);

    const menuItems = [
        { id: 'home', label: 'Home', icon: HomeIcon },
        { id: 'about', label: 'About', icon: ChefHat },
        { id: 'menu', label: 'Menu', icon: BookOpen },
        { id: 'chefs', label: 'Chefs', icon: Users },
        { id: 'reservation', label: 'Reservation', icon: Table },
        { id: 'contact', label: 'Contact', icon: Mail },
    ];
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const handleScroll = () => {
            const scrollPosition = window.scrollY + 150;

            let currentSection = "home";

            sections.forEach((section) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (
                    scrollPosition >= sectionTop &&
                    scrollPosition < sectionTop + sectionHeight
                ) {
                    currentSection = section.id;
                }
            });

            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [setActiveSection]);

    const handleNavClick = (page) => {

        // Admin is separate page
        if (page === "admin") {
            setCurrentPage("admin");
            setMobileMenuOpen(false);
            return;
        }


        // If already on home page, scroll directly
        if (currentPage === "home") {

            document.getElementById(page)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        // If on another page, go home first then scroll
        else {

            setCurrentPage("home");

            setTimeout(() => {
                document.getElementById(page)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 300);

        }


        setMobileMenuOpen(false);
    };

    return (
        <nav className="bg-[#D4A574] text-white sticky top-0 z-50 shadow-md h-[72px]">
            <div className="w-full h-full px-8  flex justify-between items-center">
                <div className="flex items-center gap-3 cursor-pointer text-3xl font-extrabold tracking-wide hover:scale-105 transition-transform duration-300" onClick={() => handleNavClick('home')}>
                    <span className="text-amber-300">🍽️</span> Cuisine
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 items-center gap-8 ">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`relative flex items-center gap-2 px-2 py-2 font-medium transition-all duration-300
${
                                activeSection === item.id
                                    ? 'text-yellow-300 border-b-2 border-yellow-300'
                                    : 'text-white hover:text-yellow-300'
                            }`}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('admin')}
                        className={`px-2 py-2 font-medium transition-all duration-300
${
                            currentPage === 'admin'
                                ? 'text-yellow-300 border-b-2 border-yellow-300'
                                : 'text-white hover:text-yellow-300'
                        }`}
                    >
                        {isAdminLoggedIn ? 'Dashboard' : 'Admin'}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-orange-900 px-6 py-4 space-y-3 shadow-xl rounded-b-2xl">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`block w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${
                                currentPage === item.id ? 'bg-amber-700 font-bold' : 'hover:bg-amber-700'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('admin')}
                        className="block w-full text-left px-4 py-2 rounded bg-amber-700 hover:bg-red-600"
                    >
                        Admin
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
