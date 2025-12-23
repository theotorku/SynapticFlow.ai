import React from 'react';
import Link from 'next/link';
import { Home, Zap, Layers, Settings, LogOut, User } from 'lucide-react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 glass flex flex-col pt-6">
                <div className="px-6 mb-10 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-white">S</div>
                    <span className="text-xl font-bold tracking-tight">SynapticFlow</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground group">
                        <Home className="w-5 h-5 group-hover:text-accent transition-colors" />
                        <span className="font-medium">Overview</span>
                    </Link>
                    <Link href="/dashboard/builder" className="flex items-center gap-3 px-3 py-2 rounded-xl bg-accent/10 text-accent font-medium">
                        <Zap className="w-5 h-5" />
                        <span>Workflow Builder</span>
                    </Link>
                    <Link href="/dashboard/integrations" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground group">
                        <Layers className="w-5 h-5 group-hover:text-accent transition-colors" />
                        <span className="font-medium">Integrations</span>
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground group">
                        <Settings className="w-5 h-5 group-hover:text-accent transition-colors" />
                        <span className="font-medium">Settings</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/5 space-y-4">
                    <div className="flex items-center gap-3 px-3 py-2">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                            <User className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">Test User</p>
                            <p className="text-xs text-muted-foreground truncate">test@example.com</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-3 w-full px-3 py-2 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-colors text-muted-foreground">
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                {children}
            </main>
        </div>
    );
}
