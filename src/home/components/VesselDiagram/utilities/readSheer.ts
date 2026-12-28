/** The freeboard at the transom, in model units. */
const TRANSOM_FREEBOARD = 0.46;

/** How much higher the deck stands at the stem. */
const BOW_RISE = 0.4;

/** How late in the length the sheer begins to lift. */
const SHEER_SPRING = 2.6;

/**
 * The height of the deck edge at a station: near flat for most of the length,
 * lifting through the forward sections to keep the bow dry.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} the height above the waterline there, in model units.
 */
const readSheer = (station: number): number => TRANSOM_FREEBOARD + BOW_RISE * station ** SHEER_SPRING;

export default readSheer;
