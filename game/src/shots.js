// SUNSPROUT GARDEN — shots.js
// Screenshot scenes behind ?shot=play|title|harvest|over (with ?seed=N).
// Each scene plays the real rules forward from a fresh world — planting,
// watering, hoeing and ending days through the same functions a player
// uses — so the frame is what a real game looks like, and the same seed
// always gives the same frame. When the frame is ready it sets
// window.__shotReady, which the screenshot script waits for.

import { CROPS } from './config.js';
import { applyTool, buySeed, createWorld, startGame, advanceDay } from './world.js';

const silentSound = {
  plant() {}, water() {}, harvest() {}, coin() {}, error() {}, hoe() {},
  dayEnd() {}, seasonChange() {}, win() {}, musicTick() {},
};

/** Plant a crop on a plot by index, watering it right after. */
function plantAndWater(world, plotIndex, cropId) {
  world.tool = cropId;
  applyTool(world, world.plots[plotIndex], cropId, silentSound);
  world.tool = 'water';
  applyTool(world, world.plots[plotIndex], 'water', silentSound);
}

/** Water every planted bed and hoe every weed, then end the day. */
function tendAndEndDay(world) {
  for (const plot of world.plots) {
    if (plot.weed) {
      world.tool = 'hoe';
      applyTool(world, plot, 'hoe', silentSound);
    }
    if (plot.crop && plot.moisture < 80) {
      world.tool = 'water';
      applyTool(world, plot, 'water', silentSound);
    }
  }
  advanceDay(world, silentSound);
}

/** Harvest every ripe plot with the basket. */
function harvestRipe(world) {
  for (const plot of world.plots) {
    if (plot.crop && plot.growth >= CROPS[plot.crop].growDays) {
      world.tool = 'basket';
      applyTool(world, plot, 'basket', silentSound);
    }
  }
}

/** Scene: a Spring garden in full swing — beds at every growth stage. */
function scenePlay(seed) {
  const world = createWorld(seed);
  startGame(world);
  // Stage the scene mid-game: a gardener a few days in, purse already fed
  // by earlier harvests. Every plant, water and harvest below still goes
  // through the real rules.
  world.coins = 260;
  // Day 1: plant the free seeds and one chilli the starting coins cover.
  plantAndWater(world, 0, 'sunberry');
  plantAndWater(world, 1, 'sunberry');
  plantAndWater(world, 2, 'cloudcarrot');
  plantAndWater(world, 6, 'emberchili');
  plantAndWater(world, 12, 'sunberry');
  plantAndWater(world, 13, 'cloudcarrot');
  tendAndEndDay(world); // Day 2: sunberries sprout (Spring ×2).
  plantAndWater(world, 3, 'sunberry');
  plantAndWater(world, 9, 'cloudcarrot');
  tendAndEndDay(world); // Day 3: sunberries ripe — harvest them for coins.
  harvestRipe(world);
  // Spend the harvest on the slow, valuable crops, and replant the freed beds.
  plantAndWater(world, 7, 'moonmelon');
  plantAndWater(world, 8, 'starpumpkin');
  plantAndWater(world, 18, 'emberchili');
  plantAndWater(world, 14, 'moonmelon');
  plantAndWater(world, 0, 'sunberry');
  plantAndWater(world, 1, 'sunberry');
  plantAndWater(world, 12, 'cloudcarrot');
  tendAndEndDay(world); // Day 4: new beds sprouting, carrots flowering.
  // Stock the pouch again so the inventory reads.
  buySeed(world, 'sunberry', silentSound);
  buySeed(world, 'sunberry', silentSound);
  buySeed(world, 'cloudcarrot', silentSound);
  // Leave the gardener mid-watering, can in hand, over a thirsty bed.
  // Clear the day's old sparkles first so only the fresh droplets show.
  world.particles = [];
  world.tool = 'water';
  world.gardener.x = 430;
  world.gardener.y = 300;
  world.gardener.facing = 1;
  applyTool(world, world.plots[13], 'water', silentSound);
  world.plots[5].weed = true;
  world.plots[20].weed = true;
  return world;
}

/** Scene: the title screen over its demo garden. */
function sceneTitle(seed) {
  return createWorld(seed);
}

/** Scene: a Summer garden at harvest time — ripe crops, a filling basket. */
function sceneHarvest(seed) {
  const world = createWorld(seed + 11);
  startGame(world);
  // Stage the scene mid-game, as in scenePlay: the purse is already fed.
  world.coins = 300;
  plantAndWater(world, 0, 'sunberry');
  plantAndWater(world, 1, 'sunberry');
  plantAndWater(world, 2, 'sunberry');
  plantAndWater(world, 6, 'cloudcarrot');
  plantAndWater(world, 7, 'emberchili');
  plantAndWater(world, 8, 'moonmelon');
  plantAndWater(world, 12, 'starpumpkin');
  plantAndWater(world, 13, 'emberchili');
  tendAndEndDay(world); // Day 2
  plantAndWater(world, 3, 'cloudcarrot');
  plantAndWater(world, 14, 'sunberry');
  tendAndEndDay(world); // Day 3
  plantAndWater(world, 4, 'moonmelon');
  tendAndEndDay(world); // Day 4
  tendAndEndDay(world); // Day 5
  tendAndEndDay(world); // Day 6
  tendAndEndDay(world); // Day 7 — Spring ends, Summer begins.
  tendAndEndDay(world); // Day 8 — chilis and melons love Summer.
  tendAndEndDay(world); // Day 9
  tendAndEndDay(world); // Day 10
  tendAndEndDay(world); // Day 11 — melons and pumpkins nearly ripe.
  // Harvest the ripe sunberries and carrots for the basket.
  world.tool = 'basket';
  applyTool(world, world.plots[0], 'basket', silentSound);
  applyTool(world, world.plots[1], 'basket', silentSound);
  applyTool(world, world.plots[6], 'basket', silentSound);
  // Replant the freed beds so the garden still looks full.
  plantAndWater(world, 0, 'sunberry');
  plantAndWater(world, 1, 'emberchili');
  // Stock the pouch again so the inventory reads.
  buySeed(world, 'sunberry', silentSound);
  buySeed(world, 'cloudcarrot', silentSound);
  buySeed(world, 'moonmelon', silentSound);
  // Clear the harvest sparkles so the frame is clean.
  world.particles = [];
  world.tool = 'basket';
  world.gardener.x = 300;
  world.gardener.y = 300;
  return world;
}

/** Scene: the season-end summary after a full 28-day year. */
function sceneOver(seed) {
  const world = sceneHarvest(seed + 5);
  // Play the rest of the year out: water, harvest, replant, end each day.
  while (world.day <= 28 && world.screen === 'play') {
    for (const plot of world.plots) {
      if (plot.weed) {
        world.tool = 'hoe';
        applyTool(world, plot, 'hoe', silentSound);
      }
      if (plot.crop && plot.growth >= CROPS[plot.crop].growDays) {
        world.tool = 'basket';
        applyTool(world, plot, 'basket', silentSound);
      } else if (plot.crop && plot.moisture < 80) {
        world.tool = 'water';
        applyTool(world, plot, 'water', silentSound);
      }
    }
    // Fill empty beds with quick sunberries while the season allows.
    if (world.day <= 24) {
      for (let i = 0; i < world.plots.length; i++) {
        const plot = world.plots[i];
        if (!plot.crop && !plot.weed && world.coins > 30) {
          plantAndWater(world, i, 'sunberry');
        }
      }
    }
    advanceDay(world, silentSound);
  }
  world.particles = [];
  return world;
}

export function runShot(scene, seed, draw) {
  let world;
  if (scene === 'play') world = scenePlay(seed);
  else if (scene === 'title') world = sceneTitle(seed);
  else if (scene === 'harvest') world = sceneHarvest(seed);
  else if (scene === 'over') world = sceneOver(seed);
  else world = scenePlay(seed);
  draw(world);
  window.__shotReady = true;
}
