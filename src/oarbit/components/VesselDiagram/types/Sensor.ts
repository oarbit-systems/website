// types
import type Point3 from './Point3';

/** A system on board, marked on the drawing where it actually lives. */
interface Sensor {
  /** What it is. Nothing a reader sees, so it is a name rather than a translation key. */
  id: string;
  position: Point3;
}

export default Sensor;
