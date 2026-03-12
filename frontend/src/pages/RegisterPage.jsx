import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register(username, email, password);
        if (success) navigate('/login');
    };

    return (
        <div className="auth-container">
            <div className="auth-header">
                <h2 className="auth-title">Create your account</h2>
                <p className="auth-subtitle">Getting started is free</p>
            </div>

            <div className="auth-card-wrapper">
                <div className="auth-card">
                    <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                        <div className="input-group">
                            <label className="input-label">Username</label>
                            <input
                                type="text"
                                required
                                className="input-field"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Email address</label>
                            <input
                                type="email"
                                required
                                className="input-field"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Password</label>
                            <input
                                type="password"
                                required
                                className="input-field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                            Create account
                        </button>
                    </form>

                    <div className="mt-6">
                        <div className="auth-divider">
                            <span>Already joined?</span>
                        </div>

                        <div style={{marginTop: '1.5rem'}}>
                            <Link to="/login" className="btn btn-secondary" style={{width: '100%', justifyContent: 'center'}}>
                                Sign in
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
