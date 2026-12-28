// types
import type { Camera, Point3, ProjectedPoint } from '../types';

/**
 * Turns a point in the vessel's space into one on the drawing: swung about the
 * mast's axis, tipped towards the eye, then divided by its distance so the near
 * side of the hull reads larger than the far one.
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
  const depth = y * sinPitch + swungZ * cosPitch;
  const scale = distance / (distance + depth);

  return {
    depth,
    scale,
    x: swungX * scale,
    y: (y * cosPitch - swungZ * sinPitch) * scale,
  };
};

export default projectPoint;
