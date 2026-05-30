"use client"

import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { Moon, Sun, ShieldAlert, Menu, X, LayoutDashboard, LogOut, Bot } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Check auth state on mount and whenever localStorage changes
        const checkAuth = () => {
            setIsLoggedIn(!!localStorage.getItem('token'));
        };
        checkAuth();
        window.addEventListener('storage', checkAuth);
        return () => window.removeEventListener('storage', checkAuth);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        window.location.href = '/';
    };

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/" className="flex items-center gap-2">
                        <ShieldAlert className="h-8 w-8 text-blue-600" />
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            ScamGuard
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="/#features" className="text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors">Features</a>
                        <a href="/#features" className="text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors">How it Works</a>
                        <Link href="/reports" className="text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors">Community</Link>
                        <Link href="/chatbot" className="text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors flex items-center gap-1"><Bot className="h-4 w-4" />AI Chat</Link>
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-[var(--border)] transition-colors">
                            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </button>

                        {isLoggedIn ? (
                            <>
                                <Link href="/dashboard" className="px-5 py-2 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 flex items-center gap-2">
                                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                                </Link>
                                <button onClick={handleLogout} className="px-5 py-2 rounded-xl font-medium border border-[var(--border)] hover:bg-[var(--border)] transition-all flex items-center gap-2 text-[var(--secondary)]">
                                    <LogOut className="h-4 w-4" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="px-5 py-2 rounded-xl font-medium border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                                    Login
                                </Link>
                                <Link href="/register" className="px-5 py-2 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        <button onClick={toggleTheme} className="p-2">
                            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </button>
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-[var(--background)] border-b border-[var(--border)] px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
                    <a href="/#features" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Features</a>
                    <a href="/#features" className="text-lg font-medium" onClick={() => setIsOpen(false)}>How it Works</a>
                    <Link href="/reports" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Community</Link>
                    <Link href="/chatbot" className="text-lg font-medium flex items-center gap-2" onClick={() => setIsOpen(false)}><Bot className="h-5 w-5" />AI Chat</Link>
                    <hr className="border-[var(--border)]" />
                    {isLoggedIn ? (
                        <>
                            <Link href="/dashboard" className="w-full py-3 text-center rounded-xl bg-blue-600 text-white" onClick={() => setIsOpen(false)}>Dashboard</Link>
                            <button onClick={handleLogout} className="w-full py-3 text-center rounded-xl border border-[var(--border)]">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="w-full py-3 text-center rounded-xl border border-blue-600 text-blue-600" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link href="/register" className="w-full py-3 text-center rounded-xl bg-blue-600 text-white" onClick={() => setIsOpen(false)}>Get Started</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}
