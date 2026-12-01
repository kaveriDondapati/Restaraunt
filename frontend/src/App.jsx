import React, { useContext, useState } from 'react';
import { RestaurantContext, RestaurantProvider } from './context/RestaurantContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Admin from './pages/Admin';
import ResetPassword from './pages/ResetPassword';
import './App.css';
import Reservation1 from "./pages/Reservation1.jsx";

function AppContent() {
  const { currentPage, setCurrentPage } = useContext(RestaurantContext);
  const [resetToken, setResetToken] = useState(
      () => new URLSearchParams(window.location.search).get('reset')
  );

  const leaveReset = () => {
      window.history.replaceState({}, '', window.location.pathname);
      setResetToken(null);
      setCurrentPage('admin');
  };

  return (
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
            {resetToken ? (
                <ResetPassword token={resetToken} onDone={leaveReset} />
            ) : (
                <>
                    {currentPage === "home" && <Home />}
                    {currentPage === "reservation" && <Reservation1 />}
                    {currentPage === "menu" && <Menu />}
                    {currentPage === "admin" && <Admin />}
                </>
            )}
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

