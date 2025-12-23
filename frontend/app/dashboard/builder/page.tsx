'use client';

import React, { useState, useCallback } from 'react';
import ReactFlow, {
    addEdge,
    Background,
    Controls,
    MiniMap,
    applyEdgeChanges,
    applyNodeChanges,
    Node,
    Edge,
    Connection,
    Handle,
    Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Send, Plus, Save, Play } from 'lucide-react';

const initialNodes: Node[] = [
    {
        id: '1',
        type: 'input',
        data: { label: 'Trigger: New Email' },
        position: { x: 250, y: 5 },
        className: 'glass !bg-accent/20 !border-accent/50 !rounded-xl !p-4 !text-white !font-bold'
    },
];

const initialEdges: Edge[] = [];

export default function FlowBuilder() {
    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [edges, setEdges] = useState<Edge[]>(initialEdges);
    const [prompt, setPrompt] = useState('');

    const onNodesChange = useCallback(
        (changes: any) => setNodes((nds) => applyNodeChanges(changes, nds)),
        []
    );
    const onEdgesChange = useCallback(
        (changes: any) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        []
    );
    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        []
    );

    const handleGenerate = () => {
        // In production, this would call the /api/v1/workflows backend
        alert(`Generating workflow for: "${prompt}"`);
    };

    return (
        <div className="h-full flex flex-col pt-6">
            {/* Header / Top Bar */}
            <div className="px-8 flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Workflow Builder</h1>
                    <p className="text-muted-foreground text-sm">Design your automation with natural language or visual nodes.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/5 transition-all font-medium">
                        <Save className="w-4 h-4" /> Save
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-accent text-white font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                        <Play className="w-4 h-4" /> Deploy
                    </button>
                </div>
            </div>

            {/* Editor Main Area */}
            <div className="flex-1 flex gap-6 px-8 pb-8 overflow-hidden">
                {/* Left Panel: Prompt Input */}
                <div className="w-80 flex flex-col gap-4">
                    <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
                        <h3 className="font-bold flex items-center gap-2">
                            <span className="w-6 h-6 rounded bg-accent/20 flex items-center justify-center text-accent text-xs">AI</span>
                            Prompt-to-Flow
                        </h3>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. When someone emails about pricing, send them my pricing PDF..."
                            className="w-full h-40 bg-black/50 border border-white/10 rounded-xl p-4 text-sm focus:ring-1 focus:ring-accent outline-none resize-none placeholder:text-muted-foreground/50"
                        />
                        <button
                            onClick={handleGenerate}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accent/10 border border-accent/20 text-accent font-bold hover:bg-accent/20 transition-all text-sm"
                        >
                            <Send className="w-4 h-4" /> Generate Workflow
                        </button>
                    </div>

                    <div className="glass p-6 rounded-2xl border border-white/10 flex-1 overflow-y-auto">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Node Library</h4>
                        <div className="space-y-3">
                            {['Classifier', 'Data Extractor', 'Content Gen', 'Email Send', 'Notion Log'].map((node) => (
                                <div key={node} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                                    <span className="text-sm font-medium">{node}</span>
                                    <Plus className="w-4 h-4 text-muted-foreground group-hover:text-accent" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel: React Flow canvas */}
                <div className="flex-1 glass rounded-3xl border border-white/10 relative overflow-hidden">
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        fitView
                    >
                        <Background color="#333" gap={20} />
                        <Controls />
                        <MiniMap />
                    </ReactFlow>
                </div>
            </div>
        </div>
    );
}
