// constants
import { VESSEL_MAST_HEIGHT, VESSEL_MAST_STATION } from '@/oarbit/constants';

// types
import type { VesselLine } from '../types';

// utilities
import createCoachroof from './createCoachroof';
import mirrorPoint from './mirrorPoint';
import readKeelDepth from './readKeelDepth';
import readPoint from './readPoint';
import readSectionPoint from './readSectionPoint';
import readSheer from './readSheer';

/** How many stations the hull is cut into. Enough to read as a shape, few enough to stay a drawing. */
const STATION_COUNT = 15;

/** How many stringers run between the keel and the sheer. */
const LEVEL_COUNT = 7;

/*
 * How many points each line is drawn through, which is a separate question
 * from how many lines there are. The lattice stays as open as it was; what
 * changes is that every curve in it, and every curve of the hull's outline,
 * is drawn through enough points to read as a curve rather than as facets.
 */
const STATION_SAMPLES = 25;
const RUN_SAMPLES = 61;

/*
 * The slotted toe rail along the deck edge is left out. Drawn as a second
 * line a little above the sheer it is the same curve twice, and because a
 * fixed offset in the model does not stay a fixed offset once the camera has
 * divided by depth, the gap between the two opens and closes down the length
 * of the boat. It reads as one line printed out of register rather than as a
 * rail, and the deck edge is better said once.
 */

/** How much the deck crowns on the centreline above its edge, so water runs off it. */
const DECK_CAMBER = 0.07;

/**
 * The fin. A moderate chord drawing 1.68m, which is 1.6 units at the hull's
 * scale, with the leading edge swept aft and the trailing edge near upright.
 */
const FIN_AFT = 0.38;
const FIN_FORWARD = 0.57;
const FIN_DRAFT = 1.6;
const FIN_SWEEP = 0.05;

/**
 * The rudder and its skeg, drawn as the one assembly they are: a straight
 * swept leading edge from the hull to the heel, a straight foot, and a
 * straight trailing edge back up. Breaking the leading edge to show where the
 * skeg ends and the blade begins only reads as a dent in it.
 */
const RUDDER_FORWARD = 0.21;
const RUDDER_AFT = 0.085;
const RUDDER_SWEEP = 0.03;
const RUDDER_DRAFT = 1.2;

/**
 * The raised coachroof over the saloon: low, with wide side decks either side
 * of it, running forward from the companionway at the head of the cockpit and
 * narrowing towards the bow. The mast stands on it.
 */
const COACHROOF_AFT = 0.42;
const COACHROOF_FORWARD = 0.8;
const COACHROOF_RISE = 0.44;
const COACHROOF_BEAM = 0.58;
const COACHROOF_TAPER = 0.38;
const COACHROOF_WINDOWS = 3;

/** The spreaders, as a fraction of the way up the mast and of the beam they reach across. */
const SPREADER_HEIGHT = 0.52;
const SPREADER_REACH = 0.42;

/** Where the lattice's own lines sit. The two end stations are the scoop and the stem, drawn in their own right. */
const STATIONS = Array.from({ length: STATION_COUNT }, (_, index) => index / (STATION_COUNT - 1));
const LEVELS = Array.from({ length: LEVEL_COUNT }, (_, index) => index / (LEVEL_COUNT - 1));

/** The points any one of them is drawn through: up a station, or fore and aft along the hull. */
const UP_A_STATION = Array.from({ length: STATION_SAMPLES }, (_, index) => index / (STATION_SAMPLES - 1));
const ALONG_THE_HULL = Array.from({ length: RUN_SAMPLES }, (_, index) => index / (RUN_SAMPLES - 1));

/**
 * The vessel as a lines plan, drawn from photographs of a Moody 376: the high
 * topsides and near-straight sheer, the raked stem rounding away into the
 * forefoot, the sugar scoop aft, a fin with a swept leading edge, a semi-balanced rudder on a partial skeg, the raised
 * coachroof with the mast standing on it, and over that a masthead rig of
 * four wires only — forestay, backstay and a cap shroud over each spreader.
 * The cockpit is not drawn.
 *
 * Pure geometry — no colour, no camera, nothing a theme can change.
 * @returns {VesselLine[]} every polyline in the drawing.
 */
const createVesselModel = (): VesselLine[] => {
  /*
   * Each station, drawn in one stroke: down the port side from the deck edge,
   * round the keel, up to starboard and back across the deck. Closing it over
   * the deck matters now the house is not drawn — a station left open at the
   * sheer leaves the boat reading as a shell rather than a hull with a deck on
   * it.
   */
  const stations = STATIONS.slice(1, -1).map((station) => {
    const section = UP_A_STATION.map((level) => readSectionPoint(station, level));
    const edge = readSectionPoint(station, 1);

    return {
      emphasis: 'lattice' as const,
      points: [
        ...[...section].reverse().map(mirrorPoint),
        ...section.slice(1),
        { x: edge.x, y: edge.y + DECK_CAMBER, z: 0 },
        mirrorPoint(edge),
      ],
    };
  });

  /*
   * The two ends are edges of the hull rather than lines of the lattice. The
   * scoop closes across its own deck edge; the stem is where every line
   * forward comes together, so the hull shuts at both ends rather than
   * trailing off into open curves.
   */
  const scoopSection = UP_A_STATION.map((level) => readSectionPoint(0, level));
  const scoop = [
    ...[...scoopSection].reverse().map(mirrorPoint),
    ...scoopSection.slice(1),
    mirrorPoint(readSectionPoint(0, 1)),
  ];
  const stem = UP_A_STATION.map((level) => readSectionPoint(1, level));

  /* The stringers running fore and aft between the keel and the sheer, which get lines of their own. */
  const stringers = LEVELS.slice(1, -1).flatMap((level) => {
    const run = ALONG_THE_HULL.map((station) => readSectionPoint(station, level));

    return [
      { emphasis: 'lattice' as const, points: run },
      { emphasis: 'lattice' as const, points: run.map(mirrorPoint) },
    ];
  });

  const sheer = ALONG_THE_HULL.map((station) => readSectionPoint(station, 1));
  const waterline = ALONG_THE_HULL.map((station) => {
    const keelDepth = readKeelDepth(station);

    return readSectionPoint(station, keelDepth / (readSheer(station) + keelDepth));
  });

  const mastFoot = readSectionPoint(VESSEL_MAST_STATION, 0);
  const mastHead = readPoint(VESSEL_MAST_STATION, VESSEL_MAST_HEIGHT);
  const chainplate = readSectionPoint(VESSEL_MAST_STATION, 1);
  const spreaderTip = readPoint(
    VESSEL_MAST_STATION,
    VESSEL_MAST_HEIGHT * SPREADER_HEIGHT,
    chainplate.z * SPREADER_REACH
  );
  const sternHead = { ...readSectionPoint(0, 1), z: 0 };

  return [
    ...stations,
    ...stringers,

    /* The lines that hold the drawing together, and the two ends they close on. */
    { emphasis: 'structure', points: sheer },
    { emphasis: 'structure', points: sheer.map(mirrorPoint) },
    { emphasis: 'structure', points: ALONG_THE_HULL.map((station) => readSectionPoint(station, 0)) },
    { emphasis: 'structure', points: stem },
    { emphasis: 'structure', points: scoop },

    /* The fin, and the rudder on its skeg. */
    {
      emphasis: 'structure',
      points: [
        readSectionPoint(FIN_FORWARD, 0),
        readPoint(FIN_FORWARD - FIN_SWEEP, -FIN_DRAFT),
        readPoint(FIN_AFT + 0.015, -FIN_DRAFT),
        readSectionPoint(FIN_AFT, 0),
      ],
    },
    {
      emphasis: 'structure',
      points: [
        readSectionPoint(RUDDER_FORWARD, 0),
        readPoint(RUDDER_FORWARD - RUDDER_SWEEP, -RUDDER_DRAFT),
        readPoint(RUDDER_AFT + 0.01, -RUDDER_DRAFT * 0.94),
        readSectionPoint(RUDDER_AFT, 0),
      ],
    },

    /* The waterline, and the crown of the deck above it. */
    { emphasis: 'detail', points: waterline },
    { emphasis: 'detail', points: waterline.map(mirrorPoint) },
    { emphasis: 'detail', points: sheer.map(({ x, y }) => ({ x, y: y + DECK_CAMBER, z: 0 })) },

    /* The raised house over the saloon, which the mast stands on. */
    ...createCoachroof({
      aft: COACHROOF_AFT,
      beam: COACHROOF_BEAM,
      forward: COACHROOF_FORWARD,
      rise: COACHROOF_RISE,
      taper: COACHROOF_TAPER,
      windows: COACHROOF_WINDOWS,
    }),

    /* The rig. The mast is drawn through the boat to the keel, so it reads as one line rather than two. */
    { emphasis: 'structure', points: [mastFoot, mastHead] },
    { emphasis: 'structure', points: [mirrorPoint(spreaderTip), spreaderTip] },
    /* The forestay lands on the bow head, as a masthead rig does, and the caps come down over the spreaders. */
    { emphasis: 'lattice', points: [mastHead, readSectionPoint(1, 1)] },
    { emphasis: 'lattice', points: [mastHead, sternHead] },
    { emphasis: 'lattice', points: [mastHead, spreaderTip, chainplate] },
    { emphasis: 'lattice', points: [mastHead, spreaderTip, chainplate].map(mirrorPoint) },
  ];
};

export default createVesselModel;
