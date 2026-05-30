"use client"

import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, FileText, Link as LinkIcon, Image, RefreshCw } from 'lucide-react';

function getRiskLabel(score: number) {
    if (score > 60) return { label: 'High Risk', color: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400', icon: <AlertTriangle className="h-4 w-4" /> };
    if (score > 30) return { label: 'Medium Risk', color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', icon: <AlertTriangle className="h-4 w-4" /> };
    return { label: 'Low Risk', color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400', icon: <CheckCircle className="h-4 w-4" /> };
}

function getTypeIcon(type: string) {
    if (type === 'url') return <LinkIcon className="h-4 w-4" />;
    if (type === 'pdf' || type === 'document') return <FileText className="h-4 w-4" />;
    if (type === 'screenshot') return <Image className="h-4 w-4" />;
    return <FileText className="h-4 w-4" />;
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

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
    });
}

export default function ScanHistory() {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchHistory = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('http://localhost:8000/api/v1/stats/history?limit=50');
            if (!res.ok) throw new Error('Failed to fetch history');
            const data = await res.json();
            setHistory(data);
        } catch (err: any) {
            setError(err.message || 'Could not load scan history.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    if (loading) return (
        <div className="max-w-4xl mx-auto py-12 px-4 text-center">
            <div className="inline-block h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-[var(--secondary)]">Loading scan history...</p>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Scan History</h1>
                    <p className="text-[var(--secondary)] mt-1">All previous scans and their results</p>
                </div>
                <button
                    onClick={fetchHistory}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border)] hover:bg-[var(--border)] transition-all text-sm font-medium"
                >
                    <RefreshCw className="h-4 w-4" />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-600 rounded-xl text-sm font-medium dark:bg-red-900/20 dark:text-red-400">
                    {error}
                </div>
            )}

            {history.length === 0 && !error ? (
                <div className="card flex flex-col items-center justify-center py-20 text-center text-[var(--secondary)]">
                    <Shield className="h-16 w-16 mb-4 opacity-20" />
                    <h3 className="text-xl font-bold mb-2">No Scans Yet</h3>
                    <p className="text-sm mb-6">You haven't scanned anything yet. Run your first scan to get started.</p>
                    <a href="/dashboard" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
                        Start Scanning →
                    </a>
                </div>
            ) : (
                <div className="card p-0 overflow-hidden">
                    <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
                        <span className="font-bold">{history.length} total scan{history.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="divide-y divide-[var(--border)]">
                        {history.map((item: any) => {
                            const risk = getRiskLabel(item.risk_score);
                            return (
                                <div key={item.id} className="px-6 py-4 flex items-center justify-between hover:bg-[var(--border)]/30 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600">
                                            {getTypeIcon(item.input_type)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold capitalize text-sm">{item.input_type} Scan</h4>
                                            <p className="text-xs text-[var(--secondary)]">
                                                {formatDate(item.created_at)} · {timeAgo(item.created_at)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right hidden sm:block">
                                            <p className="text-sm font-bold text-[var(--foreground)]">{item.risk_score.toFixed(1)}<span className="text-xs font-normal text-[var(--secondary)]">/100</span></p>
                                            <p className="text-xs text-[var(--secondary)]">Risk Score</p>
                                        </div>
                                        <span className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-bold ${risk.color}`}>
                                            {risk.icon}
                                            {risk.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
