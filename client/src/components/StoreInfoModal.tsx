<<<<<<< HEAD
import { motion, AnimatePresence } from "framer-motion";
import { GraphNode } from "@/lib/dijkstra";
import { X, MapPin, Clock, Phone, Tag, Navigation, Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

interface StoreInfoModalProps {
  store: GraphNode | null;
  onClose: () => void;
  onNavigateTo: (nodeId: string) => void;
}

const STORE_DETAILS: Record<string, { hours: string; phone: string; description: string; tags: string[] }> = {
  'Apple Store':    { hours:'10AM–10PM', phone:'(555) 100-1001', description:'Official Apple retailer. Latest iPhones, Macs, iPads and Apple Watch.', tags:['Flagship','New iPhone 17 in stock'] },
  'Samsung':        { hours:'10AM–10PM', phone:'(555) 100-1002', description:'Latest Galaxy phones, tablets and smart home devices.', tags:['Electronics','Galaxy AI'] },
  'Gucci':          { hours:'10AM–9PM',  phone:'(555) 200-2001', description:'Italian luxury fashion house. Bags, clothing, accessories.', tags:['Luxury','New SS26 collection'] },
  'Louis Vuitton':  { hours:'10AM–9PM',  phone:'(555) 200-2002', description:'Iconic French luxury brand. Handbags, wallets, travel goods.', tags:['Luxury','Monogram Series'] },
  'Hamleys':        { hours:'10AM–10PM', phone:'(555) 300-3001', description:"World's most famous toy store. Toys, games, LEGO and more.", tags:['Kids','Summer Toys Sale'] },
  'KidZania':       { hours:'10AM–8PM',  phone:'(555) 300-3002', description:'Fun role-play city for kids. Over 60 activities!', tags:['Kids','Book in advance'] },
  "McDonald's":     { hours:'8AM–11PM',  phone:'(555) 400-4001', description:'Classic burgers, fries and Happy Meals for the whole family.', tags:['Food','New McSpicy Deluxe'] },
  'KFC':            { hours:'10AM–11PM', phone:'(555) 400-4002', description:'Finger lickin\' good fried chicken, wraps and combos.', tags:['Food','Streetwise Meal'] },
  'Starbucks':      { hours:'7AM–11PM',  phone:'(555) 400-4003', description:'Premium coffee, teas, refreshers and bakery items.', tags:['Cafe','Lavender Oat Latte'] },
  'PVR IMAX':       { hours:'Opens at 10AM', phone:'(555) 500-5001', description:'Giant IMAX screen with Dolby Atmos sound. Blockbusters weekly.', tags:['Cinema','Jurassic World 4 — NOW SHOWING'] },
  'PVR 4DX':        { hours:'Opens at 10AM', phone:'(555) 500-5002', description:'4D motion seats, wind, rain and scent effects!', tags:['Cinema','4DX Experience'] },
  'Event Arena':    { hours:'Event timings vary', phone:'(555) 300-3099', description:'Multi-purpose event space for concerts, carnivals, exhibitions and more.', tags:['Events','Kids Carnival — Jul 4'] },
};

const DEFAULT_DETAIL = { hours:'10AM–10PM', phone:'Contact mall', description:'A great shopping destination in MallNav.', tags:[] };

const CATEGORY_COLORS: Record<string, string> = {
  Electronics:'bg-blue-500/20 text-blue-300', Fashion:'bg-pink-500/20 text-pink-300',
  Luxury:'bg-yellow-500/20 text-yellow-300', Kids:'bg-green-500/20 text-green-300',
  Sports:'bg-orange-500/20 text-orange-300', 'Food & Beverage':'bg-lime-500/20 text-lime-300',
  Entertainment:'bg-purple-500/20 text-purple-300', Cinema:'bg-red-500/20 text-red-300',
  'Event Venue':'bg-amber-500/20 text-amber-300', Services:'bg-slate-500/20 text-slate-300',
};

export function StoreInfoModal({ store, onClose, onNavigateTo }: StoreInfoModalProps) {
  const { isFavorited, toggleFavorite } = useFavorites();
  if (!store) return null;

  const detail = STORE_DETAILS[store.name] ?? DEFAULT_DETAIL;
  const catColor = CATEGORY_COLORS[store.category ?? ''] ?? 'bg-slate-500/20 text-slate-300';

  return (
    <AnimatePresence>
      {store && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 16 }}
            onClick={e => e.stopPropagation()}
            className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">{store.name}</h2>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {store.category && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${catColor}`}>
                      {store.category}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <MapPin className="h-2.5 w-2.5" /> Floor {store.floor}
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => toggleFavorite(store.id)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <Heart className={`h-4 w-4 ${isFavorited(store.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                </button>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition">
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-400 mb-4">{detail.description}</p>

            {/* Tags */}
            {detail.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {detail.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full border border-primary/20">
                    <Tag className="h-2.5 w-2.5" /> {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Info rows */}
            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-500 uppercase">Hours</div>
                  <div className="text-xs text-white">{detail.hours}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-500 uppercase">Contact</div>
                  <div className="text-xs text-white">{detail.phone}</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => { onNavigateTo(store.id); onClose(); }}
              className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary/80 text-black font-bold text-sm transition flex items-center justify-center gap-2"
            >
              <Navigation className="h-4 w-4" /> Navigate Here
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
=======
import { motion, AnimatePresence } from "framer-motion";
import { GraphNode } from "@/lib/dijkstra";
import { X, MapPin, Clock, Phone, Tag, Navigation, Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

interface StoreInfoModalProps {
  store: GraphNode | null;
  onClose: () => void;
  onNavigateTo: (nodeId: string) => void;
}

const STORE_DETAILS: Record<string, { hours: string; phone: string; description: string; tags: string[] }> = {
  'Apple Store':    { hours:'10AM–10PM', phone:'(555) 100-1001', description:'Official Apple retailer. Latest iPhones, Macs, iPads and Apple Watch.', tags:['Flagship','New iPhone 17 in stock'] },
  'Samsung':        { hours:'10AM–10PM', phone:'(555) 100-1002', description:'Latest Galaxy phones, tablets and smart home devices.', tags:['Electronics','Galaxy AI'] },
  'Gucci':          { hours:'10AM–9PM',  phone:'(555) 200-2001', description:'Italian luxury fashion house. Bags, clothing, accessories.', tags:['Luxury','New SS26 collection'] },
  'Louis Vuitton':  { hours:'10AM–9PM',  phone:'(555) 200-2002', description:'Iconic French luxury brand. Handbags, wallets, travel goods.', tags:['Luxury','Monogram Series'] },
  'Hamleys':        { hours:'10AM–10PM', phone:'(555) 300-3001', description:"World's most famous toy store. Toys, games, LEGO and more.", tags:['Kids','Summer Toys Sale'] },
  'KidZania':       { hours:'10AM–8PM',  phone:'(555) 300-3002', description:'Fun role-play city for kids. Over 60 activities!', tags:['Kids','Book in advance'] },
  "McDonald's":     { hours:'8AM–11PM',  phone:'(555) 400-4001', description:'Classic burgers, fries and Happy Meals for the whole family.', tags:['Food','New McSpicy Deluxe'] },
  'KFC':            { hours:'10AM–11PM', phone:'(555) 400-4002', description:'Finger lickin\' good fried chicken, wraps and combos.', tags:['Food','Streetwise Meal'] },
  'Starbucks':      { hours:'7AM–11PM',  phone:'(555) 400-4003', description:'Premium coffee, teas, refreshers and bakery items.', tags:['Cafe','Lavender Oat Latte'] },
  'PVR IMAX':       { hours:'Opens at 10AM', phone:'(555) 500-5001', description:'Giant IMAX screen with Dolby Atmos sound. Blockbusters weekly.', tags:['Cinema','Jurassic World 4 — NOW SHOWING'] },
  'PVR 4DX':        { hours:'Opens at 10AM', phone:'(555) 500-5002', description:'4D motion seats, wind, rain and scent effects!', tags:['Cinema','4DX Experience'] },
  'Event Arena':    { hours:'Event timings vary', phone:'(555) 300-3099', description:'Multi-purpose event space for concerts, carnivals, exhibitions and more.', tags:['Events','Kids Carnival — Jul 4'] },
};

const DEFAULT_DETAIL = { hours:'10AM–10PM', phone:'Contact mall', description:'A great shopping destination in MallNav.', tags:[] };

const CATEGORY_COLORS: Record<string, string> = {
  Electronics:'bg-blue-500/20 text-blue-300', Fashion:'bg-pink-500/20 text-pink-300',
  Luxury:'bg-yellow-500/20 text-yellow-300', Kids:'bg-green-500/20 text-green-300',
  Sports:'bg-orange-500/20 text-orange-300', 'Food & Beverage':'bg-lime-500/20 text-lime-300',
  Entertainment:'bg-purple-500/20 text-purple-300', Cinema:'bg-red-500/20 text-red-300',
  'Event Venue':'bg-amber-500/20 text-amber-300', Services:'bg-slate-500/20 text-slate-300',
};

export function StoreInfoModal({ store, onClose, onNavigateTo }: StoreInfoModalProps) {
  const { isFavorited, toggleFavorite } = useFavorites();
  if (!store) return null;

  const detail = STORE_DETAILS[store.name] ?? DEFAULT_DETAIL;
  const catColor = CATEGORY_COLORS[store.category ?? ''] ?? 'bg-slate-500/20 text-slate-300';

  return (
    <AnimatePresence>
      {store && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 16 }}
            onClick={e => e.stopPropagation()}
            className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">{store.name}</h2>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {store.category && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${catColor}`}>
                      {store.category}
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <MapPin className="h-2.5 w-2.5" /> Floor {store.floor}
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => toggleFavorite(store.id)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <Heart className={`h-4 w-4 ${isFavorited(store.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                </button>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition">
                  <X className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-400 mb-4">{detail.description}</p>

            {/* Tags */}
            {detail.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {detail.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full border border-primary/20">
                    <Tag className="h-2.5 w-2.5" /> {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Info rows */}
            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-500 uppercase">Hours</div>
                  <div className="text-xs text-white">{detail.hours}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-500 uppercase">Contact</div>
                  <div className="text-xs text-white">{detail.phone}</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => { onNavigateTo(store.id); onClose(); }}
              className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary/80 text-black font-bold text-sm transition flex items-center justify-center gap-2"
            >
              <Navigation className="h-4 w-4" /> Navigate Here
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
}