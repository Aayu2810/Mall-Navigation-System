import { useState, useMemo, useEffect, useRef } from "react";
import { mallGraph } from "@/lib/mall-data";
import { findShortestPath, GraphNode } from "@/lib/dijkstra";
import { MapCanvas } from "@/components/MapCanvas";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { EventsTaskbar } from "@/components/EventsTaskbar";
import { StoreInfoModal } from "@/components/StoreInfoModal";
import { AIRecommendations } from "@/components/AIRecommendations";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layers, ChevronRight, CheckCircle2, Navigation2, RefreshCw, Compass, Bell, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useColorTheme, COLOR_THEMES, ColorTheme } from "@/hooks/useColorTheme";
import { useRouteHistory } from "@/hooks/useRouteHistory";

const FLOOR_LABELS: Record<number, string> = {
  1:'Electronics', 2:'Luxury', 3:'Kids 🎪', 4:'Food Court 🍔', 5:'PVR 🎬',
};

export default function Home() {
  const [startNode,       setStartNode]       = useState<string | null>(null);
  const [endNode,         setEndNode]         = useState<string | null>(null);
  const [currentFloor,    setCurrentFloor]    = useState(1);
  const [currentStepIdx,  setCurrentStepIdx]  = useState(0);
  const [showBanner,      setShowBanner]      = useState(true);
  const [selectedStore,   setSelectedStore]   = useState<GraphNode | null>(null);
  const [showThemePicker, setShowThemePicker] = useState(false);

  const { theme, applyTheme } = useColorTheme();
  const { addRoute } = useRouteHistory();
  const addRouteRef = useRef(addRoute);
  useEffect(() => { addRouteRef.current = addRoute; }, [addRoute]);

  const pathResult = useMemo(() => {
    if (startNode && endNode) return findShortestPath(mallGraph, startNode, endNode);
    return null;
  }, [startNode, endNode]);

  // Save route to history whenever a new path is found
  useEffect(() => {
    if (!pathResult || !startNode || !endNode) return;
    const sNode = mallGraph.nodes.find(n => n.id === startNode);
    const eNode = mallGraph.nodes.find(n => n.id === endNode);
    if (sNode && eNode) {
      addRouteRef.current({
        startId: startNode,
        endId: endNode,
        startName: sNode.name,
        endName: eNode.name,
        distance: pathResult.distance,
      });
    }
  }, [pathResult, startNode, endNode]);

  const floorGraph = useMemo(() => ({
    nodes: mallGraph.nodes.filter(n => n.floor === currentFloor),
    edges: mallGraph.edges.filter(e => {
      const s = mallGraph.nodes.find(n => n.id === e.source);
      const t = mallGraph.nodes.find(n => n.id === e.target);
      return s?.floor === currentFloor && t?.floor === currentFloor;
    })
  }), [currentFloor]);

  const steps = useMemo(() => {
    if (!pathResult) return [];
    return pathResult.path.map(id => mallGraph.nodes.find(n => n.id === id)).filter(Boolean) as GraphNode[];
  }, [pathResult]);

  const currentStepNode = steps[currentStepIdx];

  const getDirection = (from: GraphNode, to: GraphNode) => {
    if (from.floor !== to.floor)
      return `${to.type === 'elevator' ? '🛗 Elevator' : '🪜 Stairs'} to Floor ${to.floor} — ${FLOOR_LABELS[to.floor]}`;
    const dx = to.x - from.x, dy = to.y - from.y;
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? '→ Walk East' : '← Walk West';
    return dy > 0 ? '↓ Walk South' : '↑ Walk North';
  };

  const handleNodeClick = (nodeId: string) => {
    if (startNode && endNode && nodeId !== endNode) {
      setStartNode(nodeId); setCurrentStepIdx(0);
      const n = mallGraph.nodes.find(x => x.id === nodeId);
      if (n) setCurrentFloor(n.floor);
      return;
    }
    if (!startNode) { setStartNode(nodeId); setCurrentStepIdx(0); }
    else if (!endNode && nodeId !== startNode) { setEndNode(nodeId); setCurrentStepIdx(0); }
    else { setStartNode(nodeId); setEndNode(null); setCurrentStepIdx(0); }
  };

  const handleNavigateToEvent = (nodeId: string, floor: number) => {
    setCurrentFloor(floor);
    if (!startNode) setStartNode(nodeId);
    else { setEndNode(nodeId); setCurrentStepIdx(0); }
  };

  const handleNavigateTo = (nodeId: string) => {
    const n = mallGraph.nodes.find(x => x.id === nodeId);
    if (n) setCurrentFloor(n.floor);
    if (!startNode) setStartNode(nodeId);
    else { setEndNode(nodeId); setCurrentStepIdx(0); }
  };

  return (
    <div className="h-screen w-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-4 py-2 border-b bg-white dark:bg-slate-900 dark:border-slate-700 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xl">🏬</span>
          <h1 className="text-lg font-bold dark:text-white">MallNav</h1>
          <span className="hidden sm:inline text-[9px] text-slate-400 border border-slate-600 rounded px-1.5 py-0.5">5 Floors</span>
        </div>
        <div className="flex items-center gap-1.5">
          <AIRecommendations onNavigateTo={handleNavigateToEvent} />
          <button onClick={() => setShowBanner(v => !v)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-[11px] font-semibold transition">
            <Bell className="h-3 w-3" /> Events
          </button>
          {/* Theme picker */}
          <div className="relative">
            <button onClick={() => setShowThemePicker(v => !v)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 text-[11px] transition">
              <Palette className="h-3 w-3" />
            </button>
            <AnimatePresence>
              {showThemePicker && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  className="absolute right-0 top-full mt-2 bg-slate-900 border border-white/10 rounded-xl p-3 shadow-2xl z-50 min-w-[180px]"
                >
                  <div className="text-[10px] text-slate-400 font-semibold uppercase mb-2">Color Theme</div>
                  <div className="grid grid-cols-4 gap-2">
                    {(Object.entries(COLOR_THEMES) as [ColorTheme, typeof COLOR_THEMES[ColorTheme]][]).map(([key, val]) => (
                      <button key={key} onClick={() => { applyTheme(key); setShowThemePicker(false); }}
                        title={val.label}
                        className={`w-8 h-8 rounded-full border-2 transition ${theme === key ? 'border-white scale-110' : 'border-transparent hover:border-white/50'}`}
                        style={{ backgroundColor: val.hex }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <ThemeToggle />
        </div>
      </nav>

      {/* Event Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height:'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-purple-900/80 via-primary/20 to-purple-900/80 border-b border-primary/30 shrink-0 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-1.5 text-xs">
              <div className="flex items-center gap-2 text-white">
                <span>🎪</span>
                <span className="font-semibold">Kids Carnival — Floor 3</span>
                <span className="text-slate-400 hidden sm:inline">• Music Fest Jun 15 • Summer Sale Jun 28</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setCurrentFloor(3)} className="text-primary text-[11px] font-bold hover:underline">Go F3 →</button>
                <button onClick={() => setShowBanner(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex w-full flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={25} minSize={20} maxSize={40} className="min-w-[280px]">
            <NavigationSidebar
              graph={mallGraph}
              startNodeId={startNode}
              endNodeId={endNode}
              onSetStart={id => { setStartNode(id); setCurrentStepIdx(0); }}
              onSetEnd={id => { setEndNode(id); setCurrentStepIdx(0); }}
              pathResult={pathResult}
              onStoreInfo={node => setSelectedStore(node)}
            />
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
            <div className="w-full h-full relative">
              {/* Floor tabs */}
              <div className="absolute top-4 right-4 z-20 flex flex-col gap-3 items-end">
                <Tabs value={String(currentFloor)} onValueChange={v => setCurrentFloor(Number(v))}>
                  <TabsList className="bg-slate-900/90 backdrop-blur border border-white/10">
                    {[1,2,3,4,5].map(f => (
                      <TabsTrigger key={f} value={String(f)}
                        className="text-[9px] px-1.5 data-[state=active]:bg-primary data-[state=active]:text-black">
                        {f === 3 ? '🎪' : f === 4 ? '🍔' : f === 5 ? '🎬' : `L${f}`}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>

                {/* Nav card */}
                <AnimatePresence>
                  {pathResult && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                      className="bg-slate-900/95 backdrop-blur border border-primary/20 p-4 rounded-xl shadow-2xl w-60"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 text-primary">
                          <Navigation2 className="h-3.5 w-3.5 fill-primary" />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Navigation</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full hover:bg-primary/20"
                          onClick={() => { setStartNode(null); setEndNode(null); setCurrentStepIdx(0); }}>
                          <RefreshCw className="h-2.5 w-2.5" />
                        </Button>
                      </div>
                      <div className="mb-3">
                        <div className="text-[9px] text-muted-foreground uppercase mb-0.5">Current</div>
                        <div className="text-sm font-bold text-white truncate">{currentStepNode?.name}</div>
                        {currentStepNode && <div className="text-[9px] text-slate-400">Floor {currentStepNode.floor}</div>}
                      </div>
                      {currentStepIdx < steps.length - 1 ? (
                        <div className="space-y-2">
                          <div className="p-2.5 bg-primary/5 rounded-lg border border-primary/10">
                            <div className="text-[9px] text-primary font-bold uppercase mb-1 flex items-center gap-1">
                              <Compass className="h-2.5 w-2.5" /> Direction
                            </div>
                            <div className="text-xs font-medium text-white">
                              {getDirection(steps[currentStepIdx], steps[currentStepIdx + 1])}
                            </div>
                            <div className="text-[9px] text-slate-400 mt-1 truncate">Next: {steps[currentStepIdx + 1]?.name}</div>
                          </div>
                          <Button size="sm" className="w-full bg-primary hover:bg-primary/80 text-black font-bold h-7 text-xs"
                            onClick={() => {
                              const next = currentStepIdx + 1;
                              setCurrentStepIdx(next);
                              const n = steps[next];
                              if (n && n.floor !== currentFloor) setCurrentFloor(n.floor);
                            }}>
                            Confirm <ChevronRight className="ml-1 h-3 w-3" />
                          </Button>
                          <p className="text-[8px] text-center text-muted-foreground">
                            Step {currentStepIdx + 1}/{steps.length}
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center py-2 text-green-400">
                          <CheckCircle2 className="h-7 w-7 mb-1" />
                          <div className="text-sm font-bold">Arrived! 🎉</div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Floor label */}
              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <div className="bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-mono text-slate-300 flex items-center gap-1.5">
                  <Layers className="h-3 w-3 text-primary" />
                  Floor {currentFloor} — {FLOOR_LABELS[currentFloor]}
                </div>
              </div>

              <MapCanvas
                graph={floorGraph}
                pathResult={pathResult}
                onNodeClick={handleNodeClick}
                startNodeId={startNode}
                endNodeId={endNode}
                activeStepNodeId={currentStepNode?.id}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Store Info Modal */}
      <StoreInfoModal
        store={selectedStore}
        onClose={() => setSelectedStore(null)}
        onNavigateTo={handleNavigateTo}
      />

      {/* Events + Floors + Categories Taskbar */}
      <EventsTaskbar onNavigateToEvent={handleNavigateToEvent} />
    </div>
  );
}