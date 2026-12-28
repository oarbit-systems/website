/** The deepest the canoe body goes, in model units. The fin below it is drawn separately. */
const MAX_CANOE_DEPTH = 0.52;

/** Pushes the deepest section a little aft of midships. */
const DEPTH_BIAS = 0.9;

/** How flat the bottom runs between the ends. */
const BOTTOM_FLATNESS = 0.7;

/**
 * How far the canoe body reaches below the waterline at a station. The transom
 * tucks up clear of the water and the forefoot rises to meet the stem, so both
 * ends come back to nothing.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} the depth below the waterline there, in model units.
 */
const readKeelDepth = (station: number): number =>
  MAX_CANOE_DEPTH * Math.sin(Math.PI * station ** DEPTH_BIAS) ** BOTTOM_FLATNESS;

export default readKeelDepth;
