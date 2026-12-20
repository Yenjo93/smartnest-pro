// Minimal slice of the Home Assistant frontend `hass` object that the panel relies on.
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

/** Entity registry entry as the frontend exposes it (hass.entities). */
export interface HassEntityReg {
  entity_id: string;
  device_id?: string;
  area_id?: string | null;
  /** "config" / "diagnostic": technical entities, not for the family. */
  entity_category?: string | null;
  hidden?: boolean;
}

export interface HassDevice {
  id: string;
  name?: string;
  /** The name the user gave the device in Home Assistant, shown instead of `name`. */
  name_by_user?: string | null;
  /** "Apple TV 4K (gen 3)", "HomePod Mini". */
  model?: string | null;
  manufacturer?: string | null;
  area_id?: string | null;
}

export interface HassArea {
  area_id: string;
  name: string;
  icon?: string | null;
}

export interface Hass {
  states: Record<string, HassEntity>;
  areas?: Record<string, HassArea>;
  entities?: Record<string, HassEntityReg>;
  devices?: Record<string, HassDevice>;
  user?: { id: string; name: string; is_admin: boolean };
  themes?: { darkMode?: boolean };
  language: string;
  callService(domain: string, service: string, data?: Record<string, any>): Promise<any>;
  callWS<T = any>(msg: Record<string, any>): Promise<T>;
  /** Home Assistant's own localized state text, offered by recent frontends. */
  formatEntityState?(stateObj: HassEntity): string;
  fetchWithAuth(path: string, init?: RequestInit): Promise<Response>;
  /** This account's frontend settings; default_panel is the page Home Assistant opens on. */
  userData?: { default_panel?: string };
  connection: {
    connected?: boolean;
    addEventListener?(event: "ready" | "disconnected" | "reconnect-error", handler: (...args: any[]) => void): void;
    removeEventListener?(event: "ready" | "disconnected" | "reconnect-error", handler: (...args: any[]) => void): void;
    subscribeMessage<T = any>(cb: (msg: T) => void, msg: Record<string, any>): Promise<() => void>;
  };
}

export interface PanelInfo {
  config?: { asset_base?: string; version?: string };
}

export type Lang = "en" | "ar";
export type ThemeMode = "auto" | "light" | "dark" | "purple" | "glass";
/** The palette actually in use once "auto" is resolved. */
export type Palette = "light" | "dark" | "purple";

/** A marker on the house image. Bound to a room (selects it in the room panel) or to one device (toggles it). */
export interface Pin {
  id: string;
  /** Percent of the image's width and height, so pins survive any screen size. */
  x: number;
  y: number;
  area?: string;
  entity?: string;
  label?: string;
}

/** Extras an HA Area doesn't carry. Every field is optional: the panel guesses from the area's entities. */
export interface RoomOverride {
  /** The room's name on the dashboard, instead of the HA Area's. */
  name?: string;
  size_m2?: number;
  occupancy?: string;
  climate?: string;
  temperature?: string;
  humidity?: string;
  hidden?: string[];
}

export interface ProConfig {
  version: 1;
  experience?: {
    setup_completed?: boolean;
    tariff?: number;
    currency?: string;
    monthly_budget?: number;
    power_alert_kw?: number;
    power_entity?: string;
    critical_entities?: string[];
    door_open_minutes?: number;
    tariff_schedule?: { start: string; end: string; rate: number }[];
    dnd?: { enabled: boolean; start: string; end: string };
    maintenance?: { id: string; title: string; entity?: string; due: string; interval_days?: number; usage_entity?: string; usage_interval?: number; usage_baseline?: number }[];
    quick_scenes?: { leave?: string; sleep?: string };
  };
  access?: { users: Record<string, { areas?: string[]; entities?: string[]; guest_until?: number; child_mode?: boolean }> };
  settings: {
    home_name: string;
    /** Name in the greeting at the top; empty means the signed-in user's first name. */
    greeting_name?: string;
    /** The dashboard's title in the top corner; empty means "SmartNest". */
    title?: string;
    language: Lang | "auto";
    theme: ThemeMode;
    /** No blur and lighter shadows, for slow phones. */
    reduce_effects: boolean;
    default_room?: string;
    performance?: "auto" | "light" | "high";
    plan_view?: "3d" | "2d";
    /** "realistic": real-world lighting and reflections, and real 3D models for the furniture that has one.
     * Missing or "classic" keeps the soft clay look. Low-effects screens always draw the classic look. */
    plan_style?: "classic" | "realistic";
    /** The dark look: the house dim, each room lit only by its own lights. */
    plan_dark?: "off" | "night" | "always";
    /** The open view: the walls nearest the camera are left out and the plan stays clear of the scene bar, like a
     * model with its front taken off. Whoever switches the front walls on a screen keeps their own choice there. */
    plan_open?: boolean;
    /** False: nothing is laid over the plan (device icons, marks, chips, room names) unless a screen chose otherwise with the map-pin button. */
    plan_icons?: boolean;
    font_scale?: number;
    high_contrast?: boolean;
    /** Kiosk mode PIN: needed to edit or leave kiosk mode on a device that has it on. */
    kiosk_pin?: string;
    /** The people who count for "everyone left" (robot cleaning, indoor camera alerts). Empty means every person
     * entity, which includes tablets and phones that are always "home". */
    family?: string[];
    /** The microphone button in the top bar; off unless true. */
    voice_button?: boolean;
    /** The Assist pipeline the microphone button talks to; empty means Home Assistant's preferred one. */
    voice_pipeline?: string;
  };
  hero: { image?: string; pins: Pin[] };
  home: {
    /** Total grid consumption meter (kWh, total_increasing): the hourly chart and today's total. */
    energy?: string;
    /** Solar production right now (W or kW), shown on the ECO chip. */
    solar_power?: string;
    /** Solar energy meter (kWh, total_increasing): today's share of solar in the ECO chip. */
    solar_energy?: string;
    /** Weather in the top bar and on the screensaver; empty means the first weather entity. */
    weather?: string;
    climate?: string;
    humidity?: string;
    devices: string[];
    scenes: string[];
  };
  rooms: Record<string, RoomOverride>;
  plan: Plan;
  /** Names shown on the dashboard instead of Home Assistant's, by entity id. */
  names?: Record<string, string>;
  /** Search terms in any language; keyed by entity ID. */
  aliases?: Record<string, string[]>;
  /** Per robot vacuum: which floor plan it cleans and each plan room's segment number in the robot's own map. */
  robots?: Record<string, { floor?: string; segments: Record<string, number>; schedules?: RobotSchedule[] }>;
  /** The front door popup: a doorbell press opens the door camera live on kiosk screens, with Open. */
  door?: {
    /** binary_sensor (on while ringing) or event entity (a new event each press). */
    doorbell?: string;
    camera?: string;
    /** What opens the door: locks, scripts, buttons or switches, one Open button each (front door, gate…). */
    opens?: string[];
    /** Older single-action setting, still read. */
    open?: string;
    /** Kiosk screens: "ding-dong" on a doorbell press, and a soft tone when someone is seen at the door. On unless false. */
    chime?: boolean;
    /** Phone alerts with a picture when one of these cameras sees a person (Frigate), sent by the server. */
    notify?: { targets?: string[]; cameras?: string[] };
    person_chime?: boolean;
  };
  /**
   * Per page: items taken off it in edit mode (entity ids, or area ids on the Rooms page), their order, for
   * "My page" (pages.custom) its name and sections, and for the Remotes page (pages.remotes) its remotes.
   */
  pages: Record<string, { hidden?: string[]; order?: string[]; title?: string; sections?: CustomSection[]; remotes?: RemoteCard[] }>;
}

/** How a remote's card looks: its icon. */
export type RemoteKind = "remote" | "speaker" | "tv" | "ac" | "fan" | "light" | "projector";

/** Remotes the page knows without learned buttons: the integration names the commands itself. */
export type RemotePreset = "apple_tv";

interface RemoteCardBase {
  id: string;
  name: string;
  /** The remote.* entity that sends the codes. */
  entity: string;
  kind?: RemoteKind;
  /** Button text by command name (a preset's button key), instead of the built-in one. */
  labels?: Record<string, string>;
  /** Commands (a preset's button keys) left off the card. */
  hidden?: string[];
}

/**
 * A device learned on an IR/RF remote entity (Tuya Local, Broadlink), whose buttons are the command names learned
 * for it. A tap sends remote.send_command with that device and command.
 */
export interface LearnedRemoteCard extends RemoteCardBase {
  /** The learned device on that remote ("speakers", "tv"). */
  device: string;
  preset?: undefined;
  volume?: undefined;
}

/**
 * A remote whose buttons are fixed by its integration (the Apple TV's remote entity), so it has no learned device.
 * `volume` is the id of another card on the page whose volume and mute buttons it uses (the speakers the sound
 * comes out of); without it, its own volume commands.
 */
export interface PresetRemoteCard extends RemoteCardBase {
  preset: RemotePreset;
  device?: undefined;
  volume?: string;
}

/** One card of the Remotes page. */
export type RemoteCard = LearnedRemoteCard | PresetRemoteCard;

/** One block of "My page": tiles for any entities, to-do lists, or the night check. */
export interface CustomSection {
  id: string;
  title?: string;
  kind: "tiles" | "list" | "night_check";
  entities: string[];
}

/**
 * The 3D floor plan. Everything is in metres on a top-down grid: x to the right, y down the page.
 * Walls aren't stored: they're generated wherever a room has an edge, and doors cut gaps into them.
 */
export interface PlanPoint {
  x: number;
  y: number;
}

export interface PlanRoom {
  id: string;
  /** Bounding box. For a plain rectangle room this IS the room; with `pts` it's kept in sync as their bounds. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Corners of a free-shape room, in order. Missing means the rectangle above. */
  pts?: PlanPoint[];
  /** The HA Area this room is: its devices, lights and sensors drive the room's effects. */
  area?: string;
  /** Floor finish. Missing means wood, or tiles when the area's name says kitchen, bathroom, hall… */
  finish?: "wood" | "oak" | "oak_light" | "walnut" | "herringbone" | "tile" | "marble" | "concrete" | "carpet";
}

/**
 * A gap in a wall: a doorway, or (with `open`) a stretch of wall taken out between two rooms.
 * New gaps store their centre and the wall's angle; older layouts used axis/line/at for straight walls only.
 */
export interface PlanDoor {
  id: string;
  x?: number;
  y?: number;
  /** Wall direction in degrees: 0 runs along x, 90 along y. */
  angle?: number;
  axis?: "h" | "v";
  line?: number;
  at?: number;
  width: number;
  /** A removed wall (open plan) rather than a doorway: no threshold, nothing to highlight. */
  open?: boolean;
}

/** A wall drawn on its own, not belonging to a room's outline. */
export interface PlanWall {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface PlanFurniture {
  id: string;
  /** Key in the furniture catalog (src/plan/furniture.ts). */
  type: string;
  /** Centre of its footprint, in metres. */
  x: number;
  y: number;
  /** Degrees, clockwise seen from above. */
  rot: number;
  /** The device it shows and controls: an AC's climate entity, a lamp's light, a TV's media player… */
  entity?: string;
  /**
   * Metres above the floor (or, for ceiling pieces, below the ceiling). Missing means the piece's own default:
   * 0 for floor furniture, mounting height for wall units like the AC.
   */
  z?: number;
  /** Size multiplier, 1 = catalog size. */
  scale?: number;
  /** Extra stretch along the piece's width only (a longer counter, a wider wardrobe), 1 = as built. */
  stretch?: number;
  /** Extra stretch along the piece's depth only (front to back), 1 = as built. Set by scan import. */
  depth?: number;
  /** A picture the user uploaded for this piece: it stands in the plan in place of the drawn piece. */
  image?: string;
  /** Screens: a camera showing what's on it (a TV capture card), drawn on the screen while it's on. */
  source?: string;
  /**
   * Game consoles: the other entities the console's popup shows. Any left out is found by itself (the PS5-MQTT
   * activity sensor beside the power switch, the PlayStation Network account sensors); a part whose entity
   * doesn't exist is left off the popup.
   */
  game?: GameLinks;
}

/** What a game console's popup shows besides its power: every field is an entity id. */
export interface GameLinks {
  /** Awake or in rest, from its `power` attribute (PS5-MQTT's activity sensor). */
  activity?: string;
  /** A script that starts a game evening (wakes the console, the TV, sets the lights); run with `action: "on"`. */
  play?: string;
  /** What's being played: its title (a sensor) and its cover (an image entity). */
  title?: string;
  art?: string;
  /** Trophy level and the percentage to the next one. */
  level?: string;
  next?: string;
  platinum?: string;
  gold?: string;
  silver?: string;
  bronze?: string;
  /** Hours played today and this week (history_stats sensors). */
  today?: string;
  week?: string;
}

/** Photorealistic architectural cutaway layers for a floor, pixel-aligned with the 3D isometric view. */
export interface PlanPhoto {
  /** Daytime render (transparent PNG/WebP or flat-background JPG). */
  day?: string;
  /** Nighttime render with every interior light OFF. */
  night_off?: string;
  /** Nighttime render with every interior light ON (warm 2700K). */
  night_on?: string;
  /** Image aspect ratio (width / height). Defaults to 16 / 10 (1.6) or natural dimensions. */
  aspect?: number;
  /** Optional alignment calibration relative to the canonical isometric camera (azimuth 38°, elevation 52°). */
  u0?: number;
  v0?: number;
  scaleV?: number;
  /** Whether the photorealistic view is active by default when images are present (defaults to true). */
  enabled?: boolean;
}

/**
 * A home modelled and lit ahead of time: the model, its colour atlas, the always-there light, and one light picture
 * per channel (four channels to an RGBA image). Made outside SmartNest; see `src/plan/baked-home.ts`.
 */
export interface PlanModel {
  glb: string;
  colour: string;
  base: string;
  packs: string[];
  /** Light values are stored as sqrt(value / range). */
  range: number;
  /** Camera exposure for the model; about 0.6. */
  exposure?: number;
  /** One per light, in the order of the pictures' channels. `color` is its tint when the light is plain white. */
  channels: { entity: string; name?: string; color: [number, number, number]; gain?: number; pos?: [number, number, number] }[];
  /** Windows with a shutter: on which wall line, from where to where, and which way is outside. */
  windows: { entity: string; axis: "h" | "v"; at: number; a: number; b: number; z0: number; z1: number; nx: number; ny: number; upper: string }[];
  /** Upper parts of the outer walls, by mesh name, with their outward direction: they fade when in the way. */
  uppers: { name: string; nx: number; ny: number }[];
  /**
   * Daylight, baked the same way: the first channel is the sky on the outside of the house, then one channel per
   * window (in the order of `windows`) for the sky coming in through it. Four channels to a picture.
   */
  day?: { packs: string[]; gain?: number };
  /**
   * Parts of the model that work a device when touched: a part whose mesh name starts with `mesh` (spaces and case
   * don't matter). A tap switches a light or a switch and opens the controls of anything else; `tap` overrides
   * that. A hold always opens the controls, of `hold` when given (the TV behind the light strip a tap switches).
   * Lights with a `pos` answer a touch near them without being listed here, and so do the windows.
   */
  objects?: { mesh: string; entity: string; tap?: "toggle" | "open"; hold?: string }[];
  /** Off without removing the files. Defaults to on. */
  enabled?: boolean;
}

export interface PlanFloor {
  id: string;
  name: string;
  rooms: PlanRoom[];
  doors: PlanDoor[];
  /** Walls drawn on their own, in addition to the rooms' outlines. */
  walls?: PlanWall[];
  furniture?: PlanFurniture[];
  /** Wall height in metres for this floor's cut-away view. Default 1.05. */
  wallHeight?: number;
  /** A photo of the real plan to trace over in the editor; never shown in 3D. */
  underlay?: { url: string; x: number; y: number; width: number; opacity: number };
  /** Photorealistic day/night renders layered directly over the floor plan with live lighting and animations. */
  photo?: PlanPhoto;
  /** A prepared 3D model of this floor with baked light, shown in place of the drawn plan on capable screens. */
  model?: PlanModel;
}

export interface Plan {
  floors: PlanFloor[];
  /** Where each device icon sits. Missing ones are laid out inside their room automatically. */
  devices: Record<string, { floor: string; x: number; y: number }>;
  /** Devices taken off the plan. */
  hidden: string[];
}

/** A robot run the server starts by itself: at a time on chosen days, or once a day when the family has left. */
export interface RobotSchedule {
  id: string;
  trigger: "time" | "away";
  /** "21:30", the house's local time. */
  time?: string;
  /** 0 = Monday … 6 = Sunday; empty means every day. */
  days?: number[];
  /** Plan room ids; empty means the whole house. */
  rooms?: string[];
  repeat?: 1 | 2 | 3;
  enabled?: boolean;
}
