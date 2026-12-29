/*
 * The few figures the hull, the deck, the rig and the sensor positions all
 * have to agree on. Everything else about a curve belongs to the one module
 * that draws it.
 *
 * A station is given as a fraction of the hull's length, 0 at the transom and
 * 1 at the stem. A height is in model units above the waterline, where the
 * hull between those two is ten units long.
 */

/**
 * Where the mast steps. A masthead sloop carries it well forward, and on this
 * boat it stands over the leading edge of the fin, so the two read as one line
 * down through the hull.
 */
export const VESSEL_MAST_STATION = 0.57;

/**
 * The masthead, where the wind gear sits. The rig is drawn at about half its
 * true height: a masthead sloop of this size stands thirteen units above the
 * deck at the scale of the hull, which would leave the boat a speck under it.
 */
export const VESSEL_MAST_HEIGHT = 6;
