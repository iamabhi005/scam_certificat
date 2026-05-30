import { ShieldAlert, Globe, ExternalLink, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-[var(--border)] bg-[var(--background)] py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <ShieldAlert className="h-6 w-6 text-blue-600" />
                            <span className="text-lg font-bold">ScamGuard</span>
                        </div>
                        <p className="text-[var(--secondary)] text-sm leading-relaxed">
                            Empowering students and job seekers with AI-driven fraud detection to stay safe in the internship market.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-[var(--secondary)]">
                            <li><a href="#" className="hover:text-blue-600">Scan Tool</a></li>
                            <li><a href="#" className="hover:text-blue-600">Company Search</a></li>
                            <li><a href="#" className="hover:text-blue-600">Scam Reports</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-[var(--secondary)]">
                            <li><a href="#" className="hover:text-blue-600">Scam Safety Guide</a></li>
                            <li><a href="#" className="hover:text-blue-600">API Documentation</a></li>
                            <li><a href="#" className="hover:text-blue-600">Community Forum</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-full bg-[var(--border)] hover:text-blue-600 transition-colors"><Globe className="h-5 w-5" /></a>
                            <a href="#" className="p-2 rounded-full bg-[var(--border)] hover:text-blue-600 transition-colors"><ExternalLink className="h-5 w-5" /></a>
                            <a href="#" className="p-2 rounded-full bg-[var(--border)] hover:text-blue-600 transition-colors"><Mail className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-[var(--border)] text-center text-sm text-[var(--secondary)]">
                    © {new Date().getFullYear()} ScamGuard. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
