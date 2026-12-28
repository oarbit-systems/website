// constants
import { VESSEL_MAST_HEIGHT, VESSEL_MAST_STATION } from '@/home/constants';

// types
import type { Sensor } from '../types';

// utilities
import readInsidePoint from './readInsidePoint';
import readPoint from './readPoint';

/**
 * The systems on board, each where it actually lives: the steering gear right
 * aft, the engine under the cockpit sole, the seacocks down on the turn of the
 * bilge, the anchor gear up in the bow, the wind gear at the masthead. They run
 * from one end of the boat to the other, and they are listed from aft forward
 * because the drawing lights them in the order they are given. The drawing
 * marks them; it does not name them.
 * @returns {Sensor[]} every system marked on the drawing.
 */
const createVesselSensors = (): Sensor[] => [
  {
    id: 'steering',
    position: readInsidePoint(0.12, 0.25),
  },
  {
    id: 'engine',
    position: readInsidePoint(0.24, 0.3),
  },
  {
    id: 'batteries',
    position: readInsidePoint(0.33, 0.4, 0.7),
  },
  {
    id: 'seacocks',
    position: readInsidePoint(0.46, 0.18, 1),
  },
  {
    id: 'water',
    position: readInsidePoint(0.6, 0.42, -0.65),
  },
  {
    id: 'anchor',
    position: readInsidePoint(0.86, 0.72),
  },
  {
    id: 'masthead',
    position: readPoint(VESSEL_MAST_STATION, VESSEL_MAST_HEIGHT),
  },
];

export default createVesselSensors;
