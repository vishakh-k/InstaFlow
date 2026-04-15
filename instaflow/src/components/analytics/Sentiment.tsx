'use client';

import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

import { Send, Zap, ShieldCheck } from 'lucide-react';
import { useTheme } from 'next-themes';

const sentimentData = [
  { name: 'Positive', value: 65, fill: '#10b981' },
  { name: 'Neutral', value: 25, fill: '#3b82f6' },
  { name: 'Negative', value: 10, fill: '#ef4444' },
];

const reactionData = [
  { category: 'Likes', positive: 450, negative: 120 },
  { category: 'Shares', positive: 180, negative: 45 },
  { category: 'Saves', positive: 210, negative: 30 },
];

const Sentiment = () => {
    const [testText, setTestText] = useState('');
    const [analysisResult, setAnalysisResult] = useState<{ sentiment: string, score: number, reasoning: string } | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const { theme } = useTheme();

    const handleAnalyze = async () => {
        if (!testText.trim()) return;
        setIsAnalyzing(true);
        
        try {
            const response = await fetch('/api/sentiment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: testText }),
            });
            const data = await response.json();
            setAnalysisResult(data);
        } catch (error) {
            console.error('Sentiment Analysis Error:', error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const tooltipStyle = {
        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)',
        borderColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        color: theme === 'dark' ? '#fff' : '#000',
        borderRadius: '12px'
    };

    return (
        <div className="space-y-12">
            {/* Interactive Sentiment Tester */}
            <div className="bg-card border border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl p-8">
                <div className="flex flex-col md:flex-row gap-10">
                    <div className="flex-1 space-y-6">
                        <div>
                            <h2 className="text-3xl font-black bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent mb-2 flex items-center gap-3">
                                <Zap className="text-yellow-400 fill-yellow-400 w-8 h-8" />
                                Real-Time AI Analyzer
                            </h2>
                            <p className="text-muted-foreground font-medium">Test your captions or audience comments before posting.</p>
                        </div>
                        
                        <div className="relative group">
                            <textarea
                                value={testText}
                                onChange={(e) => setTestText(e.target.value)}
                                placeholder="Paste a caption or comment here..."
                                className="w-full h-40 bg-muted border border-border rounded-[24px] p-6 text-foreground placeholder-muted-foreground outline-none focus:border-primary/50 transition-all text-lg font-medium resize-none shadow-inner"
                            />
                            <button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing || !testText.trim()}
                                className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-xl"
                            >
                                {isAnalyzing ? 'Analyzing...' : 'Analyze Pattern'}
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className={`w-full md:w-[400px] rounded-[32px] border flex flex-col items-center justify-center p-8 transition-all duration-500 ${
                        analysisResult 
                            ? analysisResult.sentiment === 'Positive' ? 'bg-emerald-500/10 border-emerald-500/20' 
                            : analysisResult.sentiment === 'Negative' ? 'bg-red-500/10 border-red-500/20' 
                            : 'bg-blue-500/10 border-blue-500/20'
                            : 'bg-muted border-border opacity-60'
                    }`}>
                        {!analysisResult ? (
                            <div className="text-center space-y-4">
                                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto animate-pulse">
                                    <ShieldCheck className="w-10 h-10 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Waiting for input</p>
                            </div>
                        ) : (
                            <div className="text-center space-y-6 animate-fadeIn">
                                <div className={`text-5xl font-black mb-2 ${
                                    analysisResult.sentiment === 'Positive' ? 'text-emerald-400' : 
                                    analysisResult.sentiment === 'Negative' ? 'text-red-400' : 'text-blue-400'
                                }`}>
                                    {analysisResult.sentiment}
                                </div>
                                <div className="flex items-center justify-center gap-2">
                                    <div className="h-1.5 w-32 bg-muted rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full transition-all duration-1000 ${
                                                analysisResult.sentiment === 'Positive' ? 'bg-emerald-500' : 
                                                analysisResult.sentiment === 'Negative' ? 'bg-red-500' : 'bg-blue-500'
                                            }`} 
                                            style={{ width: `${analysisResult.score}%` }} 
                                        />
                                    </div>
                                    <span className="text-xs font-bold text-muted-foreground uppercase">{analysisResult.score}% Certainty</span>
                                </div>
                                <div className="bg-background/80 border border-border rounded-2xl p-4 text-sm text-foreground leading-relaxed italic border-t border-l">
                                    &quot;{analysisResult.reasoning}&quot;
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Sentiment Pie Chart */}
                <div className="bg-card border border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl overflow-hidden pt-4">
                    <div className="text-center p-6 pb-2">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">Sentiment Breakdown</h3>
                        <p className="text-muted-foreground">Emotional distribution across global dataset</p>
                    </div>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={sentimentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {sentimentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={tooltipStyle}
                                    itemStyle={{ color: theme === 'dark' ? '#fff' : '#000' }}
                                />
                                <Legend iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Engagement vs Sentiment Bar Chart */}
                <div className="bg-card border border-border backdrop-blur-xl rounded-[32px] text-foreground shadow-2xl overflow-hidden pt-4">
                    <div className="text-center p-6 pb-2">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">Conversion by Sentiment</h3>
                        <p className="text-muted-foreground">Interaction correlation for audience engagement</p>
                    </div>
                    <div className="h-[350px] p-4 pt-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={reactionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid vertical={false} horizontal={true} stroke={theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} />
                                <XAxis 
                                    dataKey="category" 
                                    stroke="#666" 
                                    fontSize={12} 
                                    tick={{fill: 'currentColor', opacity: 0.5}} 
                                    axisLine={false} 
                                    tickLine={false} 
                                />
                                <YAxis 
                                    stroke="#666" 
                                    fontSize={12} 
                                    tick={{fill: 'currentColor', opacity: 0.5}} 
                                    axisLine={false} 
                                    tickLine={false} 
                                />
                                <Tooltip 
                                    cursor={{fill: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}}
                                    contentStyle={tooltipStyle}
                                />
                                <Bar dataKey="positive" fill="#10b981" radius={[8, 8, 0, 0]} name="Positive engagement" />
                                <Bar dataKey="negative" fill="#ef4444" radius={[8, 8, 0, 0]} name="Negative engagement" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sentiment;
