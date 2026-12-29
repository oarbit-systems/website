// types
import type { Point3 } from '../types';

// utilities
import readHalfBeam from './readHalfBeam';
import readKeelDepth from './readKeelDepth';
import readSheer from './readSheer';

/** The hull between the transom and the stem, in model units. The rake at each end carries the deck past it. */
const HULL_LENGTH = 10;

/** The flattest section, aft, where a cruising hull runs in a broad U. */
const AFT_SECTION_SHAPE = 0.45;

/** How much sharper the sections become forward, where the hull cuts a V. */
const FORWARD_SECTION_SHAPE = 1.35;

/** How late in the length the sections sharpen. */
const SECTION_TRANSITION = 1.9;

/**
 * How far forward the bow head stands of the forefoot, in model units, giving
 * the stem its rake and the hull a little overhang to carry it.
 */
const STEM_RAKE = 0.62;

/**
 * How far aft the after deck stands of the point where the hull leaves the
 * water. This is the sugar scoop: the stern falls away forward and down from
 * the deck edge rather than closing in a transom standing on the waterline.
 */
const SCOOP_RAKE = 0.55;

/**
 * How the stem carries its rake up from the forefoot. Above one, so the rake
 * is taken mostly in the upper stem and the forefoot rounds away underneath
 * rather than meeting the keel in a corner.
 */
const STEM_CURVE = 1.5;

/** How quickly each rake takes hold. Only the end sections feel it; amidships does not. */
const RAKE_REACH = 3;

/**
 * A point on the hull's skin, starboard side. Walking the level from the keel
 * to the sheer draws a station; walking the station at a fixed level draws a
 * stringer. The two together are the lattice a lines plan is read from. Both
 * ends close on the centreline: at the stem the whole section collapses onto
 * the raked stem line, and aft it collapses onto the scoop.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @param {number} level - 0 on the centreline at the keel, 1 at the deck edge.
 * @returns {Point3} the point on the skin.
 */
const readSectionPoint = (station: number, level: number): Point3 => {
  const keelDepth = readKeelDepth(station);
  const shape = AFT_SECTION_SHAPE + FORWARD_SECTION_SHAPE * station ** SECTION_TRANSITION;

  return {
    x:
      (station - 0.5) * HULL_LENGTH +
      STEM_RAKE * level ** STEM_CURVE * station ** RAKE_REACH -
      SCOOP_RAKE * level * (1 - station) ** RAKE_REACH,
    y: -keelDepth + (readSheer(station) + keelDepth) * level,
    z: readHalfBeam(station) * level ** shape,
  };
};

export default readSectionPoint;
