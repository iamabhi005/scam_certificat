"use client"

import { useState } from 'react';
import { ShieldAlert, Mail, Lock, ArrowRight, User, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8000/api/v1/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                    full_name: fullName,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                let errMsg = 'Registration failed';
                if (typeof errorData.detail === 'string') {
                    errMsg = errorData.detail;
                } else if (Array.isArray(errorData.detail) && errorData.detail.length > 0) {
                    errMsg = errorData.detail[0].msg || 'Validation error';
                }
                throw new Error(errMsg);
            }

            setSuccess(true);
            setTimeout(() => {
                window.location.href = '/login';
            }, 2000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.location.href = '/'}>
                        <ShieldAlert className="h-10 w-10 text-blue-600" />
                        <span className="text-3xl font-extrabold tracking-tight">ScamGuard</span>
                    </div>
                    <h2 className="text-2xl font-bold">Join the Community</h2>
                    <p className="text-[var(--secondary)]">Protect yourself and others from fraud</p>
                </div>

                <div className="card shadow-xl border-t-4 border-t-blue-600">
                    {error && (
                        <div className="mb-6 p-4 bg-red-100 text-red-600 rounded-xl text-sm font-medium">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="mb-6 p-4 bg-green-100 text-green-600 rounded-xl text-sm font-medium">
                            Registration successful! Redirecting to login...
                        </div>
                    )}
                    <form className="space-y-4" onSubmit={handleRegister}>
                        <div className="space-y-1">
                            <label className="text-sm font-medium">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--secondary)]" />
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--secondary)]" />
                                <input
                                    type="email"
                                    placeholder="name@company.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-sm font-medium">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--secondary)]" />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--secondary)] hover:text-[var(--foreground)]"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-2 py-2">
                            <input type="checkbox" className="mt-1 accent-blue-600" required />
                            <p className="text-xs text-[var(--secondary)] leading-relaxed">
                                By creating an account, you agree to our <a href="#" className="text-blue-600 underline">Terms of Service</a> and <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
                            </p>
                        </div>

                        <button
                            disabled={isLoading || success}
                            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 group disabled:bg-blue-400"
                        >
                            {isLoading ? 'Creating Account...' : (
                                <>
                                    Create Account <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[var(--border)] text-center text-sm">
                        <span className="text-[var(--secondary)]">Already have an account? </span>
                        <a href="/login" className="text-blue-600 font-bold hover:underline">Login</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
