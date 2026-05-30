"use client"

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, AlertTriangle, CheckCircle, Users } from 'lucide-react';
import Link from 'next/link';

const mockWeeklyData = [
    { name: 'Mon', scams: 12, safe: 45 },
    { name: 'Tue', scams: 19, safe: 38 },
    { name: 'Wed', scams: 15, safe: 52 },
    { name: 'Thu', scams: 22, safe: 48 },
    { name: 'Fri', scams: 30, safe: 35 },
    { name: 'Sat', scams: 10, safe: 20 },
    { name: 'Sun', scams: 8, safe: 15 },
];

function getRiskLabel(score: number) {
    if (score > 60) return { label: 'High', color: 'bg-red-100 text-red-600' };
    if (score > 30) return { label: 'Medium', color: 'bg-amber-100 text-amber-600' };
    return { label: 'Low', color: 'bg-green-100 text-green-600' };
}

function timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hour${hrs > 1 ? 's' : ''} ago`;
    const days = Math.floor(hrs / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
}

export default function Dashboard() {
    const [stats, setStats] = useState<any>({
        total_scans: 0,
        scams_found: 0,
        genuine_found: 0,
        total_reports: 0,
    });
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, historyRes] = await Promise.all([
                    fetch('http://localhost:8000/api/v1/stats/'),
                    fetch('http://localhost:8000/api/v1/stats/history'),
                ]);
                const statsData = await statsRes.json();
                setStats(statsData);

                if (historyRes.ok) {
                    const historyData = await historyRes.json();
                    setHistory(historyData);
                }
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return (
        <div className="p-12 text-center">
            <div className="inline-block h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-[var(--secondary)]">Loading dashboard...</p>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold mb-8">Security Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="card flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600">
                        <Shield className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--secondary)]">Total Scans</p>
                        <h3 className="text-2xl font-bold">{stats.total_scans}</h3>
                    </div>
                </div>
                <div className="card flex items-center gap-4">
                    <div className="h-12 w-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center text-red-600">
                        <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--secondary)]">Scams Found</p>
                        <h3 className="text-2xl font-bold">{stats.scams_found}</h3>
                    </div>
                </div>
                <div className="card flex items-center gap-4">
                    <div className="h-12 w-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
                        <CheckCircle className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--secondary)]">Genuine Offers</p>
                        <h3 className="text-2xl font-bold">{stats.genuine_found}</h3>
                    </div>
                </div>
                <div className="card flex items-center gap-4">
                    <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600">
                        <Users className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm text-[var(--secondary)]">Reports Made</p>
                        <h3 className="text-2xl font-bold">{stats.total_reports}</h3>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <div className="card">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold">Weekly Activity</h3>
                        <div className="flex gap-4 text-xs">
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-600 rounded" />Safe</span>
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded" />Scams</span>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockWeeklyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#8884d8" opacity={0.1} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                                <YAxis axisLine={false} tickLine={false} fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
                                <Bar dataKey="safe" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="scams" fill="#ef4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold mb-6">Recent Scan History</h3>
                    {history.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-48 text-center text-[var(--secondary)]">
                            <Shield className="h-12 w-12 mb-3 opacity-30" />
                            <p className="text-sm">No scans yet.</p>
                            <Link href="/dashboard" className="mt-3 text-sm text-blue-600 hover:underline">Run your first scan →</Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {history.slice(0, 5).map((item: any) => {
                                const risk = getRiskLabel(item.risk_score);
                                return (
                                    <div key={item.id} className="flex justify-between items-center pb-4 border-b border-[var(--border)] last:border-0 last:pb-0">
                                        <div>
                                            <h4 className="text-sm font-bold capitalize">{item.input_type} Scan</h4>
                                            <p className="text-xs text-[var(--secondary)]">{timeAgo(item.created_at)}</p>
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${risk.color}`}>
                                            {risk.label} Risk
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
