// types
import type { CoachroofOptions, Point3, VesselLine } from '../types';

// utilities
import mirrorPoint from './mirrorPoint';
import readPoint from './readPoint';
import readSectionPoint from './readSectionPoint';
import readSheer from './readSheer';

/** How many points the house is drawn through. */
const SAMPLES = 49;

/**
 * The ends are blunt, not pointed: each one carries most of the house's width
 * and is closed off across the boat by the bulkhead aft and the slanted face
 * forward. That is what gives the house four corners to be joined at — a plan
 * that tapers to a point at each end has none, and an edge drawn on it can
 * only ever land somewhere along a side.
 */
const CORNER_WIDTH = 0.75;
const CORNER_REACH = 0.08;

/**
 * The slant at the front: how much of its height the roof gives up by the
 * forward end, and how late it starts giving it up. The roof runs level for
 * most of its length and then falls away to meet the deck, rather than ending
 * in a wall standing square across the boat.
 */
const SLANT = 0.82;
const SLANT_REACH = 3;

/** The windows: how much of the length is left solid at each end, and where they sit in the side. */
const WINDOW_INSET = 0.14;
const WINDOW_TOP = 0.72;
const WINDOW_BOTTOM = 0.32;

/** How much of each window's share of the side is the mullion between it and the next. */
const WINDOW_MULLION = 0.3;

/**
 * The raised house over the saloon. It is drawn as an outline standing on a
 * coaming, joined to it at its corners, with a row of separate windows down its
 * side — rather than as a lattice of its own, since a second mesh on the deck
 * reads as clutter against the hull's.
 * @param {CoachroofOptions} options - the span, beam, height, taper and window count of the house.
 * @returns {VesselLine[]} the roof, the coaming, the corners between them and each window.
 */
const createCoachroof = ({ aft, beam, forward, rise, taper, windows }: CoachroofOptions): VesselLine[] => {
  const edges: [Point3, Point3][] = Array.from({ length: SAMPLES }, (_, index) => {
    const along = index / (SAMPLES - 1);
    const station = aft + (forward - aft) * along;
    const shoulder = Math.min(1, Math.min(along, 1 - along) / CORNER_REACH);
    const corner = CORNER_WIDTH + (1 - CORNER_WIDTH) * Math.sin((shoulder * Math.PI) / 2);
    const offset = readSectionPoint(station, 1).z * beam * corner * (1 - taper * along ** 2);
    const deck = readSheer(station);

    return [
      readPoint(station, deck, offset),
      readPoint(station, deck + rise * (1 - SLANT * along ** SLANT_REACH), offset),
    ];
  });
  const bandStart = Math.round(SAMPLES * WINDOW_INSET);
  const pitch = (SAMPLES - 2 * bandStart) / windows;
  const feet = edges.map(([foot]) => foot);
  const tops = edges.map(([, top]) => top);

  /*
   * The four edges that join the roof to the coaming, so the house reads as
   * one raised form rather than as two rings floating above the deck. One at
   * each corner and nowhere else: an edge part way down a side is a stick
   * standing in the middle of the house.
   */
  const corners = [0, SAMPLES - 1].flatMap((index) => {
    const edge = edges[index];

    if (!edge) {
      return [];
    }

    const [foot, top] = edge;

    return [
      { emphasis: 'structure' as const, points: [foot, top] },
      { emphasis: 'structure' as const, points: [mirrorPoint(foot), mirrorPoint(top)] },
    ];
  });

  /* One pane per window, each cut out of the side with a mullion left between it and the next. */
  const panes = Array.from({ length: windows }, (_, index) => {
    const pane = edges.slice(
      bandStart + Math.round(index * pitch + (pitch * WINDOW_MULLION) / 2),
      bandStart + Math.round((index + 1) * pitch - (pitch * WINDOW_MULLION) / 2)
    );
    const upper = pane.map(([foot, top]) => ({ x: top.x, y: foot.y + (top.y - foot.y) * WINDOW_TOP, z: top.z }));
    const lower = pane.map(([foot, top]) => ({ x: top.x, y: foot.y + (top.y - foot.y) * WINDOW_BOTTOM, z: top.z }));

    return [...upper, ...[...lower].reverse(), ...upper.slice(0, 1)];
  });

  /*
   * Both rings are closed back across the after end. Walking one side and
   * then the other leaves the bulkhead between the two aft corners undrawn,
   * which the pointed ends of an earlier shape hid and blunt ends do not.
   */
  return [
    { emphasis: 'structure', points: [...tops, ...[...tops].reverse().map(mirrorPoint), ...tops.slice(0, 1)] },
    /* Where the house meets the deck is an edge of the boat, so it carries the weight the roof does. */
    { emphasis: 'structure', points: [...feet, ...[...feet].reverse().map(mirrorPoint), ...feet.slice(0, 1)] },
    ...corners,
    ...panes.flatMap((pane) => [
      { emphasis: 'detail' as const, points: pane },
      { emphasis: 'detail' as const, points: pane.map(mirrorPoint) },
    ]),
  ];
};

export default createCoachroof;
