// The shapes that the whole game shares. Types only: nothing here reaches the built game.
export type Power = 'leap' | 'charge' | 'mask' | 'coat' | 'cling' | 'dive' | 'wings' | 'paint';
export type Panel = [title: string, text: string, pictures?: string[]];            // one story panel
export type Pt = [x: number, y: number];
export type Box4 = [x: number, y: number, w: number, h: number];
export type Area = { from: number; to: number };
export type Rect = { x: number; y: number; w: number; h: number };
export type Rank = number;                       // 0 easy, 1 normal, 2 hard
export type See = (x: number, w?: number) => boolean;                              // is this part of the world on screen?
export type Paint = () => unknown;
export type Fill = string | CanvasGradient | CanvasPattern;
export type Picture = HTMLCanvasElement;
export type Ctx = CanvasRenderingContext2D;
export type Colours = [dark: string, middle: string, light: string];

/* ---- Level data, in tiles. See the files in levels/ ---- */
export type BossKind = 'bandar' | 'gaida' | 'lakhey' | 'chituwa' | 'habre' | 'danphe' | 'saras' | 'hatti';
export type FoeKind = 'monkey' | 'buffalo' | 'boar' | 'croc' | 'pigeon' | 'tempo' | 'naur' | 'giddha' | 'kukur' | 'yak' | 'juka' | 'salak' | 'bagh' | 'bat' | 'kasturi' | 'bhalu' | 'haans'
  | 'nilgai' | 'matikore' | 'dumsi' | 'mayur' | 'hans' | 'boka' | 'rohu';
export type RideKind = 'lotus' | 'cart' | 'crane';
export type Look = {
  backdrop: string; campTree: string; ground: string[]; grass: string[]; water: string[];
  [detail: string]: unknown;
};
export type Music = { step: number; root: number; notes: (number | undefined)[]; [detail: string]: unknown };
export type FoeData = { kind: FoeKind; x: number; a?: number; b?: number; y?: number; throws?: boolean | number; nap?: boolean | number };
export type BossData = { kind: BossKind; name: string; won: string; from: number; to: number; x: number; y: number; hp: number; tip: string };
export type WindData = [x: number, y: number, w: number, h: number, way?: string, gust?: number, lull?: number];
export type Chasm = { from: number; to?: number; depth: number };
export type Bridge = { x: number; y: number; planks: number; flat?: boolean | number; snow?: boolean | number; ice?: boolean | number; brick?: boolean | number; [detail: string]: unknown };
export type Storm = Area & { calm: number; warn: number; last: number; was?: string };
export type FairMove = { dx?: number; dy?: number; time?: number; lag?: number };
export type Cable = { x1: number; x2: number; y: number; ground: number; trees?: boolean; lights?: boolean };
export type LevelData = {
  id?: string; name: string; intro?: string; stage?: string; about?: string; look?: Partial<Look>; music?: Music;
  after?: Panel[]; brief?: Panel; job?: { pay: number; text: string }; power?: Power; needs?: Power; needsFund?: boolean;
  width: number; water: number; finish: number; summitFlag: { x: number; y: number; khada?: boolean };
  solids: [x: number, w: number, y: number, style?: string][]; camps: Pt[]; foes: FoeData[]; boss?: BossData;
  marigolds: [x: number, y: number, n: number, arc?: number][]; marigoldColumns?: [x: number, y: number, n: number][]; pickups: [kind: string, x: number, y: number][];
  tips: [from: number, to: number, text: string][]; scenery: [kind: string, x: number, y: number, size?: number][]; people?: [kind: string, x: number, y: number][];
  blocks?: [x: number, y: number, w: number, h: number, style: string, id?: string][]; ledges?: [x: number, y: number, w: number, legs?: number, style?: string][];
  boats?: [from: number, to: number, speed: number, color: string, y?: number][]; belts?: [x: number, y: number, w: number, v: number, style?: string][]; bridge?: Bridge | Bridge[]; cable?: Cable;
  rings?: [x: number, y: number, dx?: number, dy?: number, time?: number, lag?: number][]; awnings?: [x: number, y: number, w: number, open?: number, shut?: number, lag?: number][];
  wheels?: [x: number, y: number, id: string, time: number][]; winds?: WindData[]; bees?: Box4[];
  logs?: [from: number, to: number, speed: number, n?: number][]; drops?: [x: number, y: number, w: number][];
  drums?: [x: number, y: number, r: number, trays: number, time: number, lag?: number][]; swings?: [x: number, y: number, w: number, rope: number, arc: number, time: number, lag?: number][];
  rides?: [kind: RideKind, x: number, y: number, ...more: number[]][]; lamps?: [x: number, y: number, id?: string, time?: number][]; lanterns?: Pt[];
  fair?: [kind: string, x: number, y: number, w: number, move: FairMove][]; bigwheels?: [x: number, y: number, r: number, n: number, time: number][]; wheelfoot?: number; swingfoot?: number;
  swingboats?: [x: number, y: number, long: number, reach: number, time: number, w?: number, lag?: number][]; blooms?: [kind: string, x: number, y: number, w: number, open: number, shut: number, lag?: number][];
  secret?: { cave?: boolean; style?: string; areas: Box4[] }; chasm?: Chasm | Chasm[]; flood?: { top: number; time: [low: number, rise: number, high: number, sink: number] };
  rockfall?: Area & { below: number; x: number; y: number; stop: number; every: number; snow?: boolean; thorn?: boolean }; avalanche?: Area & { start: number; speed: number };
  icicles?: Pt[]; hail?: Storm; whiteout?: Storm; dust?: Area & { gust: number; lull: number }; fog?: Area & { clear: number; thick: number }; mirror?: { still: number; stir: number };
  carry?: { x: number; y: number; text: string }; gate?: string; smooth?: boolean; practice?: boolean; teach?: { bJ?: number; bH?: number }; done?: Panel; gliders?: boolean;
  poles?: [x: number, y: number, h: number][]; prayerFlags?: [x: number, y: number, x2: number, y2: number, sag: number][]; garlands?: [x: number, y: number, x2: number, y2: number, sag: number, kind?: number][];
  ropes?: [x: number, y: number, x2: number, y2: number, sag?: number][]; mists?: [x: number, y: number, w: number][]; phantoms?: [x: number, y: number, w: number][];
  halls?: Box4[]; rooms?: Box4[]; chambers?: Box4[]; icecaves?: Box4[]; hollows?: Box4[];
  lost?: Pt[]; who?: string;                     // only on the map of a side job
};
export type Stage = LevelData & { id: string; look: Look };
export type World = Stage & { intro: string; stages: Stage[] };

/* ---- Live objects, in pixels. Flags are 0 or 1 where the rules do sums with them ---- */
export type Solid = Rect & { style?: string; slick?: boolean; block?: number; id?: string; k?: number; y0?: number; smash?: boolean; crust?: boolean; gone?: number; lamps?: Lamp[]; was?: boolean };
export type Block = Solid & { block: number; style: string; k: number; y0: number };
// Anything that can be stood on and fallen through from below: ledges, awnings, boats, belts, planks, rides and gear.
export type Platform = Rect & {
  style?: string; legs?: number; beat?: [open: number, shut?: number, lag?: number] | 0; awning?: number; k?: number; o?: number; last?: number; dy?: number; v?: number;
  boat?: number; belt?: number; plank?: number; gear?: number; ride?: number; kind?: string; t?: number;
};
export type Awning = Platform & { k: number };
export type Boat = Platform & { v: number; a: number; b: number; s: number; dir: number; color: string; log?: number; sink?: number; yak?: boolean; elephant?: boolean; rath?: boolean; tuin?: boolean; floe?: boolean };
export type Plank = Platform & { t: number; dy: number; hold?: number; drop?: number };
export type Ring = { x: number; y: number; x0: number; y0: number; dx: number; dy: number; time: number; lag: number; kite: boolean };
export type Wheel = { x: number; y: number; id: string; time: number; t: number; a: number };
export type Wind = Rect & { up: boolean; steam: boolean; west: boolean; gust?: number; lull?: number; was?: number };
export type Lamp = { x: number; y: number; id?: string; time?: number; t: number; k: number };
export type Gear = Platform & { v: number; cx: number; cy: number; r: number; time: number; lag: number; swing?: number; tray?: number; drum?: number; arc?: number };
export type Ride = Platform & { kind: RideKind; x0: number; y0: number; deep: number; dy: number; v: number; s: string; t: number; u: number; dir: number; turn: number; on: number;
  drift: number; time: number; lag: number; x1: number; y1: number; speed: number };
export type Fair = Platform & { kind: string; v: number; dy: number; at: (t: number) => Pt; i?: number; px?: number; py?: number; bloom?: number; open?: number; shut?: number; lag?: number; k?: number; warn?: boolean };
export type Icicle = Rect & { y0: number; vy: number; s: string; t: number };
export type Level = {
  data: Stage; width: number; water: number; finish: number; solids: Solid[]; ground: Solid[]; blocks: Block[]; bees: Rect[]; ledges: Platform[]; awnings: Awning[]; boats: Boat[]; belts: Platform[];
  bridges: Bridge[]; planks: Plank[]; rings: Ring[]; wheels: Wheel[]; winds: Wind[]; camps: { x: number; y: number }[]; gear: Gear[]; lanterns: { x: number; y: number; on: number }[];
  secret?: { cave?: boolean; style?: string; seen: number; areas: Rect[] }; rides: Ride[]; lamps: Lamp[]; fair: Fair[]; oneWay: Platform[]; ice: Icicle[];
};
export type Player = Rect & {
  load: number; vx: number; vy: number; f: number; g: number; ride: Platform | null; coy: number; buf: number; wall: number; wd: number; wt: number; lock: number; inv: number; tea: number; cut: number; run: number;
  hook: Ring | null; L: number; last: Ring | null; lt: number; leap: number; dash: number; rest: number; glide: number; dive: number; icy: number; paint: number; last0: Solid | null; x0: number; mv?: number;
  a: Pose;
};
export type Pose = { face: number; lean: number; sq: number; sway: number; swayV: number; air: number; skid: number; hurt: number; speed: number; dust: number; step?: number };   // animation only
export type Foe = Rect & {
  kind: FoeKind; a: number; b: number; vx: number; vy: number; d: number; s: string; t: number; rest: number; gait: number; look: number; on: number; throws?: boolean | number;
  home: number; u: number; deep: number; floor: number; out?: number; spin: number; nap?: boolean | number; past?: number; fish?: number; hx?: number; hy?: number;                            // hx, hy: the hand of a monkey that throws
};
export type Wave = Rect & { d: number; dead?: number };
export type Boss = Rect & {
  kind: BossKind; ground: number; lo: number; hi: number; hp: number; max: number; s: string; t: number; d: number; vx: number; vy: number; shots: number; leaps: number; runs: number; gait: number; retreat: number;
  waves: Wave[]; sq: number; spin: number; on: number; beaten: number; hurts?: number; hidden?: number | boolean; mask?: Mask | null; pools?: Pool[]; tell?: number | boolean;
  tx: number; ty: number; sx: number; sy: number; mark: number; marked: number; stuck: number; bow: number; gone: number;
};
export type Mask = { x: number; y: number; vx: number; vy: number; [detail: string]: number };
export type Pool = { x: number; w: number; t?: number; kind?: string; from?: number; to?: number; [detail: string]: number | string | undefined };
export type Rock = Rect & { vx: number; vy: number; a: number; dead?: number };
export type Fruit = Rect & { vx: number; vy: number; dead?: number; feather?: number; paint?: string };
export type Item = { k: string; x: number; y: number; on: number };
export type Bit = { x: number; y: number; vx: number; vy: number; c: string; t: number; r: number; g: number; slow?: number; puff?: number; petal?: number; a?: number };
export type Pop = { x: number; y: number; s: string; t: number };

/* ---- Side jobs and saves ---- */
export type SideJob = { id: string; world: number; stage: number; kind: 'delivery' | 'rescue'; name: string; about: string; legs: [from: number, to: number]; time?: number; fast?: number; lost?: Pt[]; who?: string; tick?: number };
export type RushJob = { id: string; kind: 'rush'; k: number; all: number; world: number; stage: number; tick?: number };
export type Run = { camp: number; rank?: Rank; time?: number; falls?: number; hurts?: number; hearts?: number; beaten?: boolean; on?: number[] };      // a stage in progress
export type Game = {
  mode: 'title' | 'story' | 'play' | 'pause' | 'win'; world: number; stage: number; level: Level; p: Player;
  items: Item[]; foes: Foe[]; rocks: Rock[]; fruit: Fruit[]; bits: Bit[]; pops: Pop[]; boss: Boss | null;
  camp: number; raised: number[]; hearts: number; shield: number; crane: number; craneT?: number; gold: number; time: number; falls: number; hurts: number;
  job: SideJob | RushJob | null; saved: number; more: number; lostTo: number; rank: Rank; slide: { x: number; s: string } | null; fish?: { x: number; y: number; d: number; t: number } | null;
  sky: number; clock: number; rockT: number; shake: number; winT: number; cam: { x: number; y: number };
};
