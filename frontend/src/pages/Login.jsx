import React, { useContext, useEffect, useState } from 'react';
import { RestaurantContext } from '../context/RestaurantContext';
import { Eye, EyeOff } from 'lucide-react';

const API = 'http://localhost:8080/api/admin';

async function readMessage(response, fallback) {
    const data = await response.json().catch(() => ({}));
    return data.message || fallback;
}

function Login() {
    const { setIsAdminLoggedIn } = useContext(RestaurantContext);
    const [mode, setMode] = useState('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [sending, setSending] = useState(false);


    useEffect(() => {
        const saved = sessionStorage.getItem('adminNotice');
        if (saved) {
            setNotice(saved);
            sessionStorage.removeItem('adminNotice');
        }
    }, []);

    const handleLogin = async (event) => {
        event.preventDefault();
        setError('');
        setNotice('');
        setSending(true);

        try {
            const response = await fetch(`${API}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                throw new Error(await readMessage(response, 'Email or password is wrong.'));
            }

            setIsAdminLoggedIn(true);
            setPassword('');
        } catch (loginError) {
            setError(loginError.message === 'Failed to fetch'
                ? 'The server is not running.'
                : loginError.message);
            setPassword('');
        } finally {
            setSending(false);
        }
    };

    const handleForgot = async (event) => {
        event.preventDefault();
        setError('');
        setNotice('');
        setSending(true);

        try {
            const response = await fetch(`${API}/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const message = await readMessage(response, 'Could not send the reset email.');
            if (!response.ok) {
                throw new Error(message);
            }

            setNotice(message);
            setMode('login');
        } catch (forgotError) {
            setError(forgotError.message === 'Failed to fetch'
                ? 'The server is not running.'
                : forgotError.message);
        } finally {
            setSending(false);
        }
    };

    if (mode === 'forgot') {
        return (
            <div className="admin-login">
                <form className="login-box" onSubmit={handleForgot}>
                    <p className="eyebrow">Staff</p>
                    <h1>Forgot password</h1>
                    <p className="form-intro">
                        Enter the email that should receive the reset link. You’ll choose the new password from that email.
                    </p>
                    <label htmlFor="resetEmail">Email</label>
                    <input
                        id="resetEmail"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(event) => { setEmail(event.target.value); setError(''); }}
                        required
                    />
                    {error && <p className="form-banner error" role="alert">{error}</p>}
                    <button type="submit" disabled={sending}>
                        {sending ? 'Sending…' : 'Send reset link'}
                    </button>
                    <button
                        type="button"
                        className="text-link"
                        onClick={() => { setMode('login'); setError(''); }}
                    >
                        Back to login
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="admin-login">
            <form className="login-box" onSubmit={handleLogin}>
                <p className="eyebrow">Staff</p>
                <h1>Admin login</h1>
                <p className="form-intro">The dashboard is for the kitchen and the floor.</p>
                <label htmlFor="adminEmail">Email</label>
                <input
                    id="adminEmail"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="adminPassword">Password</label>

                <div className="password-wrapper">
                    <input
                        id="adminPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                {notice && <p className="form-banner success" role="status">{notice}</p>}
                {error && <p className="form-banner error" role="alert">{error}</p>}
                <button type="submit" disabled={sending}>
                    {sending ? 'Signing in…' : 'Enter dashboard'}
                </button>
                <button
                    type="button"
                    className="text-link"
                    onClick={() => { setMode('forgot'); setError(''); setNotice(''); }}
                >
                    Forgot password?
                </button>
            </form>
        </div>
    );
}

export default Login;
