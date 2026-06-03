"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Link as LinkIcon, FileText, AlertCircle, CheckCircle, ShieldAlert, Zap, Search, Download, Flag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ScanMode = 'text' | 'file' | 'url';

export default function ScanTool() {
    const router = useRouter();
    const [mode, setMode] = useState<ScanMode>('text');
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState<any>(null);

    // Form states
    const [textContent, setTextContent] = useState('');
    const [email, setEmail] = useState('');
    const [website, setWebsite] = useState('');
    const [url, setUrl] = useState('');
    const [file, setFile] = useState<File | null>(null);

    const startScan = async () => {
        setIsScanning(true);
        setResult(null);

        try {
            const formData = new FormData();
            let endpoint = '';

            if (mode === 'text') {
                formData.append('content', textContent);
                formData.append('email', email);
                formData.append('website', website);
                endpoint = '/api/v1/scan/text';
            } else if (mode === 'file') {
                if (!file) throw new Error('Please select a file');
                formData.append('file', file);
                formData.append('email', email);
                formData.append('website', website);
                endpoint = '/api/v1/scan/file';
            } else if (mode === 'url') {
                formData.append('url', url);
                endpoint = '/api/v1/scan/url';
            }

            const response = await fetch(`http://localhost:8000${endpoint}`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                let errMsg = 'Failed to scan';
                if (typeof errorData.detail === 'string') {
                    errMsg = errorData.detail;
                } else if (Array.isArray(errorData.detail) && errorData.detail.length > 0) {
                    errMsg = errorData.detail[0].msg || 'Validation error';
                }
                throw new Error(errMsg);
            }

            const data = await response.json();
            setResult(data);
        } catch (err: any) {
            alert(err.message);
        } finally {
            setIsScanning(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="card mb-8">
                <div className="flex gap-4 p-1 bg-[var(--border)] rounded-2xl mb-8 w-fit">
                    {(['text', 'file', 'url'] as ScanMode[]).map((m) => (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={`px-6 py-2 rounded-xl transition-all ${mode === m
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-[var(--secondary)] hover:text-[var(--foreground)]'
                                }`}
                        >
                            <span className="capitalize">{m}</span>
                        </button>
                    ))}
                </div>

                <div className="min-h-[300px]">
                    {mode === 'text' && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <label className="block text-sm font-medium">Paste Job Description / Message</label>
                            <textarea
                                className="w-full h-48 p-4 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                placeholder="Paste the internship description or suspicious message here..."
                                value={textContent}
                                onChange={(e) => setTextContent(e.target.value)}
                            ></textarea>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="HR Email (optional)"
                                    className="p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input
                                    type="text"
                                    placeholder="Company Website (optional)"
                                    className="p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {mode === 'file' && (
                        <div className="space-y-6">
                            <div className="h-64 border-2 border-dashed border-[var(--border)] rounded-2xl flex flex-col items-center justify-center p-8 bg-[var(--background)] hover:border-blue-500 transition-colors animate-in fade-in duration-300 relative">
                                <input
                                    type="file"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    accept=".pdf,.png,.jpg,.jpeg"
                                />
                                <Upload className="h-12 w-12 text-blue-600 mb-4" />
                                <p className="text-lg font-medium mb-1">
                                    {file ? file.name : 'Upload Offer Letter or Screenshot'}
                                </p>
                                <p className="text-sm text-[var(--secondary)] mb-6 text-center">PDF, PNG, or JPG accepted. Max size 10MB.</p>
                                <button className="px-6 py-2 bg-blue-600 text-white rounded-xl font-medium">
                                    {file ? 'Change File' : 'Browse Files'}
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="HR Email (optional)"
                                    className="p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input
                                    type="text"
                                    placeholder="Company Website (optional)"
                                    className="p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    {mode === 'url' && (
                        <div className="space-y-4 animate-in fade-in duration-300">
                            <label className="block text-sm font-medium">Company Website URL</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="https://company.com"
                                    className="flex-1 p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                                <button
                                    onClick={startScan}
                                    className="p-3 bg-blue-600 text-white rounded-xl"
                                >
                                    <Search className="h-5 w-5" />
                                </button>
                            </div>
                            <p className="text-sm text-[var(--secondary)]">We'll analyze the domain registration and content for scam indicators.</p>
                        </div>
                    )}
                </div>

                <div className="mt-8">
                    <button
                        onClick={startScan}
                        disabled={isScanning}
                        className={`w-full py-4 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${isScanning ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
                            }`}
                    >
                        {isScanning ? (
                            <>
                                <Zap className="h-5 w-5 animate-spin" /> Analyzing Content...
                            </>
                        ) : (
                            <>
                                <ShieldAlert className="h-5 w-5" /> Run Safety Scan
                            </>
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                    >
                        <div className={`card border-l-8 ${result.score > 60 ? 'border-l-red-500' : result.score > 30 ? 'border-l-amber-500' : 'border-l-green-500'}`}>
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold mb-1">Scan Result</h2>
                                    <p className="text-[var(--secondary)]">Scan ID: #SC-1283</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-4xl font-black text-blue-600">{result.score}<span className="text-xl text-[var(--secondary)]">/100</span></div>
                                    <p className={`font-bold mt-1 ${result.score > 60 ? 'text-red-500' : result.score > 30 ? 'text-amber-500' : 'text-green-500'}`}>
                                        {result.category}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <h3 className="font-bold">Summary of Findings</h3>
                                {result.reasons.map((r: string, i: number) => (
                                    <div key={i} className="flex gap-3 text-sm">
                                        <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                                        <p>{r}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                <div className="flex items-center gap-2 mb-2">
                                    <Zap className="h-5 w-5 text-blue-600" />
                                    <span className="font-bold text-blue-600">AI Deep Analysis</span>
                                </div>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                    {result.ai_analysis}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    const text = [
                                        `ScamGuard Scan Report`,
                                        `Score: ${result.score}/100`,
                                        `Category: ${result.category}`,
                                        ``,
                                        `Findings:`,
                                        ...(result.reasons || []).map((r: string) => `• ${r}`),
                                        ``,
                                        `AI Analysis:`,
                                        result.ai_analysis,
                                    ].join('\n');
                                    const blob = new Blob([text], { type: 'text/plain' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `scamguard-report-${Date.now()}.txt`;
                                    a.click();
                                    URL.revokeObjectURL(url);
                                }}
                                className="flex-1 py-3 px-6 bg-[var(--card)] border border-[var(--border)] rounded-xl font-bold hover:bg-[var(--border)] transition-all flex items-center justify-center gap-2"
                            >
                                <Download className="h-4 w-4" /> Download Report
                            </button>
                            <button
                                onClick={() => router.push('/reports')}
                                className="flex-1 py-3 px-6 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                            >
                                <Flag className="h-4 w-4" /> Report this Scam
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
