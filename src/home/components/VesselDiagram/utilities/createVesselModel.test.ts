import { describe, expect, it } from 'vitest';

// utilities
import createVesselModel from './createVesselModel';
import projectPoint from './projectPoint';
import readHalfBeam from './readHalfBeam';
import readKeelDepth from './readKeelDepth';
import readSectionPoint from './readSectionPoint';

describe('the vessel geometry', () => {
  it('should carry its beam aft to a broad stern and fine it away at the stem', () => {
    expect(readHalfBeam(1)).toBeCloseTo(0, 2);
    expect(readHalfBeam(0)).toBeGreaterThan(0);
    expect(readHalfBeam(0.45)).toBeGreaterThan(readHalfBeam(0));
    expect(readHalfBeam(0.45)).toBeGreaterThan(readHalfBeam(0.8));
  });

  it('should rake the stem forward of the forefoot and fall the stern away into a scoop', () => {
    expect(readSectionPoint(1, 1).x).toBeGreaterThan(readSectionPoint(1, 0).x);
    expect(readSectionPoint(0, 1).x).toBeLessThan(readSectionPoint(0, 0).x);
  });

  it('should bring the hull back to the waterline at both ends', () => {
    expect(readKeelDepth(0)).toBeCloseTo(0, 5);
    expect(readKeelDepth(1)).toBeCloseTo(0, 5);
    expect(readKeelDepth(0.5)).toBeGreaterThan(0.4);
  });

  it('should put the keel on the centreline and the deck edge out at the beam', () => {
    expect(readSectionPoint(0.5, 0).z).toBeCloseTo(0, 5);
    expect(readSectionPoint(0.5, 1).z).toBeCloseTo(readHalfBeam(0.5), 5);
    expect(readSectionPoint(0.5, 0).y).toBeLessThan(0);
    expect(readSectionPoint(0.5, 1).y).toBeGreaterThan(0);
  });

  it('should draw every line as at least a segment, and none of it as a number a canvas cannot take', () => {
    const model = createVesselModel();

    expect(model.length).toBeGreaterThan(0);

    model.forEach(({ points }) => {
      expect(points.length).toBeGreaterThan(1);

      points.forEach(({ x, y, z }) => {
        expect(Number.isFinite(x)).toBe(true);
        expect(Number.isFinite(y)).toBe(true);
        expect(Number.isFinite(z)).toBe(true);
      });
    });
  });

  /*
   * A hull is symmetrical about its centreline, so a camera tipped the wrong
   * way draws very nearly the same picture — until something is drawn on that
   * centreline, which then lands on the wrong side of the deck.
   */
  it('should look down on the vessel, so the far deck edge sits above the near one', () => {
    const camera = { distance: 24, pitch: 0.26, yaw: 0 };
    const far = projectPoint({ x: 0, y: 1, z: 2 }, camera);
    const near = projectPoint({ x: 0, y: 1, z: -2 }, camera);

    expect(far.depth).toBeGreaterThan(near.depth);
    expect(far.y).toBeGreaterThan(near.y);
  });

  it('should draw the near side of the hull larger than the far side', () => {
    const camera = { distance: 24, pitch: 0, yaw: 0 };
    const near = projectPoint({ x: 0, y: 0, z: -1.5 }, camera);
    const far = projectPoint({ x: 0, y: 0, z: 1.5 }, camera);

    expect(near.scale).toBeGreaterThan(far.scale);
    expect(near.depth).toBeLessThan(far.depth);
  });
});
