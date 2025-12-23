import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-accent selection:text-white">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-white">S</div>
          <span className="text-xl font-bold tracking-tight">SynapticFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Features</a>
          <a href="#" className="hover:text-foreground transition-colors">Integrations</a>
          <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
          <button className="px-5 py-2 rounded-full bg-foreground text-background font-semibold hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      </nav>

      <main className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest animate-pulse">
            Next-Gen Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Zapier-Style Automation, Reimagined for the <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">LLM Era</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
            Workflow automation that understands context, makes decisions, and executes using natural language.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="h-14 px-10 rounded-2xl bg-accent text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all">
              Build your first Agent
            </button>
            <button className="h-14 px-10 rounded-2xl glass font-bold text-lg hover:bg-white/5 transition-all">
              View Demo
            </button>
          </div>
        </div>

        {/* Floating Dashboard Preview (Placeholder Representation) */}
        <div className="mt-24 w-full max-w-5xl aspect-video rounded-3xl glass relative overflow-hidden group shadow-2xl border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
          <div className="absolute top-4 left-4 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/30" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
            <div className="w-3 h-3 rounded-full bg-green-500/30" />
          </div>

          <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">🤖</div>
            <p className="text-lg font-medium text-muted-foreground italic">
              "When someone emails me about pricing, send them my pricing PDF, add them to my CRM, and remind me to follow up."
            </p>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs">Parsing Intent...</div>
              <div className="w-4 h-[1px] bg-white/10" />
              <div className="px-3 py-1 rounded-md bg-accent/20 border border-accent/20 text-xs text-accent">Workflow Ready</div>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 w-full">
          {[
            { icon: "⚡", title: "Natural Language", desc: "Just describe what you want. No code, no rigid API triggers." },
            { icon: "🧠", title: "LLM-Native Agents", desc: "Agents that think, reason, and maintain memory across multi-step flows." },
            { icon: "🔌", title: "Native Integrations", desc: "Connect Gmail, Slack, HubSpot, and more in seconds." }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl glass hover:bg-white/[0.05] transition-all border border-white/5 group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-40 py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center font-bold text-white text-xs">S</div>
            <span className="font-bold tracking-tight">SynapticFlow</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Twitter</a>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 SynapticFlow. Built for the LLM Era.</p>
        </div>
      </footer>
    </div>
  );
}
