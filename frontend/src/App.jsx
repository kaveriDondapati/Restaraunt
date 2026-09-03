import React, { useContext } from 'react';
import { RestaurantContext, RestaurantProvider } from './context/RestaurantContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Admin from './pages/Admin';
import './App.css';
import Reservation1 from "./pages/Reservation1.jsx";

function AppContent() {
  const { currentPage } = useContext(RestaurantContext);

  return (
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
            {currentPage === "home" && <Home />}

            {currentPage === "reservation" && <Reservation1 />}

            {currentPage === "menu" && <Menu />}

            {currentPage === "admin" && <Admin />}
        </main>
        <Footer />
      </div>
  );
}

function App() {
  return (
      <RestaurantProvider>
        <AppContent />
      </RestaurantProvider>
  );
}

export default App;

