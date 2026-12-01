import React, { useState } from 'react';

function ResetPassword({ token, onDone }) {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('Use at least 6 characters.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Those passwords don’t match.');
            return;
        }

        setSending(true);

        try {
            const response = await fetch('http://localhost:8080/api/admin/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.message || 'Could not change the password.');
            }

            sessionStorage.setItem('adminNotice', data.message || 'Password updated. Sign in with the new one.');
            onDone();
        } catch (resetError) {
            setError(resetError.message === 'Failed to fetch'
                ? 'The server is not running.'
                : resetError.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="admin-login">
            <form className="login-box" onSubmit={handleSubmit}>
                <p className="eyebrow">Staff</p>
                <h1>New password</h1>
                <p className="form-intro">Choose a new password for the admin account.</p>
                <label htmlFor="newPassword">New password</label>
                <input
                    id="newPassword"
                    type="password"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
                <label htmlFor="confirmPassword">Confirm password</label>
                <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Repeat the password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                />
                {error && <p className="form-banner error" role="alert">{error}</p>}
                <button type="submit" disabled={sending}>
                    {sending ? 'Saving…' : 'Change password'}
                </button>
                <button type="button" className="text-link" onClick={onDone}>
                    Back to login
                </button>
            </form>
        </div>
    );
}

export default ResetPassword;
