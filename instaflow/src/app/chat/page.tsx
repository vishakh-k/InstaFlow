"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, FormEvent, ChangeEvent, useRef, useEffect } from "react";
import { Send, ChartPie, WandSparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

interface Message {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    timestamp: Date;
}

interface SuggestionCard {
    icon: string;
    title: string;
    subtitle: string;
}

interface ChatResponse {
    message?: string;
    error?: string;
}

const ChatInterface = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputMessage, setInputMessage] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [showSuggestions, setShowSuggestions] = useState<boolean>(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const suggestionCards: SuggestionCard[] = [
        {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dna"><path d="M22 6c0-3-4-3-4-3s-4 0-4 3"/><path d="M2 18c0 3 4 3 4 3s4 0 4-3"/><path d="M11 6c-1-3-4-3-4-3s-4 0-4 3"/><path d="M13 18c1 3 4 3 4 3s4 0 4-3"/><path d="m8 10 8 4"/><path d="m8 14 8-4"/></svg>`,
            title: "High-Engagement Caption DNA",
            subtitle: "30k Dataset Analysis",
        },
        {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up-wide"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M16 8h5V3"/><path d="M3 12v.01"/><path d="M12 18v.01"/><path d="M15 21v.01"/></svg>`,
            title: "2026 Engagement Forecasts",
            subtitle: "Media Category Strategy",
        },
        {
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-circuit"><path d="M12 4.5V4a2 2 0 0 0-4 0v.5"/><path d="M12 11h2"/><path d="M12 7h2"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M21 12v-2a2 2 0 0 0-2-2h-1"/><path d="M21 8V6a2 2 0 0 0-2-2h-1"/><path d="M2 18h2"/><path d="M2 14h2"/><path d="M4 12V8a2 2 0 0 1 2-2h1"/><path d="M4 16v2a2 2 0 0 1-2-2h-1"/><path d="M12 15v1"/><path d="M12 19v1"/><path d="M16 15v1"/><path d="M16 19v1"/><path d="M20 15v1"/><path d="M20 19v1"/><path d="M8 15v1"/><path d="M8 19v1"/></svg>`,
            title: "Sentiment Growth Correlation",
            subtitle: "Negative Pattern Discovery",
        },
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSuggestionClick = (suggestion: SuggestionCard) => {
        setInputMessage(suggestion.title);
        setShowSuggestions(false);
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedMessage = inputMessage.trim();
        if (!trimmedMessage || isLoading) return;

        setShowSuggestions(false);

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: trimmedMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: trimmedMessage }),
            });

            if (!response.ok) {
                throw new Error("Failed to get response");
            }

            const data: ChatResponse = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            if (data.message) {
                const assistantMessage: Message = {
                    id: `assistant-${Date.now()}`,
                    role: "assistant",
                    content: data.message,
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, assistantMessage]);
            }
        } catch (error) {
            const errorMessage: Message = {
                id: `error-${Date.now()}`,
                role: "system",
                content: error instanceof Error ? error.message : "An error occurred",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const resetState = () => {
        setMessages([]);
        setInputMessage("");
        setShowSuggestions(true);
    };

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30 overflow-x-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-purple-500/10 via-blue-500/5 to-transparent blur-[120px] -z-10 opacity-60 rounded-full" />

            {/* Header */}
            <div className="max-w-full mx-auto flex items-center justify-between px-6 py-4 sticky top-0 bg-background/80 backdrop-blur-md z-50 border-b border-border">
                <Link href="/">
                    <div className="flex items-center space-x-3 cursor-pointer transition-transform hover:scale-105 active:scale-95 text-foreground">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-xl">
                            <WandSparkles className="text-primary-foreground w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">InstaFlow</span>
                    </div>
                </Link>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link href="/analytics" className="hidden sm:inline-block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mr-2">Analytics</Link>
                    <button 
                        onClick={resetState}
                        className="text-sm font-bold px-5 py-2.5 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-transform active:scale-95 shadow-xl"
                    >
                        New Chat
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto min-h-[calc(100vh-80px)] flex flex-col relative z-0">
                <div className={`flex-1 overflow-y-auto px-4 flex flex-col ${showSuggestions || !isLoading ? "justify-start" : "justify-end"}`}>
                    {showSuggestions && messages.length === 0 ? (
                        <div className="h-full flex flex-col justify-center mt-20">
                            <div className="text-center mb-12 animate-fadeIn">
                                <div className="w-24 h-24 bg-card border border-border rounded-3xl flex items-center justify-center mx-auto mb-10 backdrop-blur-xl shadow-2xl">
                                    <Image
                                        width={64}
                                        height={64}
                                        src="/favicon.ico"
                                        alt="favicon"
                                        className="opacity-90 dark:invert-0"
                                    />
                                </div>
                                <h1 className="text-2xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-muted-foreground to-foreground mb-4">
                                    Welcome to InstaFlow
                                </h1>
                                <h2 className="text-3xl md:text-6xl font-black text-foreground mb-8 tracking-tighter">
                                    Unlock Smarter Strategies
                                </h2>
                                <div className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed px-4">
                                    Ready to assist you with anything you need—from in-depth performance 
                                    audits to real-time content recommendations.
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex justify-center flex-1 py-10">
                            <div className="max-w-3xl w-full px-4 space-y-6 flex flex-col flex-1 overflow-y-auto">
                                <div className="flex-1"></div>
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`w-full flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-slideIn`}
                                    >
                                        <div
                                            className={`max-w-[85%] md:max-w-[80%] rounded-[24px] p-6 shadow-2xl ${message.role === "user"
                                                ? "bg-primary text-primary-foreground font-medium"
                                                : message.role === "system"
                                                    ? "bg-destructive/10 border border-destructive/20 text-destructive"
                                                    : "bg-card border border-border text-foreground backdrop-blur-xl"
                                                }`}
                                        >
                                            <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
                                                {message.content}
                                            </p>
                                            <div className="text-[10px] uppercase tracking-widest mt-4 opacity-40 font-bold">
                                                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                                {isLoading && (
                                    <div className="flex w-full justify-start animate-slideIn">
                                        <div className="bg-card border border-border text-muted-foreground max-w-[85%] md:max-w-[70%] rounded-[24px] p-6 backdrop-blur-xl">
                                            <div className="flex items-center space-x-3">
                                                <div className="flex gap-1">
                                                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                                                </div>
                                                <p className="text-sm font-semibold tracking-wide uppercase">AI Thinking...</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {showSuggestions && messages.length === 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto w-full px-6 mb-12">
                        {suggestionCards.map((card, index) => (
                            <button
                                key={index}
                                onClick={() => handleSuggestionClick(card)}
                                className="group bg-card p-8 rounded-[32px] border border-border text-left hover:bg-muted hover:border-primary/20 transition-all duration-300 backdrop-blur-xl hover:-translate-y-2 shadow-2xl"
                            >
                                <div
                                    className="text-2xl mb-6 bg-muted w-14 h-14 rounded-2xl flex items-center justify-center p-3 group-hover:scale-110 transition-transform text-foreground"
                                    dangerouslySetInnerHTML={{ __html: card.icon }}
                                ></div>
                                <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2 leading-snug">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">{card.subtitle}</p>
                            </button>
                        ))}
                    </div>
                )}

                <div className="p-4 md:p-10 w-full max-w-4xl mx-auto mb-2">
                    <div className="flex flex-row items-center gap-3 md:gap-6">
                        <button
                            type="button"
                            className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 bg-card border border-border rounded-[20px] flex items-center justify-center hover:bg-muted hover:scale-110 transition-all shadow-xl backdrop-blur-md"
                            onClick={() => router.push("/analytics")}
                            title="Analytics Overview"
                        >
                            <ChartPie className="text-muted-foreground w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <form onSubmit={handleSubmit} className="w-full">
                            <div className="bg-card border border-border rounded-[24px] p-1.5 md:p-2 pr-1.5 md:pr-2 backdrop-blur-2xl shadow-2xl flex items-center gap-2 group focus-within:border-primary/20 transition-all">
                                <input
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                        setInputMessage(e.target.value)
                                    }
                                    placeholder="Strategy..."
                                    className="flex-1 bg-transparent px-3 md:px-5 py-2 md:py-3 outline-none text-foreground placeholder-muted-foreground text-base md:text-lg font-medium min-w-0"
                                    disabled={isLoading}
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !inputMessage.trim()}
                                    className="bg-primary text-primary-foreground px-4 md:px-6 py-2 md:py-3 rounded-[18px] md:rounded-2xl flex items-center gap-2 md:gap-3 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 font-bold shadow-xl"
                                >
                                    <span className="hidden sm:inline">Send</span>
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
