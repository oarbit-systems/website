// constants
import { VESSEL_MAST_HEIGHT, VESSEL_MAST_STATION } from '@/oarbit/constants';

// types
import type { Sensor } from '../types';

// utilities
import readInsidePoint from './readInsidePoint';
import readPoint from './readPoint';

/**
 * The systems on board, each where it actually lives: the steering gear right
 * aft on the rudder stock, the batteries and the engine under the cockpit, the
 * seacocks down on the turn of the bilge, the tanks under the saloon sole, the
 * anchor gear up in the bow, the wind gear at the masthead. They run from one
 * end of the boat to the other, and they are listed from aft forward because
 * the drawing lights them in the order they are given. The drawing marks them;
 * it does not name them.
 * @returns {Sensor[]} every system marked on the drawing.
 */
const createVesselSensors = (): Sensor[] => [
  {
    id: 'steering',
    position: readInsidePoint(0.13, 0.3),
  },
  {
    id: 'batteries',
    position: readInsidePoint(0.24, 0.34, 0.68),
  },
  {
    id: 'engine',
    position: readInsidePoint(0.36, 0.26),
  },
  {
    id: 'seacocks',
    position: readInsidePoint(0.48, 0.16, 1),
  },
  {
    id: 'water',
    position: readInsidePoint(0.64, 0.36, -0.6),
  },
  {
    id: 'anchor',
    position: readInsidePoint(0.88, 0.74),
  },
  {
    id: 'masthead',
    position: readPoint(VESSEL_MAST_STATION, VESSEL_MAST_HEIGHT),
  },
];

export default createVesselSensors;
