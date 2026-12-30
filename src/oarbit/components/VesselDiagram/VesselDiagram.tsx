import { type FC, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

// styles
import styles from './VesselDiagram.module.css';

// utilities
import { createVesselModel, createVesselSensors, drawVessel, readPalette } from './utilities';

/** A reader who has asked for less motion gets the drawing, settled, and the systems still lit. */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** How far a drag of one pixel turns the vessel, in radians. */
const DRAG_RATE = 0.008;

/** How far one press of an arrow key turns it, and how much further with shift held. */
const KEY_STEP = 0.1;
const KEY_HASTE = 3;

/**
 * The vessel as the blueprint draws it: a lines plan turning slowly, with the
 * systems on board lighting in turn, and a reader able to take hold of it and
 * turn it themselves. It is a canvas rather than a picture so the lines can be
 * drawn in the brand's own tokens and follow the theme with them, and so the
 * drawing is geometry the repository owns rather than an asset that has to be
 * redrawn when the brand moves.
 */
const VesselDiagram: FC = () => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useMemo(() => createVesselModel(), []);
  const sensors = useMemo(() => createVesselSensors(), []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    const motionQuery = window.matchMedia(REDUCED_MOTION);
    const turn = { pitch: 0, yaw: 0 };
    const held = { pitch: 0, x: 0, y: 0, yaw: 0 };
    let dragging = false;
    let elapsed = 0;
    let frame = 0;
    let height = 0;
    let onScreen = false;
    let palette = readPalette(canvas);
    let started = 0;
    let still = motionQuery.matches;
    let theme = document.documentElement.dataset.theme ?? '';
    let time = 0;
    let width = 0;

    /*
     * The tokens are the source of the colours, so the theme is read back off
     * the page rather than kept a second time here. Comparing the attribute is
     * cheaper than asking for the computed style every frame.
     */
    const paint = () => {
      const current = document.documentElement.dataset.theme ?? '';

      if (current !== theme) {
        palette = readPalette(canvas);
        theme = current;
      }

      drawVessel({ context, height, model, palette, sensors, still, time, turn, width });
    };

    /* The canvas is sized in device pixels and drawn in CSS ones, so the lines stay hairlines. */
    const measure = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;

      height = box.height;
      width = box.width;
      canvas.height = Math.round(height * ratio);
      canvas.width = Math.round(width * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const step = (timestamp: number) => {
      started ||= timestamp;
      time = elapsed + (timestamp - started) / 1000;

      paint();

      frame = window.requestAnimationFrame(step);
    };

    /*
     * Nothing turns on its own while the drawing is scrolled past, while the
     * tab is in the background, or while the reader has hold of it. The clock
     * is kept where it stopped, so coming back to the page finds the vessel
     * where it was left rather than back at the start.
     */
    const run = () => {
      window.cancelAnimationFrame(frame);

      elapsed = time;
      started = 0;
      still = motionQuery.matches;

      if (still || dragging || !onScreen || document.hidden) {
        paint();

        return;
      }

      frame = window.requestAnimationFrame(step);
    };

    const take = (event: PointerEvent) => {
      dragging = true;
      held.pitch = turn.pitch;
      held.x = event.clientX;
      held.y = event.clientY;
      held.yaw = turn.yaw;

      canvas.setPointerCapture(event.pointerId);
      run();
    };

    const drag = (event: PointerEvent) => {
      if (!dragging) {
        return;
      }

      turn.pitch = held.pitch - (event.clientY - held.y) * DRAG_RATE;
      turn.yaw = held.yaw + (event.clientX - held.x) * DRAG_RATE;

      paint();
    };

    /* Letting go hands the vessel back to its own slow drift, from wherever it was left. */
    const release = (event: PointerEvent) => {
      if (!dragging) {
        return;
      }

      dragging = false;

      canvas.releasePointerCapture(event.pointerId);
      run();
    };

    /* The same thing from the keyboard, so turning it is not a thing only a mouse can do. */
    const press = (event: KeyboardEvent) => {
      const step = event.shiftKey ? KEY_STEP * KEY_HASTE : KEY_STEP;

      if (event.key === 'ArrowLeft') {
        turn.yaw -= step;
      } else if (event.key === 'ArrowRight') {
        turn.yaw += step;
      } else if (event.key === 'ArrowUp') {
        turn.pitch += step;
      } else if (event.key === 'ArrowDown') {
        turn.pitch -= step;
      } else {
        return;
      }

      event.preventDefault();
      paint();
    };

    const sizeWatcher = new ResizeObserver(() => {
      measure();
      paint();
    });
    const screenWatcher = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);

      run();
    });

    measure();
    run();

    sizeWatcher.observe(canvas);
    screenWatcher.observe(canvas);
    motionQuery.addEventListener('change', run);
    document.addEventListener('visibilitychange', run);
    canvas.addEventListener('pointerdown', take);
    canvas.addEventListener('pointermove', drag);
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('keydown', press);

    return () => {
      window.cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      screenWatcher.disconnect();
      motionQuery.removeEventListener('change', run);
      document.removeEventListener('visibilitychange', run);
      canvas.removeEventListener('pointerdown', take);
      canvas.removeEventListener('pointermove', drag);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', release);
      canvas.removeEventListener('keydown', press);
    };
  }, [model, sensors]);

  return (
    <canvas
      aria-label={t('oarbit:captions.vesselDiagram')}
      className={styles.canvas}
      ref={canvasRef}
      role="img"
      tabIndex={0}
    />
  );
};

VesselDiagram.displayName = 'VesselDiagram';

export default VesselDiagram;
