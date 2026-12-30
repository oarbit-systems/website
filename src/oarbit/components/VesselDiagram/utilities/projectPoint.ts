// types
import type { Camera, Point3, ProjectedPoint } from '../types';

/**
 * Turns a point in the vessel's space into one on the drawing: swung about the
 * mast's axis, tipped towards the eye, then divided by its distance so the near
 * side of the hull reads larger than the far one.
 *
 * A positive pitch raises the eye above the vessel and looks down on it, which
 * puts the far side of the deck higher up the drawing than the near side and
 * brings the masthead nearer than the keel. Tipping it the other way is the
 * same drawing seen from underneath — all but indistinguishable on a hull
 * symmetrical about its centreline, until a line is drawn along that
 * centreline and lands on the wrong side of the deck.
 * @param {Point3} point - the point in the vessel's space.
 * @param {Camera} camera - where it is looked at from.
 * @returns {ProjectedPoint} the point about the origin of the drawing, with the depth it fell at.
 */
const projectPoint = ({ x, y, z }: Point3, { distance, pitch, yaw }: Camera): ProjectedPoint => {
  const cosPitch = Math.cos(pitch);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const sinYaw = Math.sin(yaw);
  const swungX = x * cosYaw - z * sinYaw;
  const swungZ = x * sinYaw + z * cosYaw;
  const depth = swungZ * cosPitch - y * sinPitch;
  const scale = distance / (distance + depth);

  return {
    depth,
    scale,
    x: swungX * scale,
    y: (y * cosPitch + swungZ * sinPitch) * scale,
  };
};

export default projectPoint;
