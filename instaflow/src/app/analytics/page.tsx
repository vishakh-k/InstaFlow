'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Overview from '@/components/analytics/Overview';
import Reel from '@/components/analytics/Reel';
import StaticImage from '@/components/analytics/Image';
import Carousel from '@/components/analytics/carousel';
import Sentiment from '@/components/analytics/Sentiment';
import { ThemeToggle } from "@/components/ThemeToggle";
import '@/app/globals.css';

export default function Analytics() {
    const [activeTab, setActiveTab] = useState<string>('Overview');
    const router = useRouter();

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
    };

    const tabData = [
        { id: 'Overview', label: 'Overview' },
        { id: 'Reels', label: 'Reels' },
        { id: 'static_Images', label: 'Static Images' },
        { id: 'Carousel', label: 'Carousel' },
        { id: 'Sentiment', label: 'Sentiment Analysis' },
    ];

    return (
        <div className='min-h-screen bg-background text-foreground selection:bg-purple-500/30 overflow-x-hidden relative'>
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-purple-500/10 via-blue-500/5 to-transparent blur-[120px] -z-10 opacity-60 rounded-full" />

            <div className="sticky top-0 bg-background/80 backdrop-blur-md z-10 border-b border-border">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 p-4 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
                        >
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Selection
                    </button>
                    <ThemeToggle />
                </div>
            </div>

            <div className="flex flex-col w-full md:pl-0 relative z-0">
                <div className="max-w-7xl mx-auto w-full">
                    <ul className="flex flex-nowrap overflow-x-auto md:justify-center gap-3 p-6 text-sm font-medium text-center hide-scrollbar">
                        {tabData.map((tab) => (
                            <li key={tab.id} className="flex-shrink-0">
                                <button
                                    className={`inline-block px-6 py-3 rounded-2xl transition-all duration-300 transform font-bold ${
                                        activeTab === tab.id
                                            ? 'text-primary-foreground bg-primary shadow-xl scale-105'
                                            : 'text-muted-foreground bg-card border border-border hover:bg-muted hover:text-foreground hover:-translate-y-1'
                                    }`}
                                    onClick={() => handleTabClick(tab.id)}
                                >
                                    {tab.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="max-w-7xl mx-auto w-full px-6 pb-20">
                    {activeTab === 'Overview' && (
                        <>
                            <div className="flex items-center gap-3 mt-8 mb-12">
                                <div className="w-2 h-8 bg-purple-500 rounded-full" />
                                <h1 className='text-3xl font-extrabold tracking-tight'>Strategic Overview</h1>
                            </div>
                            <Overview />
                        </>
                    )}
                    {activeTab === 'Reels' && (
                        <>
                            <div className="flex items-center gap-3 mt-8 mb-12">
                                <div className="w-2 h-8 bg-blue-500 rounded-full" />
                                <h1 className='text-3xl font-extrabold tracking-tight'>Reel Analytics</h1>
                            </div>
                            <Reel />
                        </>
                    )}
                    {activeTab === 'static_Images' && (
                        <>
                            <div className="flex items-center gap-3 mt-8 mb-12">
                                <div className="w-2 h-8 bg-emerald-500 rounded-full" />
                                <h1 className='text-3xl font-extrabold tracking-tight'>Static Content</h1>
                            </div>
                            <StaticImage />
                        </>
                    )}
                    {activeTab === 'Carousel' && (
                        <>
                            <div className="flex items-center gap-3 mt-8 mb-12">
                                <div className="w-2 h-8 bg-orange-500 rounded-full" />
                                <h1 className='text-3xl font-extrabold tracking-tight'>Carousel Performance</h1>
                            </div>
                            <Carousel />
                        </>
                    )}
                    {activeTab === 'Sentiment' && (
                        <>
                            <div className="flex items-center gap-3 mt-8 mb-12">
                                <div className="w-2 h-8 bg-pink-500 rounded-full" />
                                <h1 className='text-3xl font-extrabold tracking-tight'>Audience Sentiment</h1>
                            </div>
                            <div className="text-muted-foreground mb-8">
                                AI-powered analysis of caption tone and audience comment sections to predict emotional resonance.
                            </div>
                            <Sentiment />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
