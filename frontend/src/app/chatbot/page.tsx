"use client"

import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Send, Bot, User, Sparkles, MessageCircle, ShieldAlert, HelpCircle, AlertTriangle, Paperclip, X } from 'lucide-react';

interface Message {
    id: number;
    role: 'user' | 'bot';
    content: string;
    timestamp: Date;
    hasAttachment?: boolean;
}

const QUICK_QUESTIONS = [
    { icon: <ShieldAlert className="h-4 w-4" />, text: "How to spot a fake internship?" },
    { icon: <AlertTriangle className="h-4 w-4" />, text: "Is paying a registration fee normal?" },
    { icon: <HelpCircle className="h-4 w-4" />, text: "How to verify if a company is real?" },
    { icon: <MessageCircle className="h-4 w-4" />, text: "Red flags in WhatsApp job offers?" },
];

const WELCOME_MESSAGE: Message = {
    id: 0,
    role: 'bot',
    content:
        "👋 Hi! I'm **ScamGuard AI**, your personal scam detection assistant.\n\n" +
        "I can help you with:\n" +
        "- 🔍 Identifying fake internship & job offers\n" +
        "- 🚩 Spotting recruitment red flags\n" +
        "- ✅ Verifying company legitimacy\n" +
        "- 🛡️ Career safety tips\n\n" +
        "Ask me anything about scam detection and internship safety or **attach a file** (PDF/Image) for me to analyze!",
    timestamp: new Date(),
};

export default function ChatbotPage() {
    const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
    const [input, setInput] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const sendMessage = async (text?: string) => {
        const messageText = (text || input).trim();
        if ((!messageText && !selectedFile) || isLoading) return;

        const userMsg: Message = {
            id: Date.now(),
            role: 'user',
            content: messageText || "Uploaded a file for analysis.",
            timestamp: new Date(),
            hasAttachment: !!selectedFile
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        const fileToSend = selectedFile;
        setSelectedFile(null);
        setIsLoading(true);

        try {
            const formData = new FormData();
            if (messageText) {
                formData.append('message', messageText);
            }
            if (fileToSend) {
                formData.append('file', fileToSend);
            }

            const res = await fetch('http://localhost:8000/api/v1/chat/', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();

            let replyContent = "Sorry, I couldn't process that. Please try again.";
            if (res.ok && data.reply) {
                replyContent = data.reply;
            } else if (!res.ok && data.detail) {
                replyContent = `⚠️ **Error:** ${Array.isArray(data.detail) ? data.detail[0].msg : data.detail}`;
            }

            const botMsg: Message = {
                id: Date.now() + 1,
                role: 'bot',
                content: replyContent,
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, botMsg]);
        } catch {
            setMessages(prev => [
                ...prev,
                {
                    id: Date.now() + 1,
                    role: 'bot',
                    content: "⚠️ Unable to reach the server. Please make sure the backend is running and try again.",
                    timestamp: new Date(),
                },
            ]);
        } finally {
            setIsLoading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            inputRef.current?.focus();
        }
    };

    const formatContent = (content: string) => {
        // Simple markdown-like rendering
        return content.split('\n').map((line, i) => {
            // Bold
            const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j}>{part.slice(2, -2)}</strong>;
                }
                return part;
            });

            if (line.startsWith('- ') || line.startsWith('• ')) {
                const restText = line.replace(/^[-•]\s*/, '');
                const restParts = restText.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j}>{part.slice(2, -2)}</strong>;
                    }
                    return part;
                });
                return (
                    <div key={i} className="flex gap-2 ml-2">
                        <span className="text-blue-500 shrink-0">•</span>
                        <span>{restParts}</span>
                    </div>
                );
            }
            if (/^\d+\.\s/.test(line)) {
                const num = line.match(/^(\d+)\./)?.[1];
                const rest = line.replace(/^\d+\.\s*/, '');
                const restParts = rest.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j}>{part.slice(2, -2)}</strong>;
                    }
                    return part;
                });
                return (
                    <div key={i} className="flex gap-2 ml-2">
                        <span className="text-blue-500 font-bold shrink-0">{num}.</span>
                        <span>{restParts}</span>
                    </div>
                );
            }
            if (line.trim() === '') return <div key={i} className="h-2" />;
            return <p key={i}>{parts}</p>;
        });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 pt-16">
                <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-4rem)]">
                    {/* Header */}
                    <div className="px-4 py-6 text-center border-b border-[var(--border)]">
                        <div className="inline-flex items-center gap-3 mb-2">
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                                <Bot className="h-6 w-6 text-white" />
                            </div>
                            <div className="text-left">
                                <h1 className="text-xl font-bold">ScamGuard AI Chat</h1>
                                <div className="flex items-center gap-1.5 text-xs text-green-500">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                    </span>
                                    Online — Scam Expert Mode
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scroll-smooth">
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`flex gap-3 chatbot-msg-enter ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                {/* Avatar */}
                                <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.role === 'bot'
                                    ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
                                    : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white'
                                    }`}>
                                    {msg.role === 'bot' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                                </div>

                                {/* Bubble */}
                                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'bot'
                                    ? 'bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]'
                                    : 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                                    }`}>
                                    <div className="space-y-1">{formatContent(msg.content)}</div>
                                    <p className={`text-[10px] mt-2 ${msg.role === 'bot' ? 'text-[var(--secondary)]' : 'text-blue-200'
                                        }`}>
                                        {isMounted ? msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {isLoading && (
                            <div className="flex gap-3 chatbot-msg-enter">
                                <div className="shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                                    <Bot className="h-4 w-4" />
                                </div>
                                <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl px-5 py-4">
                                    <div className="chatbot-typing-dots flex gap-1.5">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick questions (only when few messages) */}
                    {messages.length <= 1 && (
                        <div className="px-4 pb-3">
                            <p className="text-xs text-[var(--secondary)] mb-2 flex items-center gap-1">
                                <Sparkles className="h-3 w-3" /> Suggested questions
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {QUICK_QUESTIONS.map((q, i) => (
                                    <button
                                        key={i}
                                        onClick={() => sendMessage(q.text)}
                                        className="flex items-center gap-2 px-3 py-2 text-xs rounded-full border border-[var(--border)] bg-[var(--card)] hover:border-blue-500 hover:text-blue-600 transition-all hover:shadow-md"
                                    >
                                        {q.icon}
                                        {q.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input bar */}
                    <div className="border-t border-[var(--border)] p-4">
                        {selectedFile && (
                            <div className="max-w-3xl mx-auto mb-2 flex items-center justify-between bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-4 py-2 rounded-xl text-xs font-medium">
                                <span className="flex items-center gap-2 truncate">
                                    <Paperclip className="h-4 w-4 shrink-0" />
                                    <span className="truncate">{selectedFile.name}</span>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedFile(null);
                                        if (fileInputRef.current) fileInputRef.current.value = '';
                                    }}
                                    className="p-1 hover:bg-blue-200 dark:hover:bg-blue-800/50 rounded-full transition-colors ml-2"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        )}
                        <form
                            onSubmit={e => { e.preventDefault(); sendMessage(); }}
                            className="flex gap-2 items-center max-w-3xl mx-auto"
                        >
                            <div className="flex-1 flex bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-4 text-[var(--secondary)] hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center shrink-0"
                                    title="Attach PDF or Image"
                                >
                                    <Paperclip className="h-5 w-5" />
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    accept=".pdf,.png,.jpg,.jpeg"
                                />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="Ask about scams, internships, or attach a file..."
                                    disabled={isLoading}
                                    className="flex-1 py-3 px-2 bg-transparent text-sm focus:outline-none disabled:opacity-50 placeholder:text-[var(--secondary)]"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={(!input.trim() && !selectedFile) || isLoading}
                                className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/25 transition-all disabled:opacity-40 disabled:hover:shadow-none active:scale-95 shrink-0"
                            >
                                <Send className="h-5 w-5" />
                            </button>
                        </form>
                        <p className="text-center text-[10px] text-[var(--secondary)] mt-2">
                            ScamGuard AI is focused on scam detection & internship safety only
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
