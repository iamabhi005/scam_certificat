"use client"

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Search, AlertTriangle, Flag, Filter, ArrowUpRight, X } from 'lucide-react';

interface ReportCreateForm {
    company_name: string;
    company_website: string;
    report_type: string;
    title: string;
    description: string;
}

export default function CommunityReports() {
    const [searchTerm, setSearchTerm] = useState('');
    const [reports, setReports] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [form, setForm] = useState<ReportCreateForm>({
        company_name: '',
        company_website: '',
        report_type: 'fake_offer',
        title: '',
        description: '',
    });

    const fetchReports = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/v1/reports/');
            const data = await response.json();
            setReports(data);
        } catch (err) {
            console.error("Failed to fetch reports:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const handleSubmitReport = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch('http://localhost:8000/api/v1/reports/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.detail || 'Failed to submit report');
            }
            setSubmitSuccess(true);
            setForm({ company_name: '', company_website: '', report_type: 'fake_offer', title: '', description: '' });
            await fetchReports();
            setTimeout(() => {
                setShowModal(false);
                setSubmitSuccess(false);
            }, 2000);
        } catch (err: any) {
            alert(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    // Fix: use correct field names from API (company_name and report_type)
    const filteredReports = reports.filter(r =>
        r.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.report_type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const REPORT_TYPE_LABELS: Record<string, string> = {
        fake_offer: 'Fake Offer',
        scam_email: 'Scam Email',
        fraudulent_website: 'Fraudulent Website',
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto pt-32 pb-20 px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Community Scam Reports</h1>
                        <p className="text-[var(--secondary)]">Stay updated on the latest recruitment scams reported by the community.</p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-500/20"
                    >
                        <Flag className="h-5 w-5" /> Report a Scam
                    </button>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--secondary)]" />
                        <input
                            type="text"
                            placeholder="Search by company name, scam type, or title..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] focus:ring-2 focus:ring-blue-500 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="px-6 py-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] font-medium flex items-center gap-2 hover:bg-[var(--border)] transition-colors">
                        <Filter className="h-5 w-5" /> Filter
                    </button>
                </div>

                {/* Reports Grid */}
                {loading ? (
                    <div className="text-center py-20 text-[var(--secondary)]">Loading reports...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredReports.map((report) => (
                            <div key={report.id} className="card group hover:border-red-500/50 transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-red-100 text-red-600">
                                            <AlertTriangle className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold group-hover:text-blue-600 transition-colors">{report.company_name}</h3>
                                            <p className="text-xs text-[var(--secondary)]">
                                                {REPORT_TYPE_LABELS[report.report_type] || report.report_type}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="p-2 rounded-full hover:bg-[var(--border)]"><ArrowUpRight className="h-4 w-4" /></button>
                                </div>
                                <h4 className="font-medium mb-2">{report.title}</h4>
                                <p className="text-sm text-[var(--secondary)] mb-4 line-clamp-3">{report.description}</p>
                                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                                    <span className="text-amber-600">Community report</span>
                                    <span className="text-[var(--secondary)]">
                                        {report.date ? new Date(report.date).toLocaleDateString() : ''}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {filteredReports.length === 0 && (
                            <div className="col-span-full text-center py-20 text-[var(--secondary)]">
                                No reports found{searchTerm ? ' matching your search' : ''}. Be the first to report a scam!
                            </div>
                        )}
                    </div>
                )}
            </div>
            <Footer />

            {/* Report Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-[var(--card)] rounded-2xl shadow-2xl w-full max-w-lg border border-[var(--border)]">
                        <div className="flex justify-between items-center p-6 border-b border-[var(--border)]">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Flag className="h-5 w-5 text-red-500" /> Report a Scam
                            </h2>
                            <button onClick={() => setShowModal(false)} className="p-2 rounded-full hover:bg-[var(--border)]">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmitReport} className="p-6 space-y-4">
                            {submitSuccess && (
                                <div className="p-3 bg-green-100 text-green-700 rounded-xl text-sm font-medium">
                                    ✅ Report submitted successfully! Thank you for helping the community.
                                </div>
                            )}
                            <div>
                                <label className="text-sm font-medium block mb-1">Company Name *</label>
                                <input required value={form.company_name} onChange={e => setForm({ ...form, company_name: e.target.value })}
                                    className="w-full p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="e.g. FakeHire Pvt. Ltd." />
                            </div>
                            <div>
                                <label className="text-sm font-medium block mb-1">Company Website</label>
                                <input value={form.company_website} onChange={e => setForm({ ...form, company_website: e.target.value })}
                                    className="w-full p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="https://..." />
                            </div>
                            <div>
                                <label className="text-sm font-medium block mb-1">Report Type *</label>
                                <select required value={form.report_type} onChange={e => setForm({ ...form, report_type: e.target.value })}
                                    className="w-full p-3 rounded-xl border border-[var(--border)] bg-[var(--card)] focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option value="fake_offer">Fake Job/Internship Offer</option>
                                    <option value="scam_email">Scam Email</option>
                                    <option value="fraudulent_website">Fraudulent Website</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium block mb-1">Title *</label>
                                <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                    className="w-full p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="Brief title of the scam" />
                            </div>
                            <div>
                                <label className="text-sm font-medium block mb-1">Description *</label>
                                <textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                                    rows={4}
                                    className="w-full p-3 rounded-xl border border-[var(--border)] bg-transparent focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                                    placeholder="Describe the scam in detail..." />
                            </div>
                            <button type="submit" disabled={submitting}
                                className="w-full py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 disabled:bg-red-400 transition-all">
                                {submitting ? 'Submitting...' : 'Submit Report'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
