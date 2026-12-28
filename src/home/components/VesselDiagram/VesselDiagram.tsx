import { type FC, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

// styles
import styles from './VesselDiagram.module.css';

// utilities
import { createVesselModel, createVesselSensors, drawVessel, readPalette } from './utilities';

/** A reader who has asked for less motion gets the drawing, settled, and the systems still lit. */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * The vessel as the blueprint draws it: a lines plan turning slowly, with the
 * systems on board lighting in turn. It is a canvas rather than a picture so
 * the lines can be drawn in the brand's own tokens and follow the theme with
 * them, and so the drawing is geometry the repository owns rather than an asset
 * that has to be redrawn when the brand moves.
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

      drawVessel({ context, height, model, palette, sensors, still, time, width });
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
     * Nothing turns while the drawing is scrolled past or the tab is in the
     * background. The clock is kept where it stopped, so coming back to the
     * page finds the vessel where it was left rather than back at the start.
     */
    const run = () => {
      window.cancelAnimationFrame(frame);

      elapsed = time;
      started = 0;
      still = motionQuery.matches;

      if (still || !onScreen || document.hidden) {
        paint();

        return;
      }

      frame = window.requestAnimationFrame(step);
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

    return () => {
      window.cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      screenWatcher.disconnect();
      motionQuery.removeEventListener('change', run);
      document.removeEventListener('visibilitychange', run);
    };
  }, [model, sensors]);

  return <canvas aria-label={t('home:captions.vesselDiagram')} className={styles.canvas} ref={canvasRef} role="img" />;
};

VesselDiagram.displayName = 'VesselDiagram';

export default VesselDiagram;
