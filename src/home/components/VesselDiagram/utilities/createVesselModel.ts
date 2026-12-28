// constants
import { VESSEL_MAST_HEIGHT, VESSEL_MAST_STATION } from '@/home/constants';

// types
import type { VesselLine } from '../types';

// utilities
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

/**
 * The fin, which carries the ballast well below the canoe body. It is centred
 * on the mast's station, so the mast comes down through the boat and lands on
 * top of it and the two read as one line through the hull.
 */
const FIN_CHORD = 0.15;
const FIN_AFT = VESSEL_MAST_STATION - FIN_CHORD / 2;
const FIN_FORWARD = VESSEL_MAST_STATION + FIN_CHORD / 2;
const FIN_DRAFT = 1.8;

/** The rudder, hung well aft of the fin so the two read apart. */
const RUDDER_AFT = 0.1;
const RUDDER_FORWARD = 0.17;
const RUDDER_DRAFT = 1.15;

/** Where the lattice's own lines sit. The two end stations are the transom and the stem, drawn in their own right. */
const STATIONS = Array.from({ length: STATION_COUNT }, (_, index) => index / (STATION_COUNT - 1));
const LEVELS = Array.from({ length: LEVEL_COUNT }, (_, index) => index / (LEVEL_COUNT - 1));

/** The points any one of them is drawn through: up a station, or fore and aft along the hull. */
const UP_A_STATION = Array.from({ length: STATION_SAMPLES }, (_, index) => index / (STATION_SAMPLES - 1));
const ALONG_THE_HULL = Array.from({ length: RUN_SAMPLES }, (_, index) => index / (RUN_SAMPLES - 1));

/**
 * The vessel as a lines plan: the stations and stringers that make the hull's
 * lattice, the sheer, keel, stem and transom that hold it, and the keel, rudder
 * and rig hung off it. The deck is left clear — a coachroof and a cockpit drawn
 * in wire read as clutter at this size, and the hull is the subject.
 *
 * Pure geometry — no colour, no camera, nothing a theme can change.
 * @returns {VesselLine[]} every polyline in the drawing.
 */
const createVesselModel = (): VesselLine[] => {
  /* Each station, drawn in one stroke from the port deck edge, down round the keel and up to starboard. */
  const stations = STATIONS.slice(1, -1).map((station) => {
    const section = UP_A_STATION.map((level) => readSectionPoint(station, level));

    return {
      emphasis: 'lattice' as const,
      points: [...[...section].reverse().map(mirrorPoint), ...section.slice(1)],
    };
  });

  /*
   * The two ends are edges of the hull rather than lines of the lattice. The
   * transom closes across its own deck edge; the stem is where every line
   * forward comes together, so the hull shuts at both ends rather than
   * trailing off into open curves.
   */
  const transomSection = UP_A_STATION.map((level) => readSectionPoint(0, level));
  const transom = [
    ...[...transomSection].reverse().map(mirrorPoint),
    ...transomSection.slice(1),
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

  const mastHead = readPoint(VESSEL_MAST_STATION, VESSEL_MAST_HEIGHT);

  return [
    ...stations,
    ...stringers,

    /* The lines that hold the drawing together, and the two ends they close on. */
    { emphasis: 'structure', points: sheer },
    { emphasis: 'structure', points: sheer.map(mirrorPoint) },
    { emphasis: 'structure', points: ALONG_THE_HULL.map((station) => readSectionPoint(station, 0)) },
    { emphasis: 'structure', points: stem },
    { emphasis: 'structure', points: transom },

    /* What sits below it. */
    {
      emphasis: 'structure',
      points: [
        readSectionPoint(FIN_FORWARD, 0),
        readPoint(FIN_FORWARD - 0.015, -FIN_DRAFT),
        readPoint(FIN_AFT + 0.02, -FIN_DRAFT),
        readSectionPoint(FIN_AFT, 0),
      ],
    },
    {
      emphasis: 'structure',
      points: [
        readSectionPoint(RUDDER_FORWARD, 0),
        readPoint(RUDDER_FORWARD - 0.007, -RUDDER_DRAFT),
        readPoint(RUDDER_AFT, -RUDDER_DRAFT * 0.85),
        readSectionPoint(RUDDER_AFT, 0),
      ],
    },

    /* The waterline, and the deck it runs beneath. */
    { emphasis: 'detail', points: waterline },
    { emphasis: 'detail', points: waterline.map(mirrorPoint) },
    { emphasis: 'detail', points: sheer.map(({ x, y }) => ({ x, y, z: 0 })) },

    /* The rig. The mast is stepped on the keel, so it runs unbroken from the masthead to the hull's bottom. */
    { emphasis: 'structure', points: [readSectionPoint(VESSEL_MAST_STATION, 0), mastHead] },
    /* The forestay lands on the bow head, which the rake has carried forward of the forefoot. */
    { emphasis: 'lattice', points: [mastHead, readSectionPoint(1, 1)] },
    { emphasis: 'lattice', points: [mastHead, readPoint(0, readSheer(0))] },
    { emphasis: 'lattice', points: [mastHead, readSectionPoint(VESSEL_MAST_STATION, 1)] },
    { emphasis: 'lattice', points: [mastHead, mirrorPoint(readSectionPoint(VESSEL_MAST_STATION, 1))] },
  ];
};

export default createVesselModel;
