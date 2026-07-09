import { Graph, GraphNode, GraphEdge, getDistance } from './dijkstra';

const createNode = (
  id: string, x: number, y: number, floor: number,
  type: GraphNode['type'], name: string,
  category?: GraphNode['category'], hasEvent?: boolean
): GraphNode => ({ id, x, y, floor, type, name, category, hasEvent });

const nodes: GraphNode[] = [
  // ─────────────────────────────────────────────
  // FLOOR 1 — ELECTRONICS
  // ─────────────────────────────────────────────
  createNode('f1_j_north_outer', 500, 50,  1, 'junction', 'North Entrance'),
  createNode('f1_j_north_inner', 500, 150, 1, 'junction', 'North Hallway'),
  createNode('f1_j_south_outer', 500, 750, 1, 'junction', 'South Entrance'),
  createNode('f1_j_south_inner', 500, 650, 1, 'junction', 'South Hallway'),
  createNode('f1_j_west_outer',   50, 400, 1, 'junction', 'West Perimeter'),
  createNode('f1_j_west_inner',  250, 400, 1, 'junction', 'West Hallway'),
  createNode('f1_j_east_outer',  950, 400, 1, 'junction', 'East Perimeter'),
  createNode('f1_j_east_inner',  750, 400, 1, 'junction', 'East Hallway'),
  createNode('f1_atrium',        500, 400, 1, 'junction', 'Central Atrium'),
  createNode('f1_j_nw',          350, 250, 1, 'junction', 'NW Corridor'),
  createNode('f1_j_ne',          650, 250, 1, 'junction', 'NE Corridor'),
  createNode('f1_j_sw',          350, 550, 1, 'junction', 'SW Corridor'),
  createNode('f1_j_se',          650, 550, 1, 'junction', 'SE Corridor'),

  // Stores — Electronics
  createNode('f1_apple',     350, 150, 1, 'store', 'Apple Store',  'Electronics'),
  createNode('f1_samsung',   650, 150, 1, 'store', 'Samsung',      'Electronics'),
  createNode('f1_microsoft', 250, 150, 1, 'store', 'Microsoft',    'Electronics'),
  createNode('f1_sony',      340, 260, 1, 'store', 'Sony',         'Electronics'),
  createNode('f1_bose',      650, 260, 1, 'store', 'Bose',         'Electronics'),
  createNode('f1_dell',      750, 150, 1, 'store', 'Dell',         'Electronics'),

  // Stores — Sports / Fashion
  createNode('f1_zara',   350, 650, 1, 'store', 'Zara',   'Fashion'),
  createNode('f1_hm',     650, 650, 1, 'store', 'H&M',    'Fashion'),
  createNode('f1_nike',   350, 560, 1, 'store', 'Nike',   'Sports'),
  createNode('f1_adidas', 690, 570, 1, 'store', 'Adidas', 'Sports'),
  createNode('f1_uniglo', 250, 650, 1, 'store', 'Uniqlo', 'Fashion'),
  createNode('f1_gap',    750, 650, 1, 'store', 'Gap',    'Fashion'),

  // Services F1
  createNode('f1_elev',       550, 410, 1, 'elevator',       'Central Elevator'),
  createNode('f1_stairs',     450, 410, 1, 'stairs',         'Grand Stairs'),
  createNode('f1_restroom_1', 800, 400, 1, 'restroom',       'Restrooms L1'),
  createNode('f1_emer_1',     850, 700, 1, 'emergency_exit', 'Fire Exit A'),
  createNode('f1_emer_2',     150, 100, 1, 'emergency_exit', 'Fire Exit B'),

  // ─────────────────────────────────────────────
  // FLOOR 2 — LUXURY
  // ─────────────────────────────────────────────
  createNode('f2_atrium',         500, 400, 2, 'junction', 'Upper Atrium'),
  createNode('f2_j_luxury_main',  500, 250, 2, 'junction', 'Luxury Central'),
  createNode('f2_j_luxury_west',  350, 250, 2, 'junction', 'Luxury West'),
  createNode('f2_j_luxury_east',  650, 250, 2, 'junction', 'Luxury East'),
  createNode('f2_j_ent_main',     850, 400, 2, 'junction', 'Entertainment Hub'),
  createNode('f2_j_food_main',    150, 400, 2, 'junction', 'Dining Plaza'),
  createNode('f2_j_services',     500, 550, 2, 'junction', 'Service Corridor'),

  createNode('f2_gucci',   290, 250, 2, 'store', 'Gucci',         'Luxury'),
  createNode('f2_lv',      700, 250, 2, 'store', 'Louis Vuitton', 'Luxury'),
  createNode('f2_prada',   300, 150, 2, 'store', 'Prada',         'Luxury'),
  createNode('f2_rolex',   700, 150, 2, 'store', 'Rolex',         'Luxury'),
  createNode('f2_hermes',  400, 150, 2, 'store', 'Hermès',        'Luxury'),
  createNode('f2_cartier', 600, 150, 2, 'store', 'Cartier',       'Luxury'),
  createNode('f2_cinema',  850, 300, 2, 'store', 'Grand Cinema',  'Entertainment'),
  createNode('f2_arcade',  850, 500, 2, 'store', 'Cyber Arcade',  'Entertainment'),
  createNode('f2_lego',    750, 400, 2, 'store', 'LEGO Store',    'Kids'),
  createNode('f2_food',    250, 400, 2, 'store', 'Food Court',    'Food & Beverage'),
  createNode('f2_starbucks',150, 500, 2, 'store', 'Starbucks',   'Food & Beverage'),
  createNode('f2_shake',   150, 300, 2, 'store', 'Shake Shack',  'Food & Beverage'),

  createNode('f2_elev',       550, 410, 2, 'elevator',       'Central Elevator'),
  createNode('f2_stairs',     450, 410, 2, 'stairs',         'Grand Stairs'),
  createNode('f2_restroom_2', 500, 600, 2, 'restroom',       'Restrooms L2'),
  createNode('f2_emer_3',     800, 150, 2, 'emergency_exit', 'Fire Exit C'),
  createNode('f2_emer_4',     250, 550, 2, 'emergency_exit', 'Fire Exit D'),

  // ─────────────────────────────────────────────
  // FLOOR 3 — KIDS & FAMILY + EVENT VENUE
  // ─────────────────────────────────────────────
  createNode('f3_atrium',    500, 400, 3, 'junction', 'Family Atrium'),
  createNode('f3_j_north',   500, 200, 3, 'junction', 'North Wing F3'),
  createNode('f3_j_south',   500, 600, 3, 'junction', 'South Wing F3'),
  createNode('f3_j_west',    250, 400, 3, 'junction', 'West Wing F3'),
  createNode('f3_j_east',    750, 400, 3, 'junction', 'East Wing F3'),

  // Kids stores
  createNode('f3_hamleys',    200, 150, 3, 'store', 'Hamleys',       'Kids'),
  createNode('f3_babydior',   400, 150, 3, 'store', 'Baby Dior',     'Kids'),
  createNode('f3_mothercare', 600, 150, 3, 'store', 'Mothercare',    'Kids'),
  createNode('f3_firstcry',   800, 150, 3, 'store', 'FirstCry',      'Kids'),
  createNode('f3_kidzania',   200, 400, 3, 'store', 'KidZania',      'Kids'),
  createNode('f3_carters',    150, 600, 3, 'store', "Carter's",      'Kids'),
  createNode('f3_chickfil',   350, 600, 3, 'store', 'Chicco',        'Kids'),

  // Fashion / Sports
  createNode('f3_puma',       800, 300, 3, 'store', 'Puma',          'Sports'),
  createNode('f3_reebok',     850, 500, 3, 'store', 'Reebok',        'Sports'),
  createNode('f3_levis',      650, 600, 3, 'store', "Levi's",        'Fashion'),
  createNode('f3_max',        800, 600, 3, 'store', 'Max Fashion',   'Fashion'),

  // 🎪 EVENT VENUE — the special place your maam asked for!
  createNode('f3_event_venue', 500, 400, 3, 'event_venue', '🎪 Event Arena', 'Event Venue', true),

  // Services F3
  createNode('f3_elev',       550, 410, 3, 'elevator',       'Central Elevator'),
  createNode('f3_stairs',     450, 410, 3, 'stairs',         'Grand Stairs'),
  createNode('f3_restroom_3', 100, 400, 3, 'restroom',       'Restrooms L3'),
  createNode('f3_emer_5',     900, 150, 3, 'emergency_exit', 'Fire Exit E'),

  // ─────────────────────────────────────────────
  // FLOOR 4 — FOOD COURT
  // ─────────────────────────────────────────────
  createNode('f4_atrium',    500, 400, 4, 'junction', 'Food Atrium'),
  createNode('f4_j_north',   500, 200, 4, 'junction', 'North Food Wing'),
  createNode('f4_j_south',   500, 600, 4, 'junction', 'South Food Wing'),
  createNode('f4_j_west',    250, 400, 4, 'junction', 'West Food Wing'),
  createNode('f4_j_east',    750, 400, 4, 'junction', 'East Food Wing'),

  createNode('f4_mcdonalds', 200, 150, 4, 'store', "McDonald's",    'Food & Beverage'),
  createNode('f4_kfc',       400, 150, 4, 'store', 'KFC',           'Food & Beverage'),
  createNode('f4_dominos',   600, 150, 4, 'store', "Domino's",      'Food & Beverage'),
  createNode('f4_subway',    800, 150, 4, 'store', 'Subway',        'Food & Beverage'),
  createNode('f4_pizzahut',  150, 300, 4, 'store', 'Pizza Hut',     'Food & Beverage'),
  createNode('f4_burgerking',850, 300, 4, 'store', 'Burger King',   'Food & Beverage'),
  createNode('f4_pandaexpress',150,500, 4, 'store', 'Panda Express', 'Food & Beverage'),
  createNode('f4_tacobell',  850, 500, 4, 'store', 'Taco Bell',     'Food & Beverage'),
  createNode('f4_starbucks', 200, 650, 4, 'store', 'Starbucks',     'Food & Beverage'),
  createNode('f4_coldstone', 400, 650, 4, 'store', 'Cold Stone',    'Food & Beverage'),
  createNode('f4_chaayos',   600, 650, 4, 'store', 'Chaayos',       'Food & Beverage'),
  createNode('f4_haldirams', 800, 650, 4, 'store', "Haldiram's",    'Food & Beverage'),

  // Central seating
  createNode('f4_seating',   500, 400, 4, 'junction', 'Food Court Seating'),

  // Services F4
  createNode('f4_elev',       550, 410, 4, 'elevator',       'Central Elevator'),
  createNode('f4_stairs',     450, 410, 4, 'stairs',         'Grand Stairs'),
  createNode('f4_restroom_4', 500, 730, 4, 'restroom',       'Restrooms L4'),
  createNode('f4_emer_6',     900, 400, 4, 'emergency_exit', 'Fire Exit F'),

  // ─────────────────────────────────────────────
  // FLOOR 5 — PVR CINEMAS
  // ─────────────────────────────────────────────
  createNode('f5_atrium',    500, 400, 5, 'junction', 'PVR Lobby'),
  createNode('f5_j_north',   500, 200, 5, 'junction', 'Screen Wing North'),
  createNode('f5_j_south',   500, 600, 5, 'junction', 'Screen Wing South'),
  createNode('f5_j_west',    250, 400, 5, 'junction', 'Box Office West'),
  createNode('f5_j_east',    750, 400, 5, 'junction', 'Concession East'),

  // PVR Screens
  createNode('f5_pvr1',  200, 150, 5, 'store', 'PVR Screen 1',  'Cinema'),
  createNode('f5_pvr2',  400, 150, 5, 'store', 'PVR Screen 2',  'Cinema'),
  createNode('f5_pvr3',  600, 150, 5, 'store', 'PVR Screen 3',  'Cinema'),
  createNode('f5_pvr4',  800, 150, 5, 'store', 'PVR Screen 4',  'Cinema'),
  createNode('f5_pvr5',  200, 600, 5, 'store', 'PVR Screen 5',  'Cinema'),
  createNode('f5_pvr6',  400, 600, 5, 'store', 'PVR Screen 6',  'Cinema'),
  createNode('f5_imax',  600, 600, 5, 'store', 'PVR IMAX',      'Cinema'),
  createNode('f5_4dx',   800, 600, 5, 'store', 'PVR 4DX',       'Cinema'),

  // PVR Services
  createNode('f5_boxoffice',  150, 400, 5, 'store', 'Box Office',    'Services'),
  createNode('f5_concession', 850, 400, 5, 'store', 'Concessions',   'Food & Beverage'),
  createNode('f5_lounge',     500, 250, 5, 'store', 'PVR Lounge',    'Entertainment'),

  // Services F5
  createNode('f5_elev',       550, 410, 5, 'elevator',       'Central Elevator'),
  createNode('f5_stairs',     450, 410, 5, 'stairs',         'Grand Stairs'),
  createNode('f5_restroom_5', 500, 730, 5, 'restroom',       'Restrooms L5'),
  createNode('f5_emer_7',     100, 400, 5, 'emergency_exit', 'Fire Exit G'),
];

// ─────────────────────────────────────────────
// EDGE HELPERS
// ─────────────────────────────────────────────
const createEdge = (source: string, target: string, type: GraphEdge['type'] = 'walking'): GraphEdge => {
  const nodeA = nodes.find(n => n.id === source);
  const nodeB = nodes.find(n => n.id === target);
  if (!nodeA || !nodeB) return { source, target, weight: Infinity };
  return { source, target, type, weight: getDistance(nodeA, nodeB) };
};

const edges: GraphEdge[] = [
  // ── F1 SKELETON ──
  createEdge('f1_j_north_outer', 'f1_j_north_inner'),
  createEdge('f1_j_north_inner', 'f1_atrium'),
  createEdge('f1_j_south_outer', 'f1_j_south_inner'),
  createEdge('f1_j_south_inner', 'f1_atrium'),
  createEdge('f1_j_west_outer',  'f1_j_west_inner'),
  createEdge('f1_j_west_inner',  'f1_atrium'),
  createEdge('f1_j_east_outer',  'f1_j_east_inner'),
  createEdge('f1_j_east_inner',  'f1_atrium'),

  createEdge('f1_j_north_inner', 'f1_j_nw'),
  createEdge('f1_j_north_inner', 'f1_j_ne'),
  createEdge('f1_j_south_inner', 'f1_j_sw'),
  createEdge('f1_j_south_inner', 'f1_j_se'),
  createEdge('f1_j_nw', 'f1_j_west_inner'),
  createEdge('f1_j_ne', 'f1_j_east_inner'),
  createEdge('f1_j_sw', 'f1_j_west_inner'),
  createEdge('f1_j_se', 'f1_j_east_inner'),

  createEdge('f1_j_nw', 'f1_apple'),
  createEdge('f1_j_nw', 'f1_sony'),
  createEdge('f1_j_nw', 'f1_microsoft'),
  createEdge('f1_j_ne', 'f1_samsung'),
  createEdge('f1_j_ne', 'f1_bose'),
  createEdge('f1_j_ne', 'f1_dell'),
  createEdge('f1_j_sw', 'f1_zara'),
  createEdge('f1_j_sw', 'f1_nike'),
  createEdge('f1_j_sw', 'f1_uniglo'),
  createEdge('f1_j_se', 'f1_hm'),
  createEdge('f1_j_se', 'f1_adidas'),
  createEdge('f1_j_se', 'f1_gap'),

  createEdge('f1_atrium', 'f1_elev'),
  createEdge('f1_atrium', 'f1_stairs'),
  createEdge('f1_atrium', 'f1_restroom_1'),
  createEdge('f1_atrium', 'f1_emer_1'),
  createEdge('f1_atrium', 'f1_emer_2'),
  createEdge('f1_atrium', 'f1_j_west_inner'),
  createEdge('f1_atrium', 'f1_j_east_inner'),
  createEdge('f1_samsung', 'f1_bose'),
  createEdge('f1_adidas', 'f1_j_east_inner'),
  createEdge('f1_j_east_inner', 'f1_restroom_1'),

  // ── F2 SKELETON ──
  createEdge('f2_atrium', 'f2_j_luxury_main'),
  createEdge('f2_atrium', 'f2_j_ent_main'),
  createEdge('f2_atrium', 'f2_j_food_main'),
  createEdge('f2_atrium', 'f2_j_services'),
  createEdge('f2_j_luxury_main', 'f2_j_luxury_west'),
  createEdge('f2_j_luxury_main', 'f2_j_luxury_east'),
  createEdge('f2_j_luxury_west', 'f2_gucci'),
  createEdge('f2_j_luxury_west', 'f2_prada'),
  createEdge('f2_j_luxury_west', 'f2_hermes'),
  createEdge('f2_j_luxury_east', 'f2_lv'),
  createEdge('f2_j_luxury_east', 'f2_rolex'),
  createEdge('f2_j_luxury_east', 'f2_cartier'),
  createEdge('f2_j_ent_main', 'f2_cinema'),
  createEdge('f2_j_ent_main', 'f2_arcade'),
  createEdge('f2_j_ent_main', 'f2_lego'),
  createEdge('f2_j_food_main', 'f2_food'),
  createEdge('f2_j_food_main', 'f2_starbucks'),
  createEdge('f2_j_food_main', 'f2_shake'),
  createEdge('f2_j_services', 'f2_restroom_2'),
  createEdge('f2_atrium', 'f2_elev'),
  createEdge('f2_atrium', 'f2_stairs'),
  createEdge('f2_atrium', 'f2_emer_3'),
  createEdge('f2_atrium', 'f2_emer_4'),
  createEdge('f2_atrium', 'f2_food'),
  createEdge('f2_atrium', 'f2_lego'),
  createEdge('f2_atrium', 'f2_lv'),
  createEdge('f2_lv', 'f2_emer_3'),
  createEdge('f2_cinema', 'f2_emer_3'),
  createEdge('f2_food', 'f2_emer_4'),

  // ── F3 SKELETON ──
  createEdge('f3_atrium', 'f3_j_north'),
  createEdge('f3_atrium', 'f3_j_south'),
  createEdge('f3_atrium', 'f3_j_west'),
  createEdge('f3_atrium', 'f3_j_east'),
  createEdge('f3_j_north', 'f3_hamleys'),
  createEdge('f3_j_north', 'f3_babydior'),
  createEdge('f3_j_north', 'f3_mothercare'),
  createEdge('f3_j_north', 'f3_firstcry'),
  createEdge('f3_j_west',  'f3_kidzania'),
  createEdge('f3_j_south', 'f3_carters'),
  createEdge('f3_j_south', 'f3_chickfil'),
  createEdge('f3_j_south', 'f3_levis'),
  createEdge('f3_j_south', 'f3_max'),
  createEdge('f3_j_east',  'f3_puma'),
  createEdge('f3_j_east',  'f3_reebok'),
  createEdge('f3_atrium',  'f3_event_venue'),
  createEdge('f3_atrium',  'f3_elev'),
  createEdge('f3_atrium',  'f3_stairs'),
  createEdge('f3_atrium',  'f3_restroom_3'),
  createEdge('f3_atrium',  'f3_emer_5'),

  // ── F4 SKELETON ──
  createEdge('f4_atrium', 'f4_j_north'),
  createEdge('f4_atrium', 'f4_j_south'),
  createEdge('f4_atrium', 'f4_j_west'),
  createEdge('f4_atrium', 'f4_j_east'),
  createEdge('f4_atrium', 'f4_seating'),
  createEdge('f4_j_north', 'f4_mcdonalds'),
  createEdge('f4_j_north', 'f4_kfc'),
  createEdge('f4_j_north', 'f4_dominos'),
  createEdge('f4_j_north', 'f4_subway'),
  createEdge('f4_j_west',  'f4_pizzahut'),
  createEdge('f4_j_west',  'f4_pandaexpress'),
  createEdge('f4_j_east',  'f4_burgerking'),
  createEdge('f4_j_east',  'f4_tacobell'),
  createEdge('f4_j_south', 'f4_starbucks'),
  createEdge('f4_j_south', 'f4_coldstone'),
  createEdge('f4_j_south', 'f4_chaayos'),
  createEdge('f4_j_south', 'f4_haldirams'),
  createEdge('f4_atrium', 'f4_elev'),
  createEdge('f4_atrium', 'f4_stairs'),
  createEdge('f4_atrium', 'f4_restroom_4'),
  createEdge('f4_atrium', 'f4_emer_6'),

  // ── F5 SKELETON ──
  createEdge('f5_atrium', 'f5_j_north'),
  createEdge('f5_atrium', 'f5_j_south'),
  createEdge('f5_atrium', 'f5_j_west'),
  createEdge('f5_atrium', 'f5_j_east'),
  createEdge('f5_j_north', 'f5_pvr1'),
  createEdge('f5_j_north', 'f5_pvr2'),
  createEdge('f5_j_north', 'f5_pvr3'),
  createEdge('f5_j_north', 'f5_pvr4'),
  createEdge('f5_j_north', 'f5_lounge'),
  createEdge('f5_j_south', 'f5_pvr5'),
  createEdge('f5_j_south', 'f5_pvr6'),
  createEdge('f5_j_south', 'f5_imax'),
  createEdge('f5_j_south', 'f5_4dx'),
  createEdge('f5_j_west',  'f5_boxoffice'),
  createEdge('f5_j_east',  'f5_concession'),
  createEdge('f5_atrium',  'f5_elev'),
  createEdge('f5_atrium',  'f5_stairs'),
  createEdge('f5_atrium',  'f5_restroom_5'),
  createEdge('f5_atrium',  'f5_emer_7'),

  // ── VERTICAL (Elevator + Stairs chain all floors) ──
  createEdge('f1_elev', 'f2_elev', 'elevator'),
  createEdge('f2_elev', 'f3_elev', 'elevator'),
  createEdge('f3_elev', 'f4_elev', 'elevator'),
  createEdge('f4_elev', 'f5_elev', 'elevator'),

  createEdge('f1_stairs', 'f2_stairs', 'stairs'),
  createEdge('f2_stairs', 'f3_stairs', 'stairs'),
  createEdge('f3_stairs', 'f4_stairs', 'stairs'),
  createEdge('f4_stairs', 'f5_stairs', 'stairs'),
];

export const mallGraph: Graph = { nodes, edges };