"use client"

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Dashboard from '@/components/dashboard/Dashboard';
import ScanTool from '@/components/scan/ScanTool';
import ScanHistory from '@/components/dashboard/ScanHistory';
import { useState } from 'react';
import { LayoutDashboard, ShieldAlert, Plus, History } from 'lucide-react';

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState<'overview' | 'scan' | 'history'>('overview');

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="pt-24 pb-12 flex">
                {/* Sidebar */}
                <aside className="hidden lg:flex flex-col w-64 border-r border-[var(--border)] h-[calc(100vh-6rem)] sticky top-24 px-4 py-8">
                    <div className="space-y-2">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-[var(--border)] text-[var(--secondary)]'
                                }`}
                        >
                            <LayoutDashboard className="h-5 w-5" />
                            <span className="font-medium">Overview</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('scan')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'scan' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-[var(--border)] text-[var(--secondary)]'
                                }`}
                        >
                            <Plus className="h-5 w-5" />
                            <span className="font-medium">New Scan</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('history')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'history' ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-[var(--border)] text-[var(--secondary)]'
                                }`}
                        >
                            <History className="h-5 w-5" />
                            <span className="font-medium">Scan History</span>
                        </button>
                    </div>

                    <div className="mt-auto p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                        <ShieldAlert className="h-8 w-8 text-blue-600 mb-2" />
                        <h4 className="text-sm font-bold mb-1">Premium Protection</h4>
                        <p className="text-xs text-[var(--secondary)] mb-3">Get advanced real-time monitoring of your HR emails.</p>
                        <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-xs font-bold">Upgrade Now</button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden">
                    {activeTab === 'overview' ? <Dashboard /> : activeTab === 'scan' ? <ScanTool /> : <ScanHistory />}
                </main>
            </div>

            <Footer />
        </div>
    );
}
