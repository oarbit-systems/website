/** The deepest the canoe body goes, in model units. The fin below it is drawn separately. */
const MAX_CANOE_DEPTH = 0.53;

/** Pushes the deepest section a little aft of midships, where a cruiser carries its volume. */
const DEPTH_BIAS = 0.95;

/** How flat the bottom runs between the ends. A cruising hull holds a long flat run aft. */
const BOTTOM_FLATNESS = 0.55;

/**
 * How far the canoe body reaches below the waterline at a station. The stern
 * tucks up into the sugar scoop and the forefoot rises to meet the stem, so
 * both ends come back to nothing.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} the depth below the waterline there, in model units.
 */
const readKeelDepth = (station: number): number =>
  MAX_CANOE_DEPTH * Math.sin(Math.PI * station ** DEPTH_BIAS) ** BOTTOM_FLATNESS;

export default readKeelDepth;
