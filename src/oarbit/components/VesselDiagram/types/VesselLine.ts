// types
import type LineEmphasis from './LineEmphasis';
import type Point3 from './Point3';

/** One polyline of the wireframe. */
interface VesselLine {
  emphasis: LineEmphasis;
  points: Point3[];
}

export default VesselLine;
