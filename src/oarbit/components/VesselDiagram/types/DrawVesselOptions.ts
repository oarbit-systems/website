// types
import type Palette from './Palette';
import type Sensor from './Sensor';
import type Turn from './Turn';
import type VesselLine from './VesselLine';

interface DrawVesselOptions {
  context: CanvasRenderingContext2D;
  /** The drawing surface, in CSS pixels. */
  height: number;
  model: VesselLine[];
  palette: Palette;
  sensors: Sensor[];
  /** Draw one settled frame instead of a moving one, for a reader who asked for less motion. */
  still: boolean;
  /** Seconds since the animation began. */
  time: number;
  /** How far the reader has turned the drawing, on top of where it would be on its own. */
  turn: Turn;
  width: number;
}

export default DrawVesselOptions;
