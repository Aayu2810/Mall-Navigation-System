import { useState, useMemo } from "react";
import { Graph, GraphNode, PathResult } from "@/lib/dijkstra";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, Navigation, Search, RotateCcw, Clock, Heart, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";
import { useRouteHistory } from "@/hooks/useRouteHistory";

interface NavigationSidebarProps {
  graph: Graph;
  startNodeId: string | null;
  endNodeId: string | null;
  onSetStart: (id: string | null) => void;
  onSetEnd:   (id: string | null) => void;
  pathResult: PathResult | null;
  onStoreInfo?: (node: GraphNode) => void;
}

const CATEGORY_EMOJI: Record<string, string> = {
  Electronics:'📱', Fashion:'👗', Luxury:'💎', Kids:'🧸', Sports:'⚽',
  'Food & Beverage':'🍔', Entertainment:'🎮', Cinema:'🎬', 'Event Venue':'🎪', Services:'🛎️',
};

export function NavigationSidebar({
  graph, startNodeId, endNodeId, onSetStart, onSetEnd, pathResult, onStoreInfo
}: NavigationSidebarProps) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<'stores' | 'favorites' | 'history'>('stores');

  const { favorites, isFavorited, toggleFavorite } = useFavorites();
  const { history, clearHistory } = useRouteHistory();

  const allNodes = useMemo(() =>
    graph.nodes.filter(n => n.type === 'store' || n.type === 'entrance' || n.type === 'elevator' || n.type === 'restroom' || n.type === 'event_venue'),
    [graph]
  );

  const filteredNodes = useMemo(() => {
    if (!search) return allNodes;
    return allNodes.filter(n => n.name.toLowerCase().includes(search.toLowerCase()));
  }, [allNodes, search]);

  const favoriteNodes = useMemo(() =>
    graph.nodes.filter(n => favorites.includes(n.id)),
    [graph, favorites]
  );

  const startNode = startNodeId ? graph.nodes.find(n => n.id === startNodeId) : null;
  const endNode   = endNodeId   ? graph.nodes.find(n => n.id === endNodeId)   : null;

  const handleSelect = (node: GraphNode) => {
    if (!startNodeId)                              { onSetStart(node.id); }
    else if (!endNodeId && node.id !== startNodeId){ onSetEnd(node.id); }
    else { onSetStart(node.id); onSetEnd(null); }
  };

  const reset = () => { onSetStart(null); onSetEnd(null); setSearch(""); };

  const NodeRow = ({ node }: { node: GraphNode }) => {
    const isStart = node.id === startNodeId;
    const isEnd   = node.id === endNodeId;
    const isEvent = node.type === 'event_venue' || node.hasEvent;
    return (
      <div
        className={cn(
          "flex items-center gap-2 p-2 rounded-lg border border-transparent hover:bg-secondary/40 dark:hover:bg-slate-700/40 group",
          (isStart || isEnd) && "bg-secondary/70 dark:bg-slate-700 border-primary/20",
          isEvent && !isStart && !isEnd && "border-yellow-500/15 bg-yellow-500/5"
        )}
      >
        <button className="flex items-center gap-2 flex-1 min-w-0 text-left" onClick={() => handleSelect(node)}>
          <div className={cn(
            "h-8 w-8 rounded-full flex items-center justify-center bg-background dark:bg-slate-700 border dark:border-slate-600 text-xs shrink-0",
            (isStart || isEnd) && "border-primary/50",
          )}>
            {node.type === 'event_venue' ? '🎪'
              : node.type === 'elevator' ? '🛗'
              : node.type === 'restroom' ? '🚻'
              : node.type === 'entrance' ? '🚪'
              : CATEGORY_EMOJI[node.category ?? ''] ?? '🏪'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium dark:text-white truncate flex items-center gap-1">
              {node.name}
              {node.hasEvent && <span className="text-yellow-400 text-[8px] font-bold">● EVENT</span>}
            </div>
            <div className="text-[9px] text-muted-foreground dark:text-slate-400">
              {node.category ?? node.type} • F{node.floor}
            </div>
          </div>
        </button>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
          {onStoreInfo && node.type === 'store' && (
            <button onClick={() => onStoreInfo(node)} className="p-1 hover:bg-white/10 rounded">
              <Info className="h-3 w-3 text-slate-400 hover:text-white" />
            </button>
          )}
          <button onClick={() => toggleFavorite(node.id)} className="p-1 hover:bg-white/10 rounded">
            <Heart className={`h-3 w-3 ${isFavorited(node.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
          </button>
        </div>
        {(isStart || isEnd) && (
          <Badge variant="outline" className="text-[8px] border-primary/30 text-primary shrink-0">{isStart ? 'Start' : 'End'}</Badge>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-card dark:bg-slate-900 border-r border-border/40 dark:border-slate-700 shadow-2xl pb-[62px]">
      {/* Header */}
      <div className="p-4 border-b border-border/40 dark:border-slate-700 bg-card/50">
        <div className="flex items-center gap-2 mb-0.5">
          <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
            <Navigation className="h-4 w-4 text-black" />
          </div>
          <h1 className="text-lg font-bold dark:text-white">MallNav</h1>
        </div>
        <p className="text-[10px] text-muted-foreground">5 Floors • 60+ Stores • Live Events</p>
      </div>

      {/* Route */}
      <div className="p-3 space-y-2 border-b border-border/40 dark:border-slate-700 bg-secondary/10 dark:bg-slate-800/20">
        <div className="flex items-center gap-2">
          <div className="w-5 flex flex-col items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <div className="w-px h-5 border-l border-dashed border-slate-600" />
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          </div>
          <div className="flex-1 space-y-1.5">
            {[{ node: startNode, onClick: () => onSetStart(null), placeholder:'Choose starting point…', color:'green-500' },
              { node: endNode,   onClick: () => onSetEnd(null),   placeholder:'Choose destination…',    color:'primary'  }
            ].map(({ node, onClick, placeholder }, i) => (
              <div key={i} onClick={onClick}
                className={cn("h-8 rounded border border-input bg-background/50 dark:bg-slate-700/50 px-2.5 flex items-center text-xs cursor-pointer",
                  !node && "text-muted-foreground italic")}
              >
                {node ? <span className="font-medium dark:text-white truncate flex items-center gap-1.5">
                  <MapPin className={`h-2.5 w-2.5 text-${i === 0 ? 'green-500' : 'primary'}`} />{node.name}
                </span> : placeholder}
                {node && <button onClick={e => { e.stopPropagation(); onClick(); }} className="ml-auto text-slate-400 hover:text-red-400">×</button>}
              </div>
            ))}
          </div>
        </div>

        {pathResult && (
          <div className="p-2.5 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-between">
            <div><div className="text-[9px] text-muted-foreground uppercase">Distance</div>
              <div className="text-base font-mono font-bold text-primary">{Math.round(pathResult.distance)}m</div></div>
            <div className="text-right"><div className="text-[9px] text-muted-foreground uppercase">Est. Time</div>
              <div className="text-base font-mono font-bold dark:text-white">{Math.ceil(pathResult.distance / 80)} min</div></div>
          </div>
        )}
        {(startNode || endNode) && (
          <Button variant="ghost" size="sm" onClick={reset} className="w-full h-7 text-[10px] text-muted-foreground">
            <RotateCcw className="mr-1.5 h-2.5 w-2.5" /> Reset
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/40 dark:border-slate-700 shrink-0">
        {(['stores','favorites','history'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("flex-1 py-2 text-[10px] font-semibold capitalize transition border-b-2",
              tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            {t === 'stores' ? '🏪 Stores' : t === 'favorites' ? `❤️ Saved (${favorites.length})` : `🕒 History`}
          </button>
        ))}
      </div>

      {/* Search (stores tab only) */}
      {tab === 'stores' && (
        <div className="p-2 border-b border-border/40 dark:border-slate-700">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <Input placeholder="Search stores…" value={search} onChange={e => setSearch(e.target.value)}
              className="pl-7 h-7 text-[11px] bg-background/50 dark:bg-slate-700/50 dark:text-white dark:border-slate-600" />
          </div>
        </div>
      )}

      {/* List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-0.5">
          {/* Stores tab */}
          {tab === 'stores' && (
            <>
              {filteredNodes.length === 0 && <p className="text-center text-xs text-muted-foreground py-8">No results for "{search}"</p>}
              {filteredNodes.map(n => <NodeRow key={n.id} node={n} />)}
            </>
          )}

          {/* Favorites tab */}
          {tab === 'favorites' && (
            <>
              {favoriteNodes.length === 0 && (
                <div className="py-8 text-center text-muted-foreground dark:text-slate-400 text-xs">
                  <Heart className="h-6 w-6 mx-auto mb-2 opacity-30" />
                  No saved stores yet.<br />Hover a store and click ❤️
                </div>
              )}
              {favoriteNodes.map(n => <NodeRow key={n.id} node={n} />)}
            </>
          )}

          {/* History tab */}
          {tab === 'history' && (
            <>
              {history.length === 0 && (
                <div className="py-8 text-center text-muted-foreground dark:text-slate-400 text-xs">
                  <Clock className="h-6 w-6 mx-auto mb-2 opacity-30" />
                  No recent routes yet.
                </div>
              )}
              {history.map(r => (
                <button key={r.id}
                  onClick={() => { onSetStart(r.startId); onSetEnd(r.endId); }}
                  className="w-full flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-secondary/40 dark:hover:bg-slate-700/40 border border-transparent text-left"
                >
                  <Clock className="h-3.5 w-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-medium dark:text-white truncate">{r.startName} → {r.endName}</div>
                    <div className="text-[9px] text-muted-foreground">{Math.round(r.distance)}m • {new Date(r.timestamp).toLocaleDateString()}</div>
                  </div>
                </button>
              ))}
              {history.length > 0 && (
                <button onClick={clearHistory} className="w-full mt-2 text-[10px] text-red-400 hover:text-red-300 py-1.5">Clear history</button>
              )}
            </>
          )}
        </div>
      </ScrollArea>

      <div className="p-2 border-t border-border/40 dark:border-slate-700 text-[8px] text-center text-muted-foreground">
        MallNav v2.0 • Dijkstra Algorithm
      </div>
    </div>
  );
}