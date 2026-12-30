// types
import type { Point3 } from '../types';

// utilities
import readSectionPoint from './readSectionPoint';

/**
 * A point placed by station, but at a height and an offset of its own rather
 * than on the hull's skin: a masthead, a stay, a tank under the sole.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @param {number} height - above the waterline, in model units.
 * @param {number} offset - to starboard of the centreline, in model units.
 * @returns {Point3} the point.
 */
const readPoint = (station: number, height: number, offset = 0): Point3 => ({
  x: readSectionPoint(station, 0).x,
  y: height,
  z: offset,
});

export default readPoint;
