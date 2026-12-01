import React, { useContext, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { RestaurantContext } from '../context/RestaurantContext';

function Navbar() {
    const {
        currentPage,
        setCurrentPage,
        activeSection,
        setActiveSection,
        isAdminLoggedIn,
        mobileMenuOpen,
        setMobileMenuOpen
    } = useContext(RestaurantContext);

    const menuItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'menu', label: 'Menu' },
        { id: 'chefs', label: 'Chefs' },
        { id: 'reservation', label: 'Reserve' },
        { id: 'contact', label: 'Contact' },
    ];

    useEffect(() => {
        if (currentPage !== "home") {
            return undefined;
        }

        const sectionIds = menuItems.map((item) => item.id);
        let frame = 0;

        const handleScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const marker = 120;
                let currentSection = "home";

                sectionIds.forEach((id) => {
                    const section = document.getElementById(id);
                    if (section && section.getBoundingClientRect().top <= marker) {
                        currentSection = id;
                    }
                });

                setActiveSection((prev) => (prev === currentSection ? prev : currentSection));
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [currentPage, setActiveSection]);

    const handleNavClick = (page) => {
        if (page === "admin") {
            setCurrentPage("admin");
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        if (currentPage === "home") {
            document.getElementById(page)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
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
        <nav className="navbar">
            <div className="navbar-inner">
                <button className="logo" onClick={() => handleNavClick('home')}>
                    <span className="logo-mark" aria-hidden="true" />
                    Cuisine
                </button>

                <div className="nav-links">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={activeSection === item.id && currentPage === 'home' ? 'active' : ''}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        className={`nav-admin ${currentPage === 'admin' ? 'active' : ''}`}
                        onClick={() => handleNavClick('admin')}
                    >
                        {isAdminLoggedIn ? 'Dashboard' : 'Admin'}
                    </button>
                </div>

                <button
                    className="nav-toggle"
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={22} /> : <MenuIcon size={22} />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="mobile-menu">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={activeSection === item.id ? 'active' : ''}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button onClick={() => handleNavClick('admin')}>
                        {isAdminLoggedIn ? 'Dashboard' : 'Admin'}
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
