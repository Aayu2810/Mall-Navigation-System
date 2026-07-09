<<<<<<< HEAD
import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MallEvent, mallEvents, getUpcomingEvents, formatEventDate, CATEGORY_COLORS } from "@/lib/events-data";
import { mallGraph } from "@/lib/mall-data";
import { Calendar, Clock, MapPin, X, ChevronRight, Bell, Ticket, Layers, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EventsTaskbarProps {
  onNavigateToEvent?: (venueNodeId: string, floor: number) => void;
}

type TabType = 'events' | 'floors' | 'categories';

const FLOOR_INFO: Record<number, { label: string; emoji: string; desc: string }> = {
  1: { label:'Electronics & Fashion', emoji:'📱', desc:'Gadgets, Sports & Clothing' },
  2: { label:'Luxury & Entertainment', emoji:'💎', desc:'Luxury Brands, Arcade & Food' },
  3: { label:'Kids & Events',         emoji:'🎪', desc:'Kids Brands, Event Arena' },
  4: { label:'Food Court',            emoji:'🍔', desc:'30+ Food Outlets' },
  5: { label:'PVR Cinemas',           emoji:'🎬', desc:'8 Screens incl. IMAX & 4DX' },
};

const STORE_CATEGORIES = [
  { key:'Fashion',        label:'Clothing',     emoji:'👗' },
  { key:'Kids',           label:'Kids',         emoji:'🧸' },
  { key:'Electronics',    label:'Electronics',  emoji:'📱' },
  { key:'Luxury',         label:'Luxury',       emoji:'💎' },
  { key:'Sports',         label:'Sports',       emoji:'⚽' },
  { key:'Food & Beverage',label:'Food & Cafe',  emoji:'🍔' },
  { key:'Entertainment',  label:'Fun Zone',     emoji:'🎮' },
  { key:'Cinema',         label:'PVR',          emoji:'🎬' },
  { key:'Event Venue',    label:'Events',       emoji:'🎪' },
  { key:'Services',       label:'Services',     emoji:'🛎️' },
];

export function EventsTaskbar({ onNavigateToEvent }: EventsTaskbarProps) {
  const [activeTab, setActiveTab] = useState<TabType | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<MallEvent | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const upcoming = getUpcomingEvents();
  const isOpen = activeTab !== null;

  const floorStores = (floor: number) =>
    mallGraph.nodes.filter(n => n.floor === floor && n.type === 'store');

  const categoryStores = (cat: string) =>
    mallGraph.nodes.filter(n => n.category === cat && n.type === 'store');

  const toggle = (tab: TabType) =>
    setActiveTab(prev => (prev === tab ? null : tab));

  return (
    <>
      {/* ── Main Taskbar ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/98 backdrop-blur border-t border-primary/30 shadow-[0_-4px_30px_rgba(45,212,191,0.12)]">
        {/* Scrolling ticker */}
        <div className="overflow-hidden h-7 flex items-center border-b border-white/5">
          <div className="text-[9px] text-primary font-bold uppercase tracking-widest px-3 whitespace-nowrap border-r border-white/10 flex items-center gap-1">
            <Bell className="h-2.5 w-2.5" /> Live
          </div>
          <div className="flex-1 overflow-hidden">
            <motion.div
              className="flex gap-6 whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            >
              {[...upcoming, ...upcoming].map((evt, i) => (
                <span key={`${evt.id}-${i}`} className="text-[10px] text-slate-300 flex items-center gap-1.5">
                  {evt.emoji} <span className="font-medium">{evt.title}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">{formatEventDate(evt.date)}</span>
                  <span className="text-slate-700 mx-1">|</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 overflow-x-auto scrollbar-none">
          {/* Events */}
          <TabButton
            active={activeTab === 'events'}
            onClick={() => toggle('events')}
            icon={<Ticket className="h-3 w-3" />}
            label={`Events (${upcoming.length})`}
            color="text-primary border-primary/30 bg-primary/10"
          />
          {/* Floors */}
          <TabButton
            active={activeTab === 'floors'}
            onClick={() => toggle('floors')}
            icon={<Layers className="h-3 w-3" />}
            label="Explore Floors"
            color="text-blue-400 border-blue-400/30 bg-blue-400/10"
          />
          {/* Categories */}
          <TabButton
            active={activeTab === 'categories'}
            onClick={() => toggle('categories')}
            icon={<Tag className="h-3 w-3" />}
            label="Shop by Category"
            color="text-pink-400 border-pink-400/30 bg-pink-400/10"
          />

          {/* Quick event chips */}
          <div className="flex gap-1.5 ml-1 overflow-x-auto scrollbar-none">
            {upcoming.slice(0, 3).map(evt => (
              <button
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-white/10 text-[10px] text-slate-300 whitespace-nowrap transition"
              >
                {evt.emoji} <span className="hidden sm:inline">{evt.title.slice(0, 18)}{evt.title.length > 18 ? '…' : ''}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Slide-up Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed bottom-[62px] left-0 right-0 z-40 bg-slate-950/98 border-t border-primary/20 backdrop-blur max-h-[65vh] overflow-hidden flex flex-col"
          >
            <div className="flex-1 overflow-y-auto">

              {/* ── EVENTS TAB ── */}
              {activeTab === 'events' && (
                <div className="p-4">
                  <SectionHeader title="Upcoming Events" subtitle="Tap an event to see details & navigate" onClose={() => setActiveTab(null)} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                    {upcoming.map(evt => (
                      <motion.div
                        key={evt.id}
                        whileHover={{ scale: 1.015 }}
                        onClick={() => { setSelectedEvent(evt); setActiveTab(null); }}
                        className={`cursor-pointer p-4 rounded-xl border bg-slate-900 hover:bg-slate-800 transition ${evt.isFeatured ? 'border-primary/40' : 'border-white/8'}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-2xl">{evt.emoji}</span>
                          <Badge className={`text-[9px] border ${CATEGORY_COLORS[evt.category]}`}>{evt.category}</Badge>
                        </div>
                        <h3 className="font-bold text-white text-sm mb-1">{evt.title}</h3>
                        <p className="text-[11px] text-slate-400 mb-2 line-clamp-2">{evt.description}</p>
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><Calendar className="h-2.5 w-2.5 text-primary" />{formatEventDate(evt.date)}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><Clock className="h-2.5 w-2.5 text-primary" />{evt.time}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><MapPin className="h-2.5 w-2.5 text-primary" />{evt.venue}</div>
                        </div>
                        {evt.isFeatured && <div className="mt-1.5 text-[9px] text-primary font-bold">⭐ Featured</div>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── FLOORS TAB ── */}
              {activeTab === 'floors' && (
                <div className="p-4">
                  <SectionHeader title="Explore by Floor" subtitle="Select a floor to see all stores" onClose={() => setActiveTab(null)} />
                  <div className="mt-3">
                    {/* Floor selector */}
                    <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-none pb-1">
                      {[1,2,3,4,5].map(f => (
                        <button
                          key={f}
                          onClick={() => setSelectedFloor(selectedFloor === f ? null : f)}
                          className={`flex flex-col items-center px-4 py-2.5 rounded-xl border transition shrink-0 min-w-[90px] ${
                            selectedFloor === f
                              ? 'bg-primary/15 border-primary/50 text-primary'
                              : 'bg-slate-800 border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <span className="text-xl mb-0.5">{FLOOR_INFO[f].emoji}</span>
                          <span className="text-[10px] font-bold">Floor {f}</span>
                          <span className="text-[9px] text-slate-400 text-center">{FLOOR_INFO[f].desc}</span>
                        </button>
                      ))}
                    </div>

                    {/* Store grid for selected floor */}
                    {selectedFloor && (
                      <div>
                        <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-2">
                          {FLOOR_INFO[selectedFloor].emoji} Floor {selectedFloor} — {FLOOR_INFO[selectedFloor].label}
                          <span className="text-[9px] text-slate-500">({floorStores(selectedFloor).length} stores)</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                          {floorStores(selectedFloor).map(store => (
                            <button
                              key={store.id}
                              onClick={() => { onNavigateToEvent?.(store.id, store.floor); setActiveTab(null); }}
                              className="flex items-center gap-2 p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/5 text-left transition"
                            >
                              <span className="text-sm">🏪</span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white truncate">{store.name}</div>
                                <div className="text-[9px] text-slate-400">{store.category ?? store.type}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* If nothing selected, show all floors summary */}
                    {!selectedFloor && (
                      <div className="space-y-2">
                        {[1,2,3,4,5].map(f => (
                          <button
                            key={f}
                            onClick={() => setSelectedFloor(f)}
                            className="w-full flex items-center gap-3 p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/5 transition text-left"
                          >
                            <span className="text-2xl">{FLOOR_INFO[f].emoji}</span>
                            <div className="flex-1">
                              <div className="text-sm font-semibold text-white">Floor {f} — {FLOOR_INFO[f].label}</div>
                              <div className="text-[10px] text-slate-400">{FLOOR_INFO[f].desc} • {floorStores(f).length} stores</div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-500" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── CATEGORIES TAB ── */}
              {activeTab === 'categories' && (
                <div className="p-4">
                  <SectionHeader title="Shop by Category" subtitle="Find stores by what you're looking for" onClose={() => setActiveTab(null)} />
                  <div className="mt-3">
                    {/* Category chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {STORE_CATEGORIES.map(cat => (
                        <button
                          key={cat.key}
                          onClick={() => setSelectedCategory(selectedCategory === cat.key ? null : cat.key)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition ${
                            selectedCategory === cat.key
                              ? 'bg-primary/20 border-primary/50 text-primary'
                              : 'bg-slate-800 border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          {cat.emoji} {cat.label}
                          <span className="text-[9px] text-slate-500">({categoryStores(cat.key).length})</span>
                        </button>
                      ))}
                    </div>

                    {/* Stores list */}
                    {selectedCategory && (
                      <div>
                        <div className="text-xs font-semibold text-slate-300 mb-2">
                          {STORE_CATEGORIES.find(c => c.key === selectedCategory)?.emoji} {selectedCategory} Stores
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {categoryStores(selectedCategory).map(store => (
                            <button
                              key={store.id}
                              onClick={() => { onNavigateToEvent?.(store.id, store.floor); setActiveTab(null); }}
                              className="flex items-center gap-2 p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/5 text-left transition"
                            >
                              <span className="text-sm">🏪</span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white truncate">{store.name}</div>
                                <div className="text-[9px] text-slate-400">Floor {store.floor}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Default — show all categories with counts */}
                    {!selectedCategory && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {STORE_CATEGORIES.map(cat => {
                          const count = categoryStores(cat.key).length;
                          if (count === 0) return null;
                          return (
                            <button
                              key={cat.key}
                              onClick={() => setSelectedCategory(cat.key)}
                              className="flex flex-col items-start p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/5 transition"
                            >
                              <span className="text-2xl mb-1">{cat.emoji}</span>
                              <div className="text-xs font-semibold text-white">{cat.label}</div>
                              <div className="text-[9px] text-slate-400">{count} stores</div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Event Detail Modal ── */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{selectedEvent.emoji}</span>
                <div className="flex items-center gap-2">
                  <Badge className={`border ${CATEGORY_COLORS[selectedEvent.category]}`}>{selectedEvent.category}</Badge>
                  <button onClick={() => setSelectedEvent(null)} className="p-1 hover:bg-white/10 rounded">
                    <X className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{selectedEvent.title}</h2>
              <p className="text-slate-400 text-sm mb-4">{selectedEvent.description}</p>
              <div className="space-y-2 mb-5">
                {[
                  { icon: Calendar, label:'Date',  val: formatEventDate(selectedEvent.date) },
                  { icon: Clock,    label:'Time',  val: selectedEvent.time },
                  { icon: MapPin,   label:'Venue', val: selectedEvent.venue },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex items-center gap-3 p-2.5 bg-white/5 rounded-lg">
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase">{label}</div>
                      <div className="text-sm text-white font-medium">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { onNavigateToEvent?.(selectedEvent.venueNodeId, selectedEvent.floor); setSelectedEvent(null); }}
                className="w-full py-3 rounded-xl bg-primary hover:bg-primary/80 text-black font-bold flex items-center justify-center gap-2"
              >
                <MapPin className="h-4 w-4" /> Navigate to Venue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Helper sub-components ──
function TabButton({ active, onClick, icon, label, color }: {
  active: boolean; onClick: () => void; icon: ReactNode; label: string; color: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold whitespace-nowrap transition ${
        active ? color + ' ring-1 ring-current/30' : 'bg-slate-800 text-slate-400 border-white/10 hover:border-white/30'
      }`}
    >
      {icon} {label}
    </button>
  );
}

function SectionHeader({ title, subtitle, onClose }: { title: string; subtitle: string; onClose: () => void }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h2 className="font-bold text-white">{title}</h2>
        <p className="text-[11px] text-slate-400">{subtitle}</p>
      </div>
      <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg">
        <X className="h-4 w-4 text-slate-400" />
      </button>
    </div>
  );
=======
import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MallEvent, mallEvents, getUpcomingEvents, formatEventDate, CATEGORY_COLORS } from "@/lib/events-data";
import { mallGraph } from "@/lib/mall-data";
import { Calendar, Clock, MapPin, X, ChevronRight, Bell, Ticket, Layers, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EventsTaskbarProps {
  onNavigateToEvent?: (venueNodeId: string, floor: number) => void;
}

type TabType = 'events' | 'floors' | 'categories';

const FLOOR_INFO: Record<number, { label: string; emoji: string; desc: string }> = {
  1: { label:'Electronics & Fashion', emoji:'📱', desc:'Gadgets, Sports & Clothing' },
  2: { label:'Luxury & Entertainment', emoji:'💎', desc:'Luxury Brands, Arcade & Food' },
  3: { label:'Kids & Events',         emoji:'🎪', desc:'Kids Brands, Event Arena' },
  4: { label:'Food Court',            emoji:'🍔', desc:'30+ Food Outlets' },
  5: { label:'PVR Cinemas',           emoji:'🎬', desc:'8 Screens incl. IMAX & 4DX' },
};

const STORE_CATEGORIES = [
  { key:'Fashion',        label:'Clothing',     emoji:'👗' },
  { key:'Kids',           label:'Kids',         emoji:'🧸' },
  { key:'Electronics',    label:'Electronics',  emoji:'📱' },
  { key:'Luxury',         label:'Luxury',       emoji:'💎' },
  { key:'Sports',         label:'Sports',       emoji:'⚽' },
  { key:'Food & Beverage',label:'Food & Cafe',  emoji:'🍔' },
  { key:'Entertainment',  label:'Fun Zone',     emoji:'🎮' },
  { key:'Cinema',         label:'PVR',          emoji:'🎬' },
  { key:'Event Venue',    label:'Events',       emoji:'🎪' },
  { key:'Services',       label:'Services',     emoji:'🛎️' },
];

export function EventsTaskbar({ onNavigateToEvent }: EventsTaskbarProps) {
  const [activeTab, setActiveTab] = useState<TabType | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<MallEvent | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const upcoming = getUpcomingEvents();
  const isOpen = activeTab !== null;

  const floorStores = (floor: number) =>
    mallGraph.nodes.filter(n => n.floor === floor && n.type === 'store');

  const categoryStores = (cat: string) =>
    mallGraph.nodes.filter(n => n.category === cat && n.type === 'store');

  const toggle = (tab: TabType) =>
    setActiveTab(prev => (prev === tab ? null : tab));

  return (
    <>
      {/* ── Main Taskbar ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/98 backdrop-blur border-t border-primary/30 shadow-[0_-4px_30px_rgba(45,212,191,0.12)]">
        {/* Scrolling ticker */}
        <div className="overflow-hidden h-7 flex items-center border-b border-white/5">
          <div className="text-[9px] text-primary font-bold uppercase tracking-widest px-3 whitespace-nowrap border-r border-white/10 flex items-center gap-1">
            <Bell className="h-2.5 w-2.5" /> Live
          </div>
          <div className="flex-1 overflow-hidden">
            <motion.div
              className="flex gap-6 whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            >
              {[...upcoming, ...upcoming].map((evt, i) => (
                <span key={`${evt.id}-${i}`} className="text-[10px] text-slate-300 flex items-center gap-1.5">
                  {evt.emoji} <span className="font-medium">{evt.title}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">{formatEventDate(evt.date)}</span>
                  <span className="text-slate-700 mx-1">|</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 overflow-x-auto scrollbar-none">
          {/* Events */}
          <TabButton
            active={activeTab === 'events'}
            onClick={() => toggle('events')}
            icon={<Ticket className="h-3 w-3" />}
            label={`Events (${upcoming.length})`}
            color="text-primary border-primary/30 bg-primary/10"
          />
          {/* Floors */}
          <TabButton
            active={activeTab === 'floors'}
            onClick={() => toggle('floors')}
            icon={<Layers className="h-3 w-3" />}
            label="Explore Floors"
            color="text-blue-400 border-blue-400/30 bg-blue-400/10"
          />
          {/* Categories */}
          <TabButton
            active={activeTab === 'categories'}
            onClick={() => toggle('categories')}
            icon={<Tag className="h-3 w-3" />}
            label="Shop by Category"
            color="text-pink-400 border-pink-400/30 bg-pink-400/10"
          />

          {/* Quick event chips */}
          <div className="flex gap-1.5 ml-1 overflow-x-auto scrollbar-none">
            {upcoming.slice(0, 3).map(evt => (
              <button
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-white/10 text-[10px] text-slate-300 whitespace-nowrap transition"
              >
                {evt.emoji} <span className="hidden sm:inline">{evt.title.slice(0, 18)}{evt.title.length > 18 ? '…' : ''}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Slide-up Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed bottom-[62px] left-0 right-0 z-40 bg-slate-950/98 border-t border-primary/20 backdrop-blur max-h-[65vh] overflow-hidden flex flex-col"
          >
            <div className="flex-1 overflow-y-auto">

              {/* ── EVENTS TAB ── */}
              {activeTab === 'events' && (
                <div className="p-4">
                  <SectionHeader title="Upcoming Events" subtitle="Tap an event to see details & navigate" onClose={() => setActiveTab(null)} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                    {upcoming.map(evt => (
                      <motion.div
                        key={evt.id}
                        whileHover={{ scale: 1.015 }}
                        onClick={() => { setSelectedEvent(evt); setActiveTab(null); }}
                        className={`cursor-pointer p-4 rounded-xl border bg-slate-900 hover:bg-slate-800 transition ${evt.isFeatured ? 'border-primary/40' : 'border-white/8'}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-2xl">{evt.emoji}</span>
                          <Badge className={`text-[9px] border ${CATEGORY_COLORS[evt.category]}`}>{evt.category}</Badge>
                        </div>
                        <h3 className="font-bold text-white text-sm mb-1">{evt.title}</h3>
                        <p className="text-[11px] text-slate-400 mb-2 line-clamp-2">{evt.description}</p>
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><Calendar className="h-2.5 w-2.5 text-primary" />{formatEventDate(evt.date)}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><Clock className="h-2.5 w-2.5 text-primary" />{evt.time}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><MapPin className="h-2.5 w-2.5 text-primary" />{evt.venue}</div>
                        </div>
                        {evt.isFeatured && <div className="mt-1.5 text-[9px] text-primary font-bold">⭐ Featured</div>}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── FLOORS TAB ── */}
              {activeTab === 'floors' && (
                <div className="p-4">
                  <SectionHeader title="Explore by Floor" subtitle="Select a floor to see all stores" onClose={() => setActiveTab(null)} />
                  <div className="mt-3">
                    {/* Floor selector */}
                    <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-none pb-1">
                      {[1,2,3,4,5].map(f => (
                        <button
                          key={f}
                          onClick={() => setSelectedFloor(selectedFloor === f ? null : f)}
                          className={`flex flex-col items-center px-4 py-2.5 rounded-xl border transition shrink-0 min-w-[90px] ${
                            selectedFloor === f
                              ? 'bg-primary/15 border-primary/50 text-primary'
                              : 'bg-slate-800 border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <span className="text-xl mb-0.5">{FLOOR_INFO[f].emoji}</span>
                          <span className="text-[10px] font-bold">Floor {f}</span>
                          <span className="text-[9px] text-slate-400 text-center">{FLOOR_INFO[f].desc}</span>
                        </button>
                      ))}
                    </div>

                    {/* Store grid for selected floor */}
                    {selectedFloor && (
                      <div>
                        <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-2">
                          {FLOOR_INFO[selectedFloor].emoji} Floor {selectedFloor} — {FLOOR_INFO[selectedFloor].label}
                          <span className="text-[9px] text-slate-500">({floorStores(selectedFloor).length} stores)</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                          {floorStores(selectedFloor).map(store => (
                            <button
                              key={store.id}
                              onClick={() => { onNavigateToEvent?.(store.id, store.floor); setActiveTab(null); }}
                              className="flex items-center gap-2 p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/5 text-left transition"
                            >
                              <span className="text-sm">🏪</span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white truncate">{store.name}</div>
                                <div className="text-[9px] text-slate-400">{store.category ?? store.type}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* If nothing selected, show all floors summary */}
                    {!selectedFloor && (
                      <div className="space-y-2">
                        {[1,2,3,4,5].map(f => (
                          <button
                            key={f}
                            onClick={() => setSelectedFloor(f)}
                            className="w-full flex items-center gap-3 p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/5 transition text-left"
                          >
                            <span className="text-2xl">{FLOOR_INFO[f].emoji}</span>
                            <div className="flex-1">
                              <div className="text-sm font-semibold text-white">Floor {f} — {FLOOR_INFO[f].label}</div>
                              <div className="text-[10px] text-slate-400">{FLOOR_INFO[f].desc} • {floorStores(f).length} stores</div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-slate-500" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── CATEGORIES TAB ── */}
              {activeTab === 'categories' && (
                <div className="p-4">
                  <SectionHeader title="Shop by Category" subtitle="Find stores by what you're looking for" onClose={() => setActiveTab(null)} />
                  <div className="mt-3">
                    {/* Category chips */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {STORE_CATEGORIES.map(cat => (
                        <button
                          key={cat.key}
                          onClick={() => setSelectedCategory(selectedCategory === cat.key ? null : cat.key)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition ${
                            selectedCategory === cat.key
                              ? 'bg-primary/20 border-primary/50 text-primary'
                              : 'bg-slate-800 border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          {cat.emoji} {cat.label}
                          <span className="text-[9px] text-slate-500">({categoryStores(cat.key).length})</span>
                        </button>
                      ))}
                    </div>

                    {/* Stores list */}
                    {selectedCategory && (
                      <div>
                        <div className="text-xs font-semibold text-slate-300 mb-2">
                          {STORE_CATEGORIES.find(c => c.key === selectedCategory)?.emoji} {selectedCategory} Stores
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {categoryStores(selectedCategory).map(store => (
                            <button
                              key={store.id}
                              onClick={() => { onNavigateToEvent?.(store.id, store.floor); setActiveTab(null); }}
                              className="flex items-center gap-2 p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/5 text-left transition"
                            >
                              <span className="text-sm">🏪</span>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white truncate">{store.name}</div>
                                <div className="text-[9px] text-slate-400">Floor {store.floor}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Default — show all categories with counts */}
                    {!selectedCategory && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {STORE_CATEGORIES.map(cat => {
                          const count = categoryStores(cat.key).length;
                          if (count === 0) return null;
                          return (
                            <button
                              key={cat.key}
                              onClick={() => setSelectedCategory(cat.key)}
                              className="flex flex-col items-start p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/5 transition"
                            >
                              <span className="text-2xl mb-1">{cat.emoji}</span>
                              <div className="text-xs font-semibold text-white">{cat.label}</div>
                              <div className="text-[9px] text-slate-400">{count} stores</div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Event Detail Modal ── */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{selectedEvent.emoji}</span>
                <div className="flex items-center gap-2">
                  <Badge className={`border ${CATEGORY_COLORS[selectedEvent.category]}`}>{selectedEvent.category}</Badge>
                  <button onClick={() => setSelectedEvent(null)} className="p-1 hover:bg-white/10 rounded">
                    <X className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{selectedEvent.title}</h2>
              <p className="text-slate-400 text-sm mb-4">{selectedEvent.description}</p>
              <div className="space-y-2 mb-5">
                {[
                  { icon: Calendar, label:'Date',  val: formatEventDate(selectedEvent.date) },
                  { icon: Clock,    label:'Time',  val: selectedEvent.time },
                  { icon: MapPin,   label:'Venue', val: selectedEvent.venue },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex items-center gap-3 p-2.5 bg-white/5 rounded-lg">
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <div>
                      <div className="text-[9px] text-slate-500 uppercase">{label}</div>
                      <div className="text-sm text-white font-medium">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { onNavigateToEvent?.(selectedEvent.venueNodeId, selectedEvent.floor); setSelectedEvent(null); }}
                className="w-full py-3 rounded-xl bg-primary hover:bg-primary/80 text-black font-bold flex items-center justify-center gap-2"
              >
                <MapPin className="h-4 w-4" /> Navigate to Venue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Helper sub-components ──
function TabButton({ active, onClick, icon, label, color }: {
  active: boolean; onClick: () => void; icon: ReactNode; label: string; color: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold whitespace-nowrap transition ${
        active ? color + ' ring-1 ring-current/30' : 'bg-slate-800 text-slate-400 border-white/10 hover:border-white/30'
      }`}
    >
      {icon} {label}
    </button>
  );
}

function SectionHeader({ title, subtitle, onClose }: { title: string; subtitle: string; onClose: () => void }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h2 className="font-bold text-white">{title}</h2>
        <p className="text-[11px] text-slate-400">{subtitle}</p>
      </div>
      <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg">
        <X className="h-4 w-4 text-slate-400" />
      </button>
    </div>
  );
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
}