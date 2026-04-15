'use client';

import Link from "next/link";
import { 
  ArrowRight, 
  WandSparkles, 
  Zap, 
  MessageSquare, 
  BarChart3, 
  Search, 
  CheckCircle2, 
  Github, 
  Twitter, 
  Linkedin,
  Cpu
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30 overflow-x-hidden relative">
      {/* Abstract Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full -z-10 dark:opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full -z-10 dark:opacity-60" />

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-8 sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="flex items-center space-x-3 group cursor-pointer text-foreground">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] group-hover:rotate-12 transition-transform">
            <WandSparkles className="text-primary-foreground w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">InstaFlow</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-sm font-bold tracking-wide">
          <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link href="/analytics" className="text-muted-foreground hover:text-foreground transition-colors">Performance</Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/chat" className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl">
              Get Started <Zap className="w-4 h-4 fill-current" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-24 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-card border border-border text-sm font-bold animate-fade-in shadow-2xl backdrop-blur-xl">
            <span className="bg-purple-500 px-2 py-0.5 rounded-md text-[10px] uppercase tracking-widest text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">Beta v1.0</span>
            <span className="text-muted-foreground">100% Free Forever</span>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          </div>
          
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] animate-slide-up text-foreground">
            DECODE THE FEED WITH <br/>
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">AI STRATEGY</span>
          </h1>
          
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed animate-slide-up delay-100">
            Bridge the gap between raw metrics and strategic growth. InstaFlow analyzes 
            30,000+ historical cycles to predict your audience&apos;s next move before it happens.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 pt-6 animate-slide-up delay-200">
            <Link href="/chat" className="group w-full sm:w-auto px-10 py-5 bg-primary text-primary-foreground rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:pr-14 transition-all relative overflow-hidden active:scale-95 shadow-xl">
              Launch AI Workspace <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link href="/analytics" className="w-full sm:w-auto px-10 py-5 bg-background border border-border text-foreground rounded-3xl font-black text-xl hover:bg-muted transition-all backdrop-blur-xl hover:-translate-y-1 shadow-md">
              Data Insights
            </Link>
          </div>
        </div>
      </header>

      {/* Core Ecosystem */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-40">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl font-black tracking-tighter text-foreground">THE INSTAFLOW ECOSYSTEM</h2>
          <p className="text-muted-foreground font-bold uppercase tracking-widest">Everything you need to dominate the gram</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <DetailCard 
            icon={<Cpu className="w-10 h-10 text-purple-500" />}
            title="Real-Time Sentiment AI"
            description="Our advanced NLP engine analyzes the 'vibe' of your captions before you post, predicting audience reaction with 95% certainty."
            tags={['Psychology', 'NLP', 'Growth']}
          />
          <DetailCard 
            icon={<BarChart3 className="w-10 h-10 text-blue-500" />}
            title="30k Dataset Intelligence"
            description="Access insights derived from over thirty thousand real Instagram posts to discover exactly what drives saves and shares."
            tags={['Big Data', 'AstraDB', 'Strategy']}
          />
          <DetailCard 
            icon={<MessageSquare className="w-10 h-10 text-emerald-500" />}
            title="AI Strategy Workspace"
            description="An intelligent chat interface that is directly connected to your performance database. Chat with your metrics."
            tags={['Generative AI', 'Llama 3.3', 'RAG']}
          />
          <DetailCard 
            icon={<Zap className="w-10 h-10 text-yellow-600" />}
            title="Engagement Forecasting"
            description="Identify upcoming trends for 2026 before they happen. Stay ahead of the algorithm with predictive modeling."
            tags={['AI Forecast', 'Trends', 'Viral']}
          />
          <DetailCard 
            icon={<Search className="w-10 h-10 text-pink-500" />}
            title="Niche Pattern Discovery"
            description="Whether it's Reels, Carousels, or Static Posts—InstaFlow breaks down the exact DNA of top performing content."
            tags={['Multimedia', 'Deep Scan', 'Metrics']}
          />
          <DetailCard 
            icon={<CheckCircle2 className="w-10 h-10 text-emerald-600" />}
            title="Historical Pattern Analytics"
            description="Dynamic, high-fidelity dashboards that visualize 30,000+ performance cycles to identify the exact moments your niche historically converts."
            tags={['Dataset-Backed', 'Pattern Search', 'Deep Metrics']}
          />
        </div>
      </section>

      {/* Proof Section */}
      <section className="bg-muted border-y border-border py-32 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <div className="text-6xl font-black text-foreground tracking-tighter">30K+</div>
            <div className="text-muted-foreground font-bold uppercase text-xs tracking-widest">Records Analyzed</div>
          </div>
          <div className="space-y-2">
            <div className="text-6xl font-black text-purple-500 tracking-tighter">2026</div>
            <div className="text-muted-foreground font-bold uppercase text-xs tracking-widest">Trend Forecast</div>
          </div>
          <div className="space-y-2">
            <div className="text-6xl font-black text-blue-500 tracking-tighter">95%</div>
            <div className="text-muted-foreground font-bold uppercase text-xs tracking-widest">AI Accuracy</div>
          </div>
          <div className="space-y-2">
            <div className="text-6xl font-black text-emerald-500 tracking-tighter">FREE</div>
            <div className="text-muted-foreground font-bold uppercase text-xs tracking-widest">Beta Access</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-48 text-center">
        <div className="space-y-12">
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-foreground">READY TO SCALE?</h2>
            <p className="text-muted-foreground text-xl font-medium max-w-2xl mx-auto">
                Join the beta today and get full access to the AI Workspace and Sentiment Lab for free.
            </p>
            <Link href="/chat" className="inline-flex h-20 px-12 items-center bg-primary text-primary-foreground rounded-[32px] font-black text-2xl hover:scale-105 active:scale-95 transition-all shadow-xl">
                Access Beta Workspace
            </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-32 pb-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-8 col-span-1 md:col-span-1 text-foreground">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <WandSparkles className="text-primary-foreground w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">InstaFlow</span>
            </div>
            <p className="text-muted-foreground font-medium leading-relaxed">
              The next generation of social media intelligence. Powered by AstraDB and advanced Large Language Models.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Github className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/60">Exploration</h4>
            <ul className="space-y-5">
              <li><Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Platform Features</Link></li>
              <li><Link href="/analytics" className="text-muted-foreground hover:text-foreground transition-colors">Analytics Suite</Link></li>
              <li><Link href="/chat" className="text-muted-foreground hover:text-foreground transition-colors">AI Strategist</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Roadmap 2026</Link></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/60">Company</h4>
            <ul className="space-y-5">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">About Mission</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Beta Access</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Brand Book</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Partnerships</Link></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/60">Newsletter</h4>
            <p className="text-muted-foreground font-medium leading-relaxed">Join 500+ creators getting AI-powered growth hacks.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email Address" className="bg-card border border-border px-4 py-3 rounded-xl flex-1 focus:outline-none focus:border-primary/20" />
              <button className="bg-primary text-primary-foreground p-3 rounded-xl hover:scale-105 transition-transform"><ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-32 flex flex-col md:flex-row items-center justify-between gap-10 text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
          <div className="flex items-center gap-10">
            <span>© 2026 InstaFlow</span>
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Logic</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Legal Terms</Link>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span>Operational - All Systems Go</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function DetailCard({ icon, title, description, tags }: { icon: React.ReactNode, title: string, description: string, tags: string[] }) {
  return (
    <div className="p-10 rounded-[48px] bg-card border border-border backdrop-blur-xl hover:border-primary/20 transition-all hover:-translate-y-3 group shadow-2xl relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="mb-10 bg-muted w-24 h-24 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner border border-border">
            {icon}
        </div>
        
        <div className="flex gap-2 mb-6 flex-wrap">
            {tags.map(tag => (
                <span key={tag} className="text-[10px] uppercase font-black tracking-widest text-muted-foreground px-3 py-1 bg-muted rounded-full border border-border leading-none">{tag}</span>
            ))}
        </div>

        <h3 className="text-3xl font-black mb-6 tracking-tighter leading-tight text-foreground group-hover:bg-gradient-to-r group-hover:from-foreground group-hover:to-muted-foreground group-hover:bg-clip-text group-hover:text-transparent transition-all">{title}</h3>
        <p className="text-muted-foreground font-medium leading-relaxed text-lg">{description}</p>
    </div>
  );
}
