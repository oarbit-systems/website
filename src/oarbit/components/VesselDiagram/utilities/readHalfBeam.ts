/*
 * The hull is drawn to the proportions of a Moody 376: a Bill Dixon centre
 * cockpit cruiser of 11.53m overall on a beam of 3.81m, which is a beamy boat
 * for its length and carries that beam a long way aft to the sugar scoop.
 *
 * One model unit is a little over a metre. The hull between the transom and
 * the stem is ten of them, and the rake at each end carries the deck past that.
 */

/** The widest station, as a fraction of the hull's length from the transom. */
const WIDEST_STATION = 0.45;

/** Half the beam at the widest station, in model units. */
const MAX_HALF_BEAM = 1.83;

/** How much narrower the transom is than the widest station. */
const TRANSOM_TAPER = 0.3;

/** How quickly the bow fines away. The lower the exponent, the finer the entry. */
const ENTRY_FULLNESS = 0.62;

/** How quickly the run carries its beam aft to the transom. */
const RUN_FULLNESS = 2;

/**
 * Half the beam at the sheer for a station along the hull: powerful midships
 * sections, a drawn-out entry forward, and the beam held aft to a broad stern.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} half the beam there, in model units.
 */
const readHalfBeam = (station: number): number =>
  station >= WIDEST_STATION
    ? MAX_HALF_BEAM * (1 - ((station - WIDEST_STATION) / (1 - WIDEST_STATION)) ** 2) ** ENTRY_FULLNESS
    : MAX_HALF_BEAM * (1 - TRANSOM_TAPER * ((WIDEST_STATION - station) / WIDEST_STATION) ** RUN_FULLNESS);

export default readHalfBeam;
