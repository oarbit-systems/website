/*
 * The few figures the hull, the rig and the sensor positions all have to agree
 * on. Everything else about a curve belongs to the one module that draws it.
 *
 * A station is given as a fraction of the waterline length, 0 at the transom
 * and 1 at the stem. A height is in model units above the waterline, where the
 * hull is ten units long.
 */

/** Where the mast steps, forward of the middle of the boat. */
export const VESSEL_MAST_STATION = 0.66;

/** The masthead, where the wind gear sits. */
export const VESSEL_MAST_HEIGHT = 3.4;
