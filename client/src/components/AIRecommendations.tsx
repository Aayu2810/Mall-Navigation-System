<<<<<<< HEAD
import { useState, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronRight, Star, Zap, ShoppingBag, Film, Coffee } from "lucide-react";

interface Recommendation {
  id: string;
  type: 'new_store' | 'event' | 'offer' | 'movie' | 'cafe';
  title: string;
  description: string;
  emoji: string;
  badge: string;
  badgeColor: string;
  floor: number;
  nodeId: string;
}

const recommendations: Recommendation[] = [
  { id:'r1', type:'new_store', title:"Zudio just opened!", description:'Brand new Zudio store now open on Floor 3 with massive opening discounts up to 50% off.', emoji:'🎉', badge:'NEW', badgeColor:'bg-green-500/20 text-green-300', floor:3, nodeId:'f3_levis' },
  { id:'r2', type:'movie',     title:'Jurassic World 4 — NOW SHOWING', description:'The most anticipated movie of the year! Book your seats at PVR IMAX now. Limited seats!', emoji:'🦕', badge:'HOT', badgeColor:'bg-red-500/20 text-red-300', floor:5, nodeId:'f5_imax' },
  { id:'r3', type:'cafe',      title:'New: Cloud Café opened!', description:'Artisanal coffee, waffles and cloud-themed desserts. Now open on Floor 4 near Food Court.', emoji:'☁️', badge:'NEW', badgeColor:'bg-green-500/20 text-green-300', floor:4, nodeId:'f4_starbucks' },
  { id:'r4', type:'event',     title:'Tech Exhibition this weekend', description:'Latest gadgets from 30+ brands on display. Free entry! Live demos all day.', emoji:'💻', badge:'SOON', badgeColor:'bg-blue-500/20 text-blue-300', floor:3, nodeId:'f3_event_venue' },
  { id:'r5', type:'offer',     title:'Buy 2 Get 1 Free — Nike', description:'Exclusive 3-day offer at Nike Store. All footwear and apparel included. Today only!', emoji:'👟', badge:'OFFER', badgeColor:'bg-yellow-500/20 text-yellow-300', floor:1, nodeId:'f1_nike' },
  { id:'r6', type:'movie',     title:'Mission Impossible 9 — Friday', description:'Tom Cruise returns! Pre-book at PVR Box Office and get a free combo worth ₹250.', emoji:'🎬', badge:'UPCOMING', badgeColor:'bg-purple-500/20 text-purple-300', floor:5, nodeId:'f5_pvr1' },
  { id:'r7', type:'cafe',      title:'Chaayos New Winter Menu', description:'Masala chai, new snack combos and the best cutting chai in the mall. Try the new Adrak Wali!', emoji:'🍵', badge:'NEW MENU', badgeColor:'bg-orange-500/20 text-orange-300', floor:4, nodeId:'f4_chaayos' },
  { id:'r8', type:'event',     title:'Summer Fair — Floor 3 Arena', description:'Rides, stalls, street food and live music every weekend this summer!', emoji:'🎡', badge:'ONGOING', badgeColor:'bg-pink-500/20 text-pink-300', floor:3, nodeId:'f3_event_venue' },
];

const TYPE_ICON: Record<Recommendation['type'], ComponentType<{ className?: string }>> = {
  new_store: ShoppingBag, event: Star, offer: Zap, movie: Film, cafe: Coffee,
};

interface AIRecommendationsProps {
  onNavigateTo: (nodeId: string, floor: number) => void;
}

export function AIRecommendations({ onNavigateTo }: AIRecommendationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = recommendations.filter(r => !dismissed.includes(r.id));

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600/30 to-primary/30 hover:from-purple-600/50 hover:to-primary/50 border border-primary/30 transition text-primary text-xs font-semibold"
      >
        <Sparkles className="h-3.5 w-3.5" />
        AI Tips
        {visible.length > 0 && (
          <span className="h-4 w-4 rounded-full bg-primary text-black text-[9px] font-bold flex items-center justify-center">
            {visible.length}
          </span>
        )}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-slate-950 border border-white/10 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[80vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500/30 to-primary/30">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-sm">AI Recommendations</h2>
                    <p className="text-[10px] text-slate-400">What's new & trending in the mall</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg">
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </div>

              {/* Cards */}
              <div className="overflow-y-auto flex-1 p-3 space-y-2">
                {visible.length === 0 && (
                  <div className="py-8 text-center text-slate-500 text-sm">
                    You've seen all recommendations! Check back later.
                  </div>
                )}
                {visible.map(rec => {
                  const Icon = TYPE_ICON[rec.type];
                  return (
                    <motion.div
                      key={rec.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10, height: 0 }}
                      className="flex gap-3 p-3 bg-slate-900 hover:bg-slate-800 rounded-xl border border-white/5 group"
                    >
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl shrink-0">
                        {rec.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold text-white text-xs truncate">{rec.title}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${rec.badgeColor}`}>
                            {rec.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mb-2">{rec.description}</p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { onNavigateTo(rec.nodeId, rec.floor); setIsOpen(false); }}
                            className="flex items-center gap-1 text-[10px] text-primary font-semibold hover:underline"
                          >
                            <Icon className="h-3 w-3" />
                            Go there <ChevronRight className="h-2.5 w-2.5" />
                          </button>
                          <span className="text-[9px] text-slate-500">Floor {rec.floor}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setDismissed(d => [...d, rec.id])}
                        className="p-1 hover:bg-white/10 rounded self-start opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="h-3 w-3 text-slate-500" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
=======
import { useState, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronRight, Star, Zap, ShoppingBag, Film, Coffee } from "lucide-react";

interface Recommendation {
  id: string;
  type: 'new_store' | 'event' | 'offer' | 'movie' | 'cafe';
  title: string;
  description: string;
  emoji: string;
  badge: string;
  badgeColor: string;
  floor: number;
  nodeId: string;
}

const recommendations: Recommendation[] = [
  { id:'r1', type:'new_store', title:"Zudio just opened!", description:'Brand new Zudio store now open on Floor 3 with massive opening discounts up to 50% off.', emoji:'🎉', badge:'NEW', badgeColor:'bg-green-500/20 text-green-300', floor:3, nodeId:'f3_levis' },
  { id:'r2', type:'movie',     title:'Jurassic World 4 — NOW SHOWING', description:'The most anticipated movie of the year! Book your seats at PVR IMAX now. Limited seats!', emoji:'🦕', badge:'HOT', badgeColor:'bg-red-500/20 text-red-300', floor:5, nodeId:'f5_imax' },
  { id:'r3', type:'cafe',      title:'New: Cloud Café opened!', description:'Artisanal coffee, waffles and cloud-themed desserts. Now open on Floor 4 near Food Court.', emoji:'☁️', badge:'NEW', badgeColor:'bg-green-500/20 text-green-300', floor:4, nodeId:'f4_starbucks' },
  { id:'r4', type:'event',     title:'Tech Exhibition this weekend', description:'Latest gadgets from 30+ brands on display. Free entry! Live demos all day.', emoji:'💻', badge:'SOON', badgeColor:'bg-blue-500/20 text-blue-300', floor:3, nodeId:'f3_event_venue' },
  { id:'r5', type:'offer',     title:'Buy 2 Get 1 Free — Nike', description:'Exclusive 3-day offer at Nike Store. All footwear and apparel included. Today only!', emoji:'👟', badge:'OFFER', badgeColor:'bg-yellow-500/20 text-yellow-300', floor:1, nodeId:'f1_nike' },
  { id:'r6', type:'movie',     title:'Mission Impossible 9 — Friday', description:'Tom Cruise returns! Pre-book at PVR Box Office and get a free combo worth ₹250.', emoji:'🎬', badge:'UPCOMING', badgeColor:'bg-purple-500/20 text-purple-300', floor:5, nodeId:'f5_pvr1' },
  { id:'r7', type:'cafe',      title:'Chaayos New Winter Menu', description:'Masala chai, new snack combos and the best cutting chai in the mall. Try the new Adrak Wali!', emoji:'🍵', badge:'NEW MENU', badgeColor:'bg-orange-500/20 text-orange-300', floor:4, nodeId:'f4_chaayos' },
  { id:'r8', type:'event',     title:'Summer Fair — Floor 3 Arena', description:'Rides, stalls, street food and live music every weekend this summer!', emoji:'🎡', badge:'ONGOING', badgeColor:'bg-pink-500/20 text-pink-300', floor:3, nodeId:'f3_event_venue' },
];

const TYPE_ICON: Record<Recommendation['type'], ComponentType<{ className?: string }>> = {
  new_store: ShoppingBag, event: Star, offer: Zap, movie: Film, cafe: Coffee,
};

interface AIRecommendationsProps {
  onNavigateTo: (nodeId: string, floor: number) => void;
}

export function AIRecommendations({ onNavigateTo }: AIRecommendationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = recommendations.filter(r => !dismissed.includes(r.id));

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600/30 to-primary/30 hover:from-purple-600/50 hover:to-primary/50 border border-primary/30 transition text-primary text-xs font-semibold"
      >
        <Sparkles className="h-3.5 w-3.5" />
        AI Tips
        {visible.length > 0 && (
          <span className="h-4 w-4 rounded-full bg-primary text-black text-[9px] font-bold flex items-center justify-center">
            {visible.length}
          </span>
        )}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-slate-950 border border-white/10 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[80vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-500/30 to-primary/30">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-sm">AI Recommendations</h2>
                    <p className="text-[10px] text-slate-400">What's new & trending in the mall</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg">
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </div>

              {/* Cards */}
              <div className="overflow-y-auto flex-1 p-3 space-y-2">
                {visible.length === 0 && (
                  <div className="py-8 text-center text-slate-500 text-sm">
                    You've seen all recommendations! Check back later.
                  </div>
                )}
                {visible.map(rec => {
                  const Icon = TYPE_ICON[rec.type];
                  return (
                    <motion.div
                      key={rec.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10, height: 0 }}
                      className="flex gap-3 p-3 bg-slate-900 hover:bg-slate-800 rounded-xl border border-white/5 group"
                    >
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl shrink-0">
                        {rec.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold text-white text-xs truncate">{rec.title}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${rec.badgeColor}`}>
                            {rec.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mb-2">{rec.description}</p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { onNavigateTo(rec.nodeId, rec.floor); setIsOpen(false); }}
                            className="flex items-center gap-1 text-[10px] text-primary font-semibold hover:underline"
                          >
                            <Icon className="h-3 w-3" />
                            Go there <ChevronRight className="h-2.5 w-2.5" />
                          </button>
                          <span className="text-[9px] text-slate-500">Floor {rec.floor}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setDismissed(d => [...d, rec.id])}
                        className="p-1 hover:bg-white/10 rounded self-start opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="h-3 w-3 text-slate-500" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
}