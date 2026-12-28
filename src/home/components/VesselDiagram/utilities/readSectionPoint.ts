// types
import type { Point3 } from '../types';

// utilities
import readHalfBeam from './readHalfBeam';
import readKeelDepth from './readKeelDepth';
import readSheer from './readSheer';

/** The hull, bow to stern, in model units. */
const WATERLINE_LENGTH = 10;

/** The flattest section, aft, where the hull runs in a broad U. */
const AFT_SECTION_SHAPE = 0.5;

/** How much sharper the sections become forward, where the hull cuts a V. */
const FORWARD_SECTION_SHAPE = 1.5;

/** How late in the length the sections sharpen. */
const SECTION_TRANSITION = 1.8;

/**
 * How far forward the bow head stands of the forefoot, in model units, giving
 * the stem its rake and the hull a little overhang to carry it.
 */
const STEM_RAKE = 0.38;

/** How quickly the rake takes hold. Only the forward sections feel it; amidships does not. */
const RAKE_REACH = 3;

/**
 * A point on the hull's skin, starboard side. Walking the level from the keel
 * to the sheer draws a station; walking the station at a fixed level draws a
 * stringer. The two together are the lattice a lines plan is read from. Both
 * ends close on the centreline: the transom carries beam but no depth, and at
 * the stem the whole section collapses onto the raked stem line itself.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @param {number} level - 0 on the centreline at the keel, 1 at the deck edge.
 * @returns {Point3} the point on the skin.
 */
const readSectionPoint = (station: number, level: number): Point3 => {
  const keelDepth = readKeelDepth(station);
  const shape = AFT_SECTION_SHAPE + FORWARD_SECTION_SHAPE * station ** SECTION_TRANSITION;

  return {
    x: (station - 0.5) * WATERLINE_LENGTH + STEM_RAKE * level * station ** RAKE_REACH,
    y: -keelDepth + (readSheer(station) + keelDepth) * level,
    z: readHalfBeam(station) * level ** shape,
  };
};

export default readSectionPoint;
