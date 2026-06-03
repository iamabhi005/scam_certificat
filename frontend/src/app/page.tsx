import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, ShieldCheck, Zap, Globe, MessageSquare, FileCheck } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Protecting 10k+ Students Worldwide
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Stop Fake Internships <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Before They Start.
            </span>
          </h1>
          <p className="text-xl text-[var(--secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
            ScamGuard uses advanced AI, ML, and OCR to detect fraudulent job offers and hiring scams in seconds. Don't be a victim, stay protected.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/register" className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2">
              Start Scanning Now <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#features" className="px-8 py-4 bg-[var(--card)] border border-[var(--border)] rounded-2xl font-bold text-lg hover:bg-[var(--border)] transition-all flex items-center justify-center gap-2">
              How it works
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
          <div className="text-center">
            <h3 className="text-4xl font-bold mb-2">99%</h3>
            <p className="opacity-80">Accuracy Rate</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold mb-2">50k+</h3>
            <p className="opacity-80">Scams Detected</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold mb-2">2sec</h3>
            <p className="opacity-80">Analysis Speed</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-bold mb-2">Free</h3>
            <p className="opacity-80">For Students</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Enterprise-grade Detection</h2>
            <p className="text-[var(--secondary)] max-w-xl mx-auto">Powerful tools designed to uncover even the most sophisticated recruitment schemes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/dashboard" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 mb-6 transition-transform group-hover:scale-110">
                <FileCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">PDF Analysis</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                Upload offer letters. We extract text and analyze headers, signatures, and fine print for red flags.
              </p>
            </Link>

            <Link href="/dashboard" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 mb-6 transition-transform group-hover:scale-110">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">ML Classification</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                Our scikit-learn model identifies patterns common in thousands of verified scam job descriptions.
              </p>
            </Link>

            <Link href="/dashboard" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600 mb-6 transition-transform group-hover:scale-110">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant OCR</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                Take a screenshot of a WhatsApp or Telegram job offer. We'll read the text and give you a verdict.
              </p>
            </Link>

            <Link href="/dashboard" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 mb-6 transition-transform group-hover:scale-110">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Domain Verification</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                We compare HR emails against verified company domains to detect spoofing and impersonation.
              </p>
            </Link>

            <Link href="/chatbot" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-rose-100 dark:bg-rose-900/30 rounded-xl flex items-center justify-center text-rose-600 mb-6 transition-transform group-hover:scale-110">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Explanation</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                Get a detailed breakdown from Google Gemini explaining exactly why a message is suspicious.
              </p>
            </Link>

            <Link href="/reports" className="card group hover:border-blue-500/50 block">
              <div className="h-12 w-12 bg-sky-100 dark:bg-sky-900/30 rounded-xl flex items-center justify-center text-sky-600 mb-6 transition-transform group-hover:scale-110">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Search Database</h3>
              <p className="text-[var(--secondary)] leading-relaxed">
                Access a community-driven database of known scam companies and suspicious recruiting patterns.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
