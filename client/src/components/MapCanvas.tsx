import { motion } from "framer-motion";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { cn } from "@/lib/utils";

interface MapCanvasProps {
  graph: Graph;
  pathResult: PathResult | null;
  onNodeClick: (nodeId: string) => void;
  startNodeId: string | null;
  endNodeId: string | null;
  activeStepNodeId?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Electronics:      '#3b82f6',
  Fashion:          '#ec4899',
  Luxury:           '#f59e0b',
  Kids:             '#10b981',
  Sports:           '#f97316',
  'Food & Beverage':'#84cc16',
  Entertainment:    '#8b5cf6',
  Cinema:           '#ef4444',
  Services:         '#6b7280',
  'Event Venue':    '#fbbf24',
};

export function MapCanvas({ graph, pathResult, onNodeClick, startNodeId, endNodeId, activeStepNodeId }: MapCanvasProps) {
  return (
    <div className="w-full h-full bg-[#0a0f1e] overflow-hidden relative">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)`, backgroundSize: '40px 40px' }} />

      <svg viewBox="0 0 1000 800" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="event-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="node-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(45,212,191,0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="event-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(251,191,36,0.5)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Corridors */}
        <g stroke="#1e293b" strokeWidth="14" strokeLinecap="round" opacity="0.6">
          {graph.edges.map((edge, i) => {
            const s = graph.nodes.find(n => n.id === edge.source);
            const t = graph.nodes.find(n => n.id === edge.target);
            if (!s || !t) return null;
            return <line key={`c1-${i}`} x1={s.x} y1={s.y} x2={t.x} y2={t.y} />;
          })}
        </g>
        <g stroke="#0f172a" strokeWidth="8" strokeLinecap="round" opacity="0.9">
          {graph.edges.map((edge, i) => {
            const s = graph.nodes.find(n => n.id === edge.source);
            const t = graph.nodes.find(n => n.id === edge.target);
            if (!s || !t) return null;
            return <line key={`c2-${i}`} x1={s.x} y1={s.y} x2={t.x} y2={t.y} />;
          })}
        </g>

        {/* Path */}
        {pathResult && (
          <g stroke="#2dd4bf" strokeWidth="4" fill="none" filter="url(#neon-glow)">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              d={`M ${pathResult.path.map(id => {
                const n = graph.nodes.find(x => x.id === id);
                return n ? `${n.x} ${n.y}` : '';
              }).filter(Boolean).join(' L ')}`}
            />
          </g>
        )}

        {/* Nodes */}
        <g>
          {graph.nodes.map(node => {
            const isSelected   = node.id === startNodeId || node.id === endNodeId;
            const isPathNode   = pathResult?.path.includes(node.id);
            const isActiveStep = node.id === activeStepNodeId;
            const catColor     = CATEGORY_COLORS[node.category ?? ''] ?? '#64748b';

            // ── EVENT VENUE ──
            if (node.type === 'event_venue') {
              return (
                <g key={node.id} onClick={() => onNodeClick(node.id)} style={{ cursor: 'pointer' }}>
                  {/* Pulsing glow */}
                  <motion.circle cx={node.x} cy={node.y} r="50"
                    fill="rgba(251,191,36,0.08)"
                    animate={{ r: [45, 60, 45], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  />
                  <circle cx={node.x} cy={node.y} r="40" fill="rgba(251,191,36,0.15)"
                    stroke="#fbbf24" strokeWidth="2" filter="url(#event-glow)" />
                  <text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="24">🎪</text>
                  <text x={node.x} y={node.y + 22} textAnchor="middle" fontSize="9"
                    fill="#fbbf24" fontWeight="bold">EVENT ARENA</text>
                  {/* Orbiting ring */}
                  <motion.circle cx={node.x} cy={node.y} r="46" fill="none"
                    stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.6"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  {/* Selection */}
                  {isSelected && (
                    <motion.circle cx={node.x} cy={node.y} r="54" fill="none"
                      stroke="#22c55e" strokeWidth="2.5" strokeDasharray="5 3"
                      animate={{ rotate: -360 }}
                      transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
                      style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                    />
                  )}
                </g>
              );
            }

            // ── STORE ──
            if (node.type === 'store') {
              return (
                <g key={node.id} onClick={() => onNodeClick(node.id)} style={{ cursor: 'pointer' }}>
                  <motion.rect
                    whileHover={{ scale: 1.08 }}
                    x={node.x - 32} y={node.y - 16} width="64" height="32" rx="7"
                    fill={isSelected ? `${catColor}22` : '#0f172a'}
                    stroke={isSelected ? catColor : isPathNode ? `${catColor}66` : '#1e293b'}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  {/* Category color bar */}
                  <rect x={node.x - 32} y={node.y - 16} width="5" height="32" rx="3"
                    fill={catColor} opacity="0.7" />
                  <text x={node.x + 2} y={node.y + 5} textAnchor="middle" fontSize="9"
                    fontWeight="bold" fill={isSelected || isPathNode ? 'white' : '#94a3b8'}>
                    {node.name.length > 9 ? node.name.slice(0, 9) + '…' : node.name}
                  </text>
                </g>
              );
            }

            // ── EMERGENCY EXIT ──
            if (node.type === 'emergency_exit') {
              return (
                <g key={node.id} onClick={() => onNodeClick(node.id)} style={{ cursor: 'pointer' }}>
                  <rect x={node.x - 16} y={node.y - 16} width="32" height="32" rx="6"
                    fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="2" />
                  <text x={node.x} y={node.y + 6} textAnchor="middle" fontSize="16">🚨</text>
                  <text x={node.x} y={node.y + 28} textAnchor="middle" fontSize="7"
                    fill="#f87171" fontWeight="bold">FIRE EXIT</text>
                </g>
              );
            }

            // ── ELEVATOR / STAIRS / RESTROOM ──
            if (node.type === 'elevator' || node.type === 'stairs' || node.type === 'restroom') {
              const emoji = node.type === 'elevator' ? '🛗' : node.type === 'stairs' ? '🪜' : '🚻';
              return (
                <g key={node.id} onClick={() => onNodeClick(node.id)} style={{ cursor: 'pointer' }}>
                  <circle cx={node.x} cy={node.y} r="16"
                    fill={isSelected ? 'rgba(45,212,191,0.15)' : 'rgba(59,130,246,0.1)'}
                    stroke={isSelected ? '#2dd4bf' : 'rgba(59,130,246,0.5)'} strokeWidth="1.5" />
                  <text x={node.x} y={node.y + 6} textAnchor="middle" fontSize="14">{emoji}</text>
                  <text x={node.x} y={node.y + 30} textAnchor="middle" fontSize="7"
                    fill="#94a3b8">{node.name.split(' ')[0]}</text>
                </g>
              );
            }

            // ── JUNCTION / ENTRANCE ──
            if (node.type === 'junction' || node.type === 'entrance') {
              return (
                <g key={node.id} onClick={() => onNodeClick(node.id)} style={{ cursor: 'pointer' }}>
                  <circle cx={node.x} cy={node.y}
                    r={isSelected || isActiveStep ? 9 : 5}
                    fill={isSelected || isActiveStep ? '#2dd4bf' : isPathNode ? 'rgba(45,212,191,0.5)' : '#1e293b'}
                    stroke={isSelected || isActiveStep ? '#2dd4bf' : '#334155'}
                    strokeWidth="1.5"
                  />
                  {node.name.includes('Atrium') || node.name.includes('Entrance') || node.name.includes('Lobby') ? (
                    <text x={node.x} y={node.y - 12} textAnchor="middle" fontSize="8" fill="#64748b">{node.name}</text>
                  ) : null}
                </g>
              );
            }

            return null;
          })}
        </g>

        {/* Selection rings */}
        <g>
          {graph.nodes.map(node => {
            const isSelected   = node.id === startNodeId || node.id === endNodeId;
            const isActiveStep = node.id === activeStepNodeId;
            if (!isSelected && !isActiveStep) return null;
            return (
              <motion.g key={`sel-${node.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <circle cx={node.x} cy={node.y} r="28" fill="url(#node-gradient)" />
                <motion.circle cx={node.x} cy={node.y} r="26" fill="none"
                  stroke={isActiveStep ? '#facc15' : node.id === startNodeId ? '#22c55e' : '#2dd4bf'}
                  strokeWidth="2" strokeDasharray="4 4"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
              </motion.g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}