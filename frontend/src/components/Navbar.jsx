// src/components/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Link2, LogOut, Menu, X, LayoutDashboard, List, User, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') || 'light';
        }
        return 'light';
    });
    const location = useLocation();

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="container flex justify-between items-center h-16">
                {/* Logo */}
                <Link to="/" className="nav-brand">
                    <div className="p-1.5 rounded-lg text-white flex items-center justify-center" style={{backgroundColor: 'var(--primary)'}}>
                        <Link2 className="w-5 h-5" />
                    </div>
                    <span style={{fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)'}}>ShortLink</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="btn btn-icon-only btn-secondary"
                        title="Toggle Theme"
                    >
                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>

                    {user ? (
                        <>
                            <div className="flex items-center gap-2">
                                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                                    Dashboard
                                </Link>
                                <Link to="/my-urls" className={`nav-link ${isActive('/my-urls') ? 'active' : ''}`}>
                                    My URLs
                                </Link>
                            </div>
                            
                            <div style={{height: '24px', width: '1px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem'}}></div>
                            
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <div className="p-1 rounded-full bg-slate-100 dark:bg-slate-800"><User className="w-4 h-4" /></div>
                                    <span>{user.username}</span>
                                </div>
                                <button 
                                    onClick={logout} 
                                    className="btn btn-icon-only"
                                    title="Logout"
                                    style={{color: 'var(--text-secondary)'}}
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="nav-link">Log in</Link>
                            <Link to="/register" className="btn btn-primary">Sign up</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden btn btn-icon-only btn-secondary"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute w-full shadow-lg p-4 animate-fade-in" style={{backgroundColor: 'var(--bg-card)', top: '64px', borderBottom: '1px solid var(--border-color)'}}>
                    {user ? (
                        <>
                            <div className="flex items-center gap-3 px-2 pb-4" style={{borderBottom: '1px solid var(--border-color)'}}>
                                <div>
                                    <p className="font-semibold">{user.username}</p>
                                    <p className="text-xs" style={{color: 'var(--text-secondary)'}}>Logged in</p>
                                </div>
                            </div>
                            <nav className="flex flex-col gap-2 mt-4">
                                <Link onClick={() => setIsMobileMenuOpen(false)} to="/dashboard" className="nav-link flex items-center gap-2">
                                    <LayoutDashboard className="w-5 h-5" /> Dashboard
                                </Link>
                                <Link onClick={() => setIsMobileMenuOpen(false)} to="/my-urls" className="nav-link flex items-center gap-2">
                                    <List className="w-5 h-5" /> My URLs
                                </Link>
                            </nav>
                            <div className="pt-4 mt-2" style={{borderTop: '1px solid var(--border-color)'}}>
                                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full btn btn-secondary flex gap-2" style={{color: 'var(--danger)', borderColor: 'var(--danger)'}}>
                                    <LogOut className="w-5 h-5" /> Sign Out
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col gap-3 pt-2">
                            <Link onClick={() => setIsMobileMenuOpen(false)} to="/login" className="btn btn-secondary w-full">Log in</Link>
                            <Link onClick={() => setIsMobileMenuOpen(false)} to="/register" className="btn btn-primary w-full">Create account</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
