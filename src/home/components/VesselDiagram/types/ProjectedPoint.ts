/** A point after the camera, in model units about the origin. */
interface ProjectedPoint {
  /** How far behind the origin the point fell, which the drawing fades by. */
  depth: number;
  /** The perspective divisor, so a near sensor marker draws larger than a far one. */
  scale: number;
  x: number;
  y: number;
}

export default ProjectedPoint;
