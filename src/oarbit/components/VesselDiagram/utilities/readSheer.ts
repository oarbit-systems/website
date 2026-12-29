/*
 * The boat stands tall. Its topsides are close to a sixth of its length and
 * the sheer is nearly straight, with the lift kept well forward, which is most
 * of what the profile is recognised by.
 */

/** The freeboard at the transom, in model units. */
const TRANSOM_FREEBOARD = 0.88;

/** How much higher the deck stands at the stem. */
const BOW_RISE = 0.38;

/** How late in the length the sheer begins to lift. */
const SHEER_SPRING = 2.2;

/**
 * The height of the deck edge at a station: a long, gently rising sheer with
 * the lift kept forward, which is the line a Moody is recognised by.
 * @param {number} station - 0 at the transom, 1 at the stem.
 * @returns {number} the height above the waterline there, in model units.
 */
const readSheer = (station: number): number => TRANSOM_FREEBOARD + BOW_RISE * station ** SHEER_SPRING;

export default readSheer;
