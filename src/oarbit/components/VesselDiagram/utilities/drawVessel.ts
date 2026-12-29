// types
import type { DrawVesselOptions, LineEmphasis, ProjectedPoint } from '../types';

// utilities
import projectPoint from './projectPoint';

const TAU = Math.PI * 2;

/** Seconds for one full turn. Slow enough to read as a drawing being turned over, not a carousel. */
const YAW_SECONDS = 72;

/** Where the drawing is turned to when it is not moving: a three-quarter view, bow to the right. */
const STILL_YAW = -0.62;

/** How far the eye sits above the waterline, and how much it drifts, in radians. */
const BASE_PITCH = 0.26;
const PITCH_SWING = 0.05;
const PITCH_SECONDS = 26;

/**
 * How far the eye may be carried above and below the vessel, however hard the
 * reader turns it. Level with the deck the drawing is a set of lines on edge,
 * and underneath it the crown of the deck comes out on the wrong side.
 */
const MIN_PITCH = 0.06;
const MAX_PITCH = 1.05;

/** Far enough back that the perspective reads without the near side bulging. */
const CAMERA_DISTANCE = 24;

/** The model units a broadside view is fitted across and down, which sets how large the drawing may ever be. */
const FIT_WIDTH = 11.6;
const FIT_HEIGHT = 8;

/** How much of the canvas is left clear around the drawing. */
const MARGIN = 0.08;

/**
 * The drawing is fitted to what the camera actually sees, so a vessel turned
 * end-on does not shrink into the middle of the panel. The cap stops it
 * swelling past a broadside view, which would read as a zoom rather than a turn.
 */
const MAX_ZOOM = 1.4;

/** Half the longest thing in the model, which the depth fade is measured against. */
const MODEL_RADIUS = 5.8;

/** How many steps the depth fade is quantised into, so a frame is a handful of strokes rather than hundreds. */
const DEPTH_STEPS = 6;

/** How much of its weight a line keeps at the far side of the hull. */
const FAR_FADE = 0.35;

/*
 * The hull's own outline carries the drawing and the lattice sits well behind
 * it, so what reads from across the room is a smooth shape rather than a net.
 */
const EMPHASIS_ALPHA: Record<LineEmphasis, number> = {
  detail: 0.7,
  lattice: 0.26,
  structure: 0.95,
};

const EMPHASIS_WIDTH: Record<LineEmphasis, number> = {
  detail: 1,
  lattice: 0.7,
  structure: 1.8,
};

const EMPHASES: LineEmphasis[] = ['lattice', 'detail', 'structure'];

/** Seconds between one system flashing and the same system flashing again. */
const PULSE_SECONDS = 3.2;

/** How much of a pulse the flash itself takes up; the rest of it is the ring travelling out. */
const FLASH_FRACTION = 0.3;

/**
 * The marker, given against the vessel rather than against the canvas so a
 * system is the same size on the boat whatever the panel is, with a floor in
 * pixels so it does not disappear on a narrow one.
 */
const DOT_SIZE = 0.075;
const DOT_FLOOR = 2.6;
const DOT_SWELL = 0.55;

/** What a marker holds between flashes, so a system is always marked and not only when it is lit. */
const DOT_ALPHA = 0.6;

/** The ring the flash sends out: how far it travels, how strongly it starts, and how fine it is drawn. */
const RING_SPREAD = 0.45;
const RING_ALPHA = 0.6;
const RING_WIDTH = 1.6;

/** What a marker shows when nothing is allowed to move: lit, with the ring held part way out. */
const STILL_PHASE = 0.4;

/**
 * Draws one frame of the vessel onto a canvas. The model and the sensors are
 * geometry and the palette is tokens, so this is the only place the two meet,
 * and the only place that knows what time it is.
 * @param {DrawVesselOptions} options - the surface, the geometry, the palette and the moment.
 */
const drawVessel = ({
  context,
  height,
  model,
  palette,
  sensors,
  still,
  time,
  turn,
  width,
}: DrawVesselOptions): void => {
  const drift = still ? BASE_PITCH : BASE_PITCH + Math.sin((time / PITCH_SECONDS) * TAU) * PITCH_SWING;
  const camera = {
    distance: CAMERA_DISTANCE,
    pitch: Math.min(MAX_PITCH, Math.max(MIN_PITCH, drift + turn.pitch)),
    yaw: (still ? STILL_YAW : STILL_YAW + (time / YAW_SECONDS) * TAU) + turn.yaw,
  };
  const projected = model.map(({ emphasis, points }) => ({
    emphasis,
    points: points.map((point) => projectPoint(point, camera)),
  }));
  const horizontal = projected.flatMap(({ points }) => points.map(({ x }) => x));
  const vertical = projected.flatMap(({ points }) => points.map(({ y }) => y));
  const left = Math.min(...horizontal);
  const right = Math.max(...horizontal);
  const bottom = Math.min(...vertical);
  const top = Math.max(...vertical);
  const scale = Math.min(
    (width * (1 - MARGIN)) / (right - left),
    (height * (1 - MARGIN)) / (top - bottom),
    Math.min(width / FIT_WIDTH, height / FIT_HEIGHT) * MAX_ZOOM
  );
  const originX = width / 2 - ((left + right) / 2) * scale;
  const originY = height / 2 + ((bottom + top) / 2) * scale;
  const paths = new Map<string, Path2D>();

  context.clearRect(0, 0, width, height);
  context.lineCap = 'round';
  context.lineJoin = 'round';

  /*
   * Every segment is sorted into the path for its depth, so the whole lattice
   * is laid down in a few strokes rather than one per line.
   */
  for (const { emphasis, points } of projected) {
    let from: ProjectedPoint | undefined;

    for (const to of points) {
      if (from) {
        const nearness = 1 - ((from.depth + to.depth) / 2 + MODEL_RADIUS) / (2 * MODEL_RADIUS);
        const step = Math.min(DEPTH_STEPS - 1, Math.max(0, Math.floor(nearness * DEPTH_STEPS)));
        const key = `${emphasis}:${step}`;
        let path = paths.get(key);

        if (!path) {
          path = new Path2D();

          paths.set(key, path);
        }

        path.moveTo(originX + from.x * scale, originY - from.y * scale);
        path.lineTo(originX + to.x * scale, originY - to.y * scale);
      }

      from = to;
    }
  }

  for (const emphasis of EMPHASES) {
    context.lineWidth = EMPHASIS_WIDTH[emphasis];
    context.strokeStyle = emphasis === 'structure' ? palette.structure : palette.detail;

    for (let step = 0; step < DEPTH_STEPS; step += 1) {
      const path = paths.get(`${emphasis}:${step}`);

      if (!path) {
        continue;
      }

      context.globalAlpha = EMPHASIS_ALPHA[emphasis] * (FAR_FADE + ((1 - FAR_FADE) * (step + 0.5)) / DEPTH_STEPS);
      context.stroke(path);
    }
  }

  /* The systems last, so a marker always sits on top of the hull it is inside. */
  context.fillStyle = palette.accent;
  context.strokeStyle = palette.accent;
  context.lineWidth = RING_WIDTH;

  sensors.forEach(({ position }, index) => {
    const projected = projectPoint(position, camera);
    const phase = still ? STILL_PHASE : (time / PULSE_SECONDS + index / sensors.length) % 1;
    const flash = Math.max(0, 1 - phase / FLASH_FRACTION) ** 2;
    const x = originX + projected.x * scale;
    const y = originY - projected.y * scale;
    const radius = Math.max(DOT_FLOOR, DOT_SIZE * scale) * projected.scale;

    context.globalAlpha = (1 - phase) ** 2 * RING_ALPHA;
    context.beginPath();
    context.arc(x, y, radius + RING_SPREAD * scale * phase * projected.scale, 0, TAU);
    context.stroke();

    context.globalAlpha = DOT_ALPHA + (1 - DOT_ALPHA) * flash;
    context.beginPath();
    context.arc(x, y, radius * (1 + DOT_SWELL * flash), 0, TAU);
    context.fill();
  });

  context.globalAlpha = 1;
};

export default drawVessel;
