/** The raised house on deck, given as the span and the shape it stands in. */
interface CoachroofOptions {
  /** The after end, as a station. */
  aft: number;
  /** How much of the half-beam at the deck edge it carries. */
  beam: number;
  /** The forward end, as a station. */
  forward: number;
  /** How high it stands above the deck, in model units. */
  rise: number;
  /** How much narrower its forward end is than its after end. */
  taper: number;
  /** How many windows it carries down each side. */
  windows: number;
}

export default CoachroofOptions;
