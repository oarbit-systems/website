/** The widest station, as a fraction of the waterline length from the transom. */
const WIDEST_STATION = 0.42;

/** Half the beam at the widest station, in model units. */
const MAX_HALF_BEAM = 1.55;

/** How much narrower the transom is than the widest station. */
const TRANSOM_TAPER = 0.38;

/** How quickly the bow fines away. The lower the exponent, the finer the entry. */
const ENTRY_FULLNESS = 0.55;

/** How quickly the run carries its beam aft to the transom. */
const RUN_FULLNESS = 2.2;

/**
 * Half the beam at the sheer for a station along the hull: a fine entry
 * forward, the beam carried aft to a broad transom.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} half the beam there, in model units.
 */
const readHalfBeam = (station: number): number =>
  station >= WIDEST_STATION
    ? MAX_HALF_BEAM * (1 - ((station - WIDEST_STATION) / (1 - WIDEST_STATION)) ** 2) ** ENTRY_FULLNESS
    : MAX_HALF_BEAM * (1 - TRANSOM_TAPER * ((WIDEST_STATION - station) / WIDEST_STATION) ** RUN_FULLNESS);

export default readHalfBeam;
