// SUNSPROUT GARDEN — config.js
// Tuning: field size, garden beds, crops, seasons, scoring, day length.
// Every number the game balances on lives here, so the rules can be tuned
// without touching the simulation or the drawing code.

export const FIELD = { width: 1280, height: 800 };

// The seed pouch rows in the side panel (render.js draws them here):
// clicking a row buys one seed of that crop. Geometry shared with render.
export const POUCH = { x: 854, y: 346, rowH: 24, rows: 5, w: 368 };
export const GARDEN = { x: 40, y: 116, cols: 6, rows: 4, plot: 118, gap: 12 };

export const SEASONS = [
  { name: 'Spring', days: 7, soil: '#7a9a4e', grass: '#8fce6e', sky: '#bfe8ff', accent: '#ff8fb3' },
  { name: 'Summer', days: 7, soil: '#8a6a3e', grass: '#6fbf4a', sky: '#a5dcff', accent: '#ffd23e' },
  { name: 'Autumn', days: 7, soil: '#7d5a34', grass: '#c9a24a', sky: '#ffd9a8', accent: '#ff7a3c' },
  { name: 'Winter', days: 7, soil: '#6b5a44', grass: '#cfe3d8', sky: '#dfe9f2', accent: '#7ec8ff' },
];

export const DAYS_PER_SEASON = 7;
export const TOTAL_DAYS = SEASONS.length * DAYS_PER_SEASON; // 28
export const DAY_LENGTH = 45; // seconds of real time per garden day
export const GOAL_COINS = 600; // coins earned by the end of day 28 wins the season

// Crops. growDays is the number of watered days from seed to ripe.
// favoured is the season the crop loves: it grows twice as fast there.
// Winter halves growth for every crop (frost), so plan the year ahead.
export const CROPS = {
  sunberry: {
    name: 'Sunberry', seedCost: 12, sellPrice: 25, growDays: 3, favoured: 0,
    seedIcon: '●', colour: '#ff5d8f', leaf: '#3f9e4d',
    blurb: 'Fast and cheerful. Loves Spring sun.',
  },
  cloudcarrot: {
    name: 'Cloud Carrot', seedCost: 20, sellPrice: 45, growDays: 4, favoured: 2,
    seedIcon: '◆', colour: '#ff9a3c', leaf: '#4caf50',
    blurb: 'Sweet roots. Best in Autumn soil.',
  },
  emberchili: {
    name: 'Ember Chili', seedCost: 30, sellPrice: 70, growDays: 5, favoured: 1,
    seedIcon: '▲', colour: '#e8481f', leaf: '#2e8b57',
    blurb: 'A little heat. Thrives in Summer.',
  },
  moonmelon: {
    name: 'Moonmelon', seedCost: 45, sellPrice: 110, growDays: 6, favoured: 1,
    seedIcon: '⬢', colour: '#7ec850', leaf: '#388e3c',
    blurb: 'Big and slow. Summer is its season.',
  },
  starpumpkin: {
    name: 'Star Pumpkin', seedCost: 60, sellPrice: 160, growDays: 7, favoured: 2,
    seedIcon: '✦', colour: '#ff8c1a', leaf: '#558b2f',
    blurb: 'The grand prize. Autumn grows it best.',
  },
};

export const CROP_ORDER = ['sunberry', 'cloudcarrot', 'emberchili', 'moonmelon', 'starpumpkin'];

// Growth stages shown on a plot: 0 seed, 1 sprout, 2 growing, 3 flowering, 4 ripe.
export const STAGE_NAMES = ['Seed', 'Sprout', 'Growing', 'Flowering', 'Ripe'];
export const STAGE_COUNT = 5;

export const START_COINS = 80;
export const START_SEEDS = { sunberry: 4, cloudcarrot: 2, emberchili: 0, moonmelon: 0, starpumpkin: 0 };
export const WEED_CHANCE_PER_DAY = 0.08; // per empty plot, each dawn
export const WILT_AFTER_DRY_DAYS = 2; // unwatered days before a crop wilts

export const GARDENER = { speed: 260, radius: 20 };

// Tools on the toolbar, in order. Keys 1-7 select them.
export const TOOLS = [
  { id: 'sunberry', kind: 'seed', label: 'Sunberry seed', key: '1' },
  { id: 'cloudcarrot', kind: 'seed', label: 'Cloud Carrot seed', key: '2' },
  { id: 'emberchili', kind: 'seed', label: 'Ember Chili seed', key: '3' },
  { id: 'moonmelon', kind: 'seed', label: 'Moonmelon seed', key: '4' },
  { id: 'starpumpkin', kind: 'seed', label: 'Star Pumpkin seed', key: '5' },
  { id: 'water', kind: 'water', label: 'Watering can', key: '6' },
  { id: 'hoe', kind: 'hoe', label: 'Hoe (clear weeds)', key: '7' },
  { id: 'basket', kind: 'basket', label: 'Harvest basket', key: '8' },
];
