<<<<<<< HEAD
export type EventCategory = 'Concert' | 'Festival' | 'Carnival' | 'Exhibition' | 'Sale' | 'Workshop' | 'Show';

export interface MallEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  venueNodeId: string;
  floor: number;
  category: EventCategory;
  emoji: string;
  isFeatured?: boolean;
}

export const mallEvents: MallEvent[] = [
  { id:'evt_1', title:'Summer Music Fest 2026', description:'Live performances by top indie bands and DJs. Food stalls, merchandise and fun for all ages!', date:'2026-06-15', time:'5:00 PM – 11:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Festival', emoji:'🎵', isFeatured:true },
  { id:'evt_2', title:'Rock Night Concert', description:'An electrifying night with live rock music. Get your tickets at the box office!', date:'2026-06-22', time:'7:00 PM – 11:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Concert', emoji:'🎸' },
  { id:'evt_3', title:'Kids Carnival & Fun Fair', description:'Magic shows, balloon artists, face painting, games, and prizes for children!', date:'2026-07-04', time:'11:00 AM – 8:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Carnival', emoji:'🎪', isFeatured:true },
  { id:'evt_4', title:'Fashion Week Showcase', description:'Top designers showcase their latest collections. Prizes for best-dressed visitors.', date:'2026-07-10', time:'3:00 PM – 9:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Exhibition', emoji:'👗' },
  { id:'evt_5', title:'Big Summer Sale', description:'Up to 70% off across 100+ stores! Exclusive deals and flash sales every hour.', date:'2026-06-28', time:'All Day (10 AM – 10 PM)', venue:'All Floors', venueNodeId:'f1_atrium', floor:1, category:'Sale', emoji:'🛍️', isFeatured:true },
  { id:'evt_6', title:'DJ Night — Neon Rave', description:'Glow-in-the-dark party with top DJs, neon lights and amazing light shows.', date:'2026-07-19', time:'8:00 PM – 1:00 AM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Concert', emoji:'🎧' },
  { id:'evt_7', title:'Food Festival — Taste of the World', description:'Cuisines from 20+ countries. Cooking demos, tastings and live performances.', date:'2026-08-02', time:'12:00 PM – 10:00 PM', venue:'Food Court, Floor 4', venueNodeId:'f4_atrium', floor:4, category:'Festival', emoji:'🍜', isFeatured:true },
  { id:'evt_8', title:'Movie Marathon Night', description:'Back-to-back blockbusters all night at PVR. Popcorn and combos at special prices.', date:'2026-08-09', time:'9:00 PM – 6:00 AM', venue:'PVR IMAX, Floor 5', venueNodeId:'f5_imax', floor:5, category:'Show', emoji:'🎬' },
];

export function getUpcomingEvents(): MallEvent[] {
  const today = new Date();
  return mallEvents
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getFeaturedEvents(): MallEvent[] {
  return mallEvents.filter(e => e.isFeatured);
}

export function formatEventDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    weekday:'short', day:'numeric', month:'short', year:'numeric'
  });
}

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  Concert:    'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Festival:   'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  Carnival:   'bg-pink-500/20   text-pink-300   border-pink-500/30',
  Exhibition: 'bg-blue-500/20   text-blue-300   border-blue-500/30',
  Sale:       'bg-red-500/20    text-red-300    border-red-500/30',
  Workshop:   'bg-green-500/20  text-green-300  border-green-500/30',
  Show:       'bg-orange-500/20 text-orange-300 border-orange-500/30',
=======
export type EventCategory = 'Concert' | 'Festival' | 'Carnival' | 'Exhibition' | 'Sale' | 'Workshop' | 'Show';

export interface MallEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  venueNodeId: string;
  floor: number;
  category: EventCategory;
  emoji: string;
  isFeatured?: boolean;
}

export const mallEvents: MallEvent[] = [
  { id:'evt_1', title:'Summer Music Fest 2026', description:'Live performances by top indie bands and DJs. Food stalls, merchandise and fun for all ages!', date:'2026-06-15', time:'5:00 PM – 11:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Festival', emoji:'🎵', isFeatured:true },
  { id:'evt_2', title:'Rock Night Concert', description:'An electrifying night with live rock music. Get your tickets at the box office!', date:'2026-06-22', time:'7:00 PM – 11:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Concert', emoji:'🎸' },
  { id:'evt_3', title:'Kids Carnival & Fun Fair', description:'Magic shows, balloon artists, face painting, games, and prizes for children!', date:'2026-07-04', time:'11:00 AM – 8:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Carnival', emoji:'🎪', isFeatured:true },
  { id:'evt_4', title:'Fashion Week Showcase', description:'Top designers showcase their latest collections. Prizes for best-dressed visitors.', date:'2026-07-10', time:'3:00 PM – 9:00 PM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Exhibition', emoji:'👗' },
  { id:'evt_5', title:'Big Summer Sale', description:'Up to 70% off across 100+ stores! Exclusive deals and flash sales every hour.', date:'2026-06-28', time:'All Day (10 AM – 10 PM)', venue:'All Floors', venueNodeId:'f1_atrium', floor:1, category:'Sale', emoji:'🛍️', isFeatured:true },
  { id:'evt_6', title:'DJ Night — Neon Rave', description:'Glow-in-the-dark party with top DJs, neon lights and amazing light shows.', date:'2026-07-19', time:'8:00 PM – 1:00 AM', venue:'Event Arena, Floor 3', venueNodeId:'f3_event_venue', floor:3, category:'Concert', emoji:'🎧' },
  { id:'evt_7', title:'Food Festival — Taste of the World', description:'Cuisines from 20+ countries. Cooking demos, tastings and live performances.', date:'2026-08-02', time:'12:00 PM – 10:00 PM', venue:'Food Court, Floor 4', venueNodeId:'f4_atrium', floor:4, category:'Festival', emoji:'🍜', isFeatured:true },
  { id:'evt_8', title:'Movie Marathon Night', description:'Back-to-back blockbusters all night at PVR. Popcorn and combos at special prices.', date:'2026-08-09', time:'9:00 PM – 6:00 AM', venue:'PVR IMAX, Floor 5', venueNodeId:'f5_imax', floor:5, category:'Show', emoji:'🎬' },
];

export function getUpcomingEvents(): MallEvent[] {
  const today = new Date();
  return mallEvents
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getFeaturedEvents(): MallEvent[] {
  return mallEvents.filter(e => e.isFeatured);
}

export function formatEventDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    weekday:'short', day:'numeric', month:'short', year:'numeric'
  });
}

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  Concert:    'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Festival:   'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  Carnival:   'bg-pink-500/20   text-pink-300   border-pink-500/30',
  Exhibition: 'bg-blue-500/20   text-blue-300   border-blue-500/30',
  Sale:       'bg-red-500/20    text-red-300    border-red-500/30',
  Workshop:   'bg-green-500/20  text-green-300  border-green-500/30',
  Show:       'bg-orange-500/20 text-orange-300 border-orange-500/30',
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
};