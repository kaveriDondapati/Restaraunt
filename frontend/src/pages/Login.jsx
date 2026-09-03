import React, { useState, useContext } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';

function Login() {
    const { setIsAdminLoggedIn, adminPassword } = useContext(RestaurantContext);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === adminPassword) {
            setIsAdminLoggedIn(true);
            setPassword('');
            setError('');
        } else {
            setError('Invalid password');
            setPassword('');
        }
    };

    return (
        <div className="admin-login">
            <div className="login-box">
                <h1>Admin Login</h1>
                <form onSubmit={handleLogin}>
                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    {error && <p style={{ color: '#DC2626', fontSize: '0.85rem', fontWeight: 'bold' }}>{error}</p>}
                    <button type="submit">Login</button>
                    <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#999', marginTop: '1rem' }}>
                        Default password: admin123
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
