import React from 'react';
import { Zap, Activity, Users, DollarSign } from 'lucide-react';

export default function DashboardOverview() {
    const stats = [
        { label: 'Total Workflows', value: '12', icon: Zap, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Active Runs', value: '842', icon: Activity, color: 'text-green-500', bg: 'bg-green-500/10' },
        { label: 'Success Rate', value: '99.2%', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { label: 'Estimated Saving', value: '$1,240', icon: DollarSign, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    ];

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, Theo</h1>
                <p className="text-muted-foreground">Here's what's happening with your automations today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="glass p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+12%</span>
                        </div>
                        <p className="text-muted-foreground text-sm font-medium mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-bold">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass rounded-3xl border border-white/5 p-8">
                    <h3 className="text-xl font-bold mb-6">Execution History</h3>
                    <div className="h-64 flex items-end gap-2 px-4 pb-4">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60, 75, 55].map((h, i) => (
                            <div
                                key={i}
                                className="flex-1 bg-accent/20 rounded-t-lg hover:bg-accent transition-all cursor-pointer relative group"
                                style={{ height: `${h}%` }}
                            >
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded bg-white text-black text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h * 10} runs
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-4 text-xs text-muted-foreground font-medium uppercase tracking-widest">
                        <span>6h ago</span>
                        <span>Now</span>
                    </div>
                </div>

                <div className="glass rounded-3xl border border-white/5 p-8 flex flex-col">
                    <h3 className="text-xl font-bold mb-6">Recent Alerts</h3>
                    <div className="space-y-4 flex-1">
                        {[
                            { type: 'success', msg: 'Lead Qualifier flow executed successfully', time: '2m ago' },
                            { type: 'warning', msg: 'HubSpot integration token expiring soon', time: '1h ago' },
                            { type: 'error', msg: 'Invoice extraction failed: blurry image', time: '3h ago' },
                        ].map((alert, i) => (
                            <div key={i} className="flex gap-4 items-start p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${alert.type === 'success' ? 'bg-green-500' :
                                        alert.type === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                                    }`} />
                                <div>
                                    <p className="text-sm font-medium text-foreground/90">{alert.msg}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 rounded-xl glass border-white/10 text-sm font-bold hover:bg-white/5 transition-all text-muted-foreground">
                        View All Logs
                    </button>
                </div>
            </div>
        </div>
    );
}
