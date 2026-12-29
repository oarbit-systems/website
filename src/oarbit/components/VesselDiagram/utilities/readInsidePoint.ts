// types
import type { Point3 } from '../types';

// utilities
import readSectionPoint from './readSectionPoint';

/**
 * A point placed against the hull rather than against the model's axes: at a
 * station, at a level between the keel and the deck, and a fraction of the way
 * out from the centreline towards the skin. Giving the beam as a fraction is
 * what keeps a thing inside the boat wherever along it the thing sits; a
 * fraction of 1 puts it on the skin itself, which is where a seacock goes.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @param {number} level - 0 on the centreline at the keel, 1 at the deck edge.
 * @param {number} across - 0 on the centreline, 1 at the skin, negative to port.
 * @returns {Point3} the point.
 */
const readInsidePoint = (station: number, level: number, across = 0): Point3 => {
  const skin = readSectionPoint(station, level);

  return {
    x: skin.x,
    y: skin.y,
    z: skin.z * across,
  };
};

export default readInsidePoint;
