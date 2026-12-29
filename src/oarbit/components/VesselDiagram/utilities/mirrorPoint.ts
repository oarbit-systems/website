// types
import type { Point3 } from '../types';

/**
 * The same point on the other side of the centreline. The hull is drawn
 * starboard side only and reflected, because a vessel is symmetrical and a
 * lines plan says so by drawing half of it.
 * @param {Point3} point - a point to starboard.
 * @returns {Point3} the same point to port.
 */
const mirrorPoint = ({ x, y, z }: Point3): Point3 => ({ x, y, z: -z });

export default mirrorPoint;
